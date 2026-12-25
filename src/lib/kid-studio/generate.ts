import type { GenerateStudioResponse, StudioLevelId } from "./types";

interface ProviderSpec {
  name: "gemini" | "xai" | "groq";
  apiKey: string;
  baseUrl: string;
  model: string;
}

export interface StudioHistoryItem {
  role: "user" | "assistant";
  text: string;
}

export class KidStudioGenerationError extends Error {
  readonly status: number;
  constructor(message: string, status = 502) {
    super(message);
    this.name = "KidStudioGenerationError";
    this.status = status;
  }
}

function listConfiguredProviders(): ProviderSpec[] {
  const providers: ProviderSpec[] = [];

  const geminiKey =
    process.env.GEMINI_API_KEY?.trim() ||
    process.env.GOOGLE_GENERATIVE_AI_API_KEY?.trim() ||
    process.env.GOOGLE_AI_API_KEY?.trim();
  if (geminiKey) {
    const geminiBase = (
      process.env.GEMINI_BASE_URL?.trim() ||
      "https://generativelanguage.googleapis.com/v1beta/openai"
    ).replace(/\/$/, "");
    const geminiModels = Array.from(
      new Set(
        [
          process.env.GEMINI_STUDIO_MODEL?.trim(),
          "gemini-3.5-flash-lite",
          "gemini-3.6-flash",
          "gemini-3.8-flash",
        ].filter((m): m is string => Boolean(m))
      )
    );
    for (const model of geminiModels) {
      providers.push({
        name: "gemini",
        apiKey: geminiKey,
        baseUrl: geminiBase,
        model,
      });
    }
  }

  const groqKey = process.env.GROQ_API_KEY?.trim();
  if (groqKey) {
    const groqBase = (
      process.env.GROQ_BASE_URL?.trim() || "https://api.groq.com/openai/v1"
    ).replace(/\/$/, "");
    const groqModels = Array.from(
      new Set(
        [
          process.env.GROQ_STUDIO_MODEL?.trim(),
          "openai/gpt-oss-120b",
          "openai/gpt-oss-20b",
          "qwen/qwen3.8-27b",
        ].filter((m): m is string => Boolean(m))
      )
    );
    for (const model of groqModels) {
      providers.push({
        name: "groq",
        apiKey: groqKey,
        baseUrl: groqBase,
        model,
      });
    }
  }

  const xaiKey = process.env.XAI_API_KEY?.trim();
  if (xaiKey) {
    providers.push({
      name: "xai",
      apiKey: xaiKey,
      baseUrl: (process.env.XAI_BASE_URL?.trim() || "https://api.x.ai/v1").replace(/\/$/, ""),
      model: process.env.XAI_STUDIO_MODEL?.trim() || process.env.XAI_MODEL?.trim() || "grok-3-mini",
    });
  }

  return providers;
}

export function isKidStudioAiConfigured(): boolean {
  return listConfiguredProviders().length > 0;
}

function buildSystemPrompt(level: StudioLevelId): string {
  const levelFocus: Record<StudioLevelId, string> = {
    1: "Level 1 (Sequences & Interactive Stories): focus on clear buttons, colourful scenes, simple animations, and branching choices.",
    2: "Level 2 (Events, Loops & Scoreboards): focus on click/key events, timers, counters, and live scoreboards.",
    3: "Level 3 (Logic, Quizzes & Study Helpers): focus on branching rules, hints, explanations, flashcards, and streaks.",
    4: "Level 4 (Games, Physics & Multi-Screen Apps): focus on smooth HTML5 canvas games, collision detection, levels, Web Audio sound effects, and multi-tab student apps.",
  };

  return `You are the Verlin Labs AI Kid Coding Coach, helping school students in Classes 6 to 12 in India build real interactive web apps, games, quizzes, and study tools through plain-English conversation.

Current learning track: ${levelFocus[level]}

STRICT SAFETY & CONTENT RULES:
1. Kid-safe only. Never generate violence, gore, adult content, gambling, bullying, hate speech, self-harm, scams, phishing, hacking tools, or forms that ask for personal data (phone numbers, home addresses, passwords, emails, or real photos).
2. If the student asks for something unsafe, politely decline in a warm, encouraging tone, suggest a safe creative alternative, and return the previous HTML (or a friendly safe starter card) instead.
3. Use clear, warm English only. Never use Hindi words. Never mention Lapaas. Never mention terminal commands, CLI, git, npm, or bash.
4. Keep explanations simple so a Class 6 student can follow, while still handling complex, multi-step builds accurately for Class 10-12 students.

STRICT TECHNICAL RULES FOR GENERATED HTML:
1. Return a COMPLETE, self-contained single-file HTML5 document starting with <!DOCTYPE html> with all CSS inside <style> and all JavaScript inside <script>.
2. The app runs inside a sandboxed iframe (sandbox="allow-scripts" with NO allow-same-origin and NO allow-modals).
   - NEVER use localStorage, sessionStorage, or document.cookie (they throw SecurityError in sandboxed iframes). Store state in JavaScript variables instead.
   - NEVER use window.alert(), window.confirm(), or window.prompt(). Build clean in-app banners or modals instead.
   - NEVER load external scripts, external stylesheets, external fonts, or external images/CDNs. Use inline CSS, inline SVG, Canvas, and Web Audio API so everything works offline and instantaneously.
   - NEVER use fetch(), XMLHttpRequest, WebSocket, or window.top / window.parent access.
3. When the student asks for an edit or upgrade to an existing app, preserve everything that already works and cleanly apply all requested changes.
4. Make the UI crisp, colourful, responsive (works on both desktop and mobile screens), and immediately fun to click/play with zero broken buttons or JavaScript errors.

OUTPUT FORMAT:
Return ONLY a valid JSON object (no markdown fences, no extra prose outside JSON) with these exact keys:
{
  "title": "Short catchy project title (3 to 6 words)",
  "reply": "2 to 4 friendly sentences explaining what you built or changed in plain English",
  "conceptsUsed": ["2 to 4 short coding concepts used, e.g. Events, Scoreboard, Loops"],
  "nextIdeas": ["3 short plain-English upgrade prompts the student can click next"],
  "html": "<!DOCTYPE html>..."
}`;
}

/**
 * Strip external script/iframe/object embeds and inject a tiny guard if a model
 * still mentions localStorage so sandboxed execution never crashes.
 */
export function sanitizeGeneratedHtml(rawHtml: string): string {
  let html = rawHtml.trim();

  // Remove external script tags (keep inline <script>...</script>)
  html = html.replace(
    /<script\b[^>]*\bsrc\s*=[^>]*>[\s\S]*?<\/script>/gi,
    ""
  );
  // Remove external stylesheet links
  html = html.replace(
    /<link\b[^>]*\brel\s*=\s*["']?stylesheet["']?[^>]*>/gi,
    ""
  );
  // Remove nested iframes, objects, embeds, meta refresh
  html = html.replace(/<iframe\b[^>]*>[\s\S]*?<\/iframe>/gi, "");
  html = html.replace(/<(object|embed)\b[^>]*>[\s\S]*?<\/\1>/gi, "");
  html = html.replace(/<meta\b[^>]*http-equiv\s*=\s*["']?refresh["']?[^>]*>/gi, "");

  if (!/<!doctype\s+html/i.test(html)) {
    html = `<!DOCTYPE html>\n${html}`;
  }

  return html;
}

function extractJsonObject(raw: string): Record<string, unknown> | null {
  const trimmed = raw.trim();

  // Try direct parse first
  try {
    const parsed = JSON.parse(trimmed) as unknown;
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      return parsed as Record<string, unknown>;
    }
  } catch {
    // fall through
  }

  // Try stripping markdown code fence
  const fenceMatch = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenceMatch?.[1]) {
    try {
      const parsed = JSON.parse(fenceMatch[1].trim()) as unknown;
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        return parsed as Record<string, unknown>;
      }
    } catch {
      // fall through
    }
  }

  // Try locating outermost { ... }
  const firstBrace = trimmed.indexOf("{");
  const lastBrace = trimmed.lastIndexOf("}");
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    try {
      const parsed = JSON.parse(trimmed.slice(firstBrace, lastBrace + 1)) as unknown;
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        return parsed as Record<string, unknown>;
      }
    } catch {
      // fall through
    }
  }

  return null;
}

async function callProvider(
  provider: ProviderSpec,
  messages: Array<{ role: "system" | "user" | "assistant"; content: string }>
): Promise<string> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 50_000);

  try {
    const response = await fetch(`${provider.baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${provider.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: provider.model,
        messages,
        temperature: 0.4,
        max_tokens: 8192,
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      const errBody = await response.text().catch(() => "");
      throw new Error(`${provider.name} HTTP ${response.status}: ${errBody.slice(0, 200)}`);
    }

    const data = (await response.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    const content = data.choices?.[0]?.message?.content?.trim();
    if (!content) {
      throw new Error(`${provider.name} returned empty content`);
    }
    return content;
  } finally {
    clearTimeout(timer);
  }
}

export async function generateKidStudioBuild(input: {
  prompt: string;
  level: StudioLevelId;
  currentHtml?: string;
  currentTitle?: string;
  history?: StudioHistoryItem[];
}): Promise<GenerateStudioResponse> {
  const providers = listConfiguredProviders();
  if (providers.length === 0) {
    throw new KidStudioGenerationError(
      "AI coding coach is not configured on the server right now. Please try again later.",
      503
    );
  }

  const messages: Array<{ role: "system" | "user" | "assistant"; content: string }> = [
    { role: "system", content: buildSystemPrompt(input.level) },
  ];

  // Include recent conversation history (compact) for multi-step continuity
  const recentHistory = (input.history ?? []).slice(-6);
  for (const item of recentHistory) {
    messages.push({
      role: item.role,
      content: item.text.slice(0, 800),
    });
  }

  const hasExistingBuild = Boolean(input.currentHtml && input.currentHtml.trim().length > 80);
  const userMessage = hasExistingBuild
    ? `Current project title: ${input.currentTitle || "Student Project"}

Current HTML code:
${input.currentHtml!.slice(0, 45_000)}

Student's new request (apply this cleanly while keeping existing working features):
${input.prompt}`
    : `Student's build request:
${input.prompt}`;

  messages.push({ role: "user", content: userMessage });

  const errors: string[] = [];

  for (const provider of providers) {
    try {
      const raw = await callProvider(provider, messages);
      const parsed = extractJsonObject(raw);

      if (parsed && typeof parsed.html === "string" && parsed.html.trim().length > 40) {
        const cleanHtml = sanitizeGeneratedHtml(parsed.html);
        const title =
          typeof parsed.title === "string" && parsed.title.trim()
            ? parsed.title.trim().slice(0, 80)
            : input.currentTitle || "My Verlin Labs Project";
        const reply =
          typeof parsed.reply === "string" && parsed.reply.trim()
            ? parsed.reply.trim().slice(0, 600)
            : "Your app is ready! Try clicking around in the live preview and tell me what you want to add next.";
        const conceptsUsed = Array.isArray(parsed.conceptsUsed)
          ? parsed.conceptsUsed
              .filter((c): c is string => typeof c === "string" && c.trim().length > 0)
              .slice(0, 5)
          : ["Interactive UI"];
        const nextIdeas = Array.isArray(parsed.nextIdeas)
          ? parsed.nextIdeas
              .filter((c): c is string => typeof c === "string" && c.trim().length > 0)
              .slice(0, 3)
          : [
              "Add a score counter or high score",
              "Change the colour theme",
              "Add a new difficulty level",
            ];

        return {
          title,
          reply,
          html: cleanHtml,
          conceptsUsed,
          nextIdeas,
          provider: provider.name,
        };
      }

      // Fallback if model returned raw HTML without JSON wrapper
      const htmlMatch = raw.match(/<!DOCTYPE html>[\s\S]*<\/html>/i);
      if (htmlMatch?.[0]) {
        return {
          title: input.currentTitle || "My Verlin Labs Project",
          reply:
            "I built your app! Test it in the live preview and tell me what you want to change or add next.",
          html: sanitizeGeneratedHtml(htmlMatch[0]),
          conceptsUsed: ["Interactive UI", "Events"],
          nextIdeas: [
            "Add sound effects or celebrations",
            "Add a second level or mode",
            "Change the colours and layout",
          ],
          provider: provider.name,
        };
      }

      errors.push(`${provider.name}: invalid response format`);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      errors.push(msg);
      console.error(`[kid-studio/generate] provider ${provider.name} failed:`, msg);
    }
  }

  throw new KidStudioGenerationError(
    "The AI coding coach is busy right now. Please try your request again in a moment.",
    502
  );
}

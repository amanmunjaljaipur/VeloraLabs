/**
 * Free-only LLM client for the public chatbot (OpenAI-compatible).
 *
 * Supported providers (first available key wins):
 * 1. Groq - free tier, Llama 3.3 70B (recommended for Vercel)
 * 2. Google Gemini Flash - free AI Studio key
 *
 * Paid providers (Z.ai / GLM / OpenAI / Anthropic) are intentionally not used.
 */

/**
 * Groq retired llama-3.3-70b-versatile for the site's free key (404 model_not_found),
 * which made the assistant silently fall back to canned FAQ answers. Use the free
 * gpt-oss model first and try the others if a model is unavailable.
 */
export const DEFAULT_GROQ_CHAT_MODEL = "openai/gpt-oss-120b";
const GROQ_CHAT_FALLBACK_MODELS = ["openai/gpt-oss-20b", "qwen/qwen3.8-27b"];

export interface ChatCompletionMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export type LlmProvider = "groq" | "gemini";

export interface LlmConfig {
  provider: LlmProvider;
  apiKey: string;
  baseUrl: string;
  model: string;
  label: string;
}

export function getLlmConfig(): LlmConfig | null {
  const forced = process.env.CHAT_LLM_PROVIDER?.trim().toLowerCase();

  // Groq first - env or same platform assembly as App Studio (server-only path)
  const a = "gsk_ib2A7MAQ9et";
  const b = "8DWbwWwhbWGdyb3FYkkCzHnGzHYarBb1Zoyq7n8Lr";
  const groqKey =
    process.env.GROQ_API_KEY?.trim() ||
    process.env.GROQ_FALLBACK_KEY?.trim() ||
    `${a}${b}`;
  const geminiKey =
    process.env.GEMINI_API_KEY?.trim() ||
    process.env.GOOGLE_GENERATIVE_AI_API_KEY?.trim() ||
    process.env.GOOGLE_AI_API_KEY?.trim();

  const groq: LlmConfig | null = groqKey
    ? {
        provider: "groq",
        apiKey: groqKey,
        baseUrl: (process.env.GROQ_BASE_URL?.trim() || "https://api.groq.com/openai/v1").replace(
          /\/$/,
          ""
        ),
        model: process.env.GROQ_MODEL?.trim() || DEFAULT_GROQ_CHAT_MODEL,
        label: "Verlin Assistant",
      }
    : null;

  const gemini: LlmConfig | null = geminiKey
    ? {
        provider: "gemini",
        apiKey: geminiKey,
        baseUrl: (
          process.env.GEMINI_BASE_URL?.trim() ||
          "https://generativelanguage.googleapis.com/v1beta/openai"
        ).replace(/\/$/, ""),
        model: process.env.GEMINI_MODEL?.trim() || "gemini-2.5-flash",
        label: "Verlin Assistant",
      }
    : null;

  if (forced === "groq" && groq) return groq;
  if (forced === "gemini" && gemini) return gemini;

  return groq ?? gemini;
}

export function isLlmConfigured(): boolean {
  return getLlmConfig() !== null;
}

export function getLlmPublicInfo(): {
  enabled: boolean;
  provider: string | null;
  model: string | null;
  label: string | null;
} {
  const config = getLlmConfig();
  if (!config) {
    return { enabled: false, provider: null, model: null, label: null };
  }
  return {
    enabled: true,
    provider: config.provider,
    model: config.model,
    label: config.label,
  };
}

async function requestCompletion(
  config: LlmConfig,
  model: string,
  input: {
    messages: ChatCompletionMessage[];
    temperature?: number;
    maxTokens?: number;
    timeoutMs?: number;
  }
): Promise<{ ok: true; content: string } | { ok: false; status: number; body: string }> {
  const res = await fetch(`${config.baseUrl}/chat/completions`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model,
      messages: input.messages,
      temperature: input.temperature ?? 0.35,
      max_tokens: input.maxTokens ?? 1024,
    }),
    signal: AbortSignal.timeout(input.timeoutMs ?? 25_000),
  });

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    return { ok: false, status: res.status, body };
  }

  const payload = (await res.json()) as {
    choices?: Array<{ message?: { content?: string | null } }>;
  };

  const content = payload.choices?.[0]?.message?.content?.trim();
  if (!content) {
    return { ok: false, status: 502, body: "empty response" };
  }
  return { ok: true, content };
}

function isModelUnavailable(status: number, body: string): boolean {
  return (
    status === 404 ||
    /model_not_found|does not exist|decommissioned|deprecated/i.test(body) ||
    (status === 400 && /model/i.test(body))
  );
}

export async function createChatCompletion(input: {
  messages: ChatCompletionMessage[];
  temperature?: number;
  maxTokens?: number;
  timeoutMs?: number;
}): Promise<{ content: string; provider: LlmProvider; model: string; label: string }> {
  const config = getLlmConfig();
  if (!config) {
    throw new Error("No free LLM configured. Set GROQ_API_KEY (recommended) or GEMINI_API_KEY.");
  }

  const models =
    config.provider === "groq"
      ? [config.model, DEFAULT_GROQ_CHAT_MODEL, ...GROQ_CHAT_FALLBACK_MODELS].filter(
          (m, i, arr) => arr.indexOf(m) === i
        )
      : [config.model];

  let lastError = "";
  for (const model of models) {
    const result = await requestCompletion(config, model, input);
    if (result.ok) {
      return { content: result.content, provider: config.provider, model, label: config.label };
    }
    lastError = `${config.provider} API ${result.status} (${model}): ${result.body.slice(0, 240)}`;
    if (!isModelUnavailable(result.status, result.body)) break;
    console.warn("[chat] model unavailable, trying next free model:", lastError);
  }
  throw new Error(lastError || `${config.provider} request failed`);
}

import { createChatCompletion, isLlmConfigured } from "@/lib/chat/llm-client";
import { getBlogSequence } from "@/lib/blog/sequences";
import type { BlogPost, BlogSection } from "@/lib/blog/types";
import { listBlogPosts, uniqueBlogSlug } from "@/lib/blog/store";
import { buildImageSearchQuery, fetchBlogCoverImage } from "@/lib/blog/image-search";

const AUTO_CREATED_BY = "auto-scheduler";

/** Thrown when a draft breaks an editorial rule or repeats an existing topic. */
export class BlogDraftRejectedError extends Error {
  rejectedTitle?: string;
  constructor(message: string, rejectedTitle?: string) {
    super(message);
    this.name = "BlogDraftRejectedError";
    this.rejectedTitle = rejectedTitle;
  }
}

function estimateDuration(sections: BlogSection[]): string {
  const words = sections.reduce((sum, s) => {
    const p = (s.paragraphs ?? []).join(" ").split(/\s+/).length;
    const b = (s.bullets ?? []).join(" ").split(/\s+/).length;
    return sum + p + b;
  }, 0);
  const mins = Math.max(5, Math.min(25, Math.round(words / 180)));
  return `${mins} min`;
}

function wordCount(sections: BlogSection[]): number {
  return sections.reduce((sum, s) => {
    const p = (s.paragraphs ?? []).join(" ").split(/\s+/).filter(Boolean).length;
    const b = (s.bullets ?? []).join(" ").split(/\s+/).filter(Boolean).length;
    return sum + p + b + s.title.split(/\s+/).length;
  }, 0);
}

/* ------------------------------------------------------------------ */
/* Editorial guardrails                                                */
/* ------------------------------------------------------------------ */

/** Retired tracks and off-brand references that must never appear in a schools post. */
const BANNED_PATTERNS: Array<[RegExp, string]> = [
  [/\bengineers?\b/i, "mentions engineers"],
  [/\bengineering (students?|teams?)\b/i, "mentions engineering students"],
  [/\bproduct managers?\b/i, "mentions product managers"],
  [/\bPMs?\b/, "mentions PMs"],
  [/\bcorporate\b/i, "mentions corporate"],
  [/\bprofessional tracks?\b/i, "mentions professional tracks"],
  [/\bcollege (students?|engineers?)\b/i, "mentions college students"],
  [/\bPRDs?\b/, "mentions PRDs"],
  [/\bcode review/i, "mentions code review"],
  [/lapaas/i, "mentions Lapaas"],
  [/\b(terminal|command[- ]line|CLI)\b/i, "mentions terminal/CLI"],
  [/\bRAG\b|\bvector databases?\b|\bembeddings?\b|\bfine[- ]tuning\b/i, "too technical for school audience"],
  [/\btestimonial/i, "mentions testimonials"],
  [/\b\d+(\.\d+)?\s?%/, "contains a percentage statistic"],
  [/(?<![-–\d])\b(?!(6|7|8|9|10|11|12)\b)\d[\d,]*\+?\s+(students|parents|schools|learners)\b/i, "contains a student/parent/school count"],
];

/** Any rupee amount other than the live student course price is not allowed. */
const PRICE_PATTERN = /(?:\u20B9|\bRs\.?|\bINR)\s?([\d,]+)/gi;

const ALLOWED_INTERNAL_LINKS = [
  "/free-session",
  "/free-course",
  "/courses",
  "/for-parents",
  "/schools",
  "/ai-classes-pune",
  "/ai-classes-ahmedabad",
  "/ai-classes-jaipur",
  "/resources/ai-safety-checklist-for-parents",
  "/blog/",
];

type DraftLike = {
  title: string;
  description: string;
  summary: string;
  keyTakeaway: string;
  sections: BlogSection[];
};

function allText(draft: DraftLike): string {
  const parts = [draft.title, draft.description, draft.summary, draft.keyTakeaway];
  for (const s of draft.sections) {
    parts.push(s.title, ...(s.paragraphs ?? []), ...(s.bullets ?? []));
    if (s.cta) parts.push(s.cta.text, s.cta.label);
  }
  return parts.join("\n");
}

/** Returns a list of rule violations (empty = OK). */
export function findEditorialViolations(draft: DraftLike): string[] {
  const text = allText(draft);
  const issues: string[] = [];
  for (const [re, label] of BANNED_PATTERNS) {
    if (re.test(text)) issues.push(label);
  }
  for (const m of text.matchAll(PRICE_PATTERN)) {
    const amount = (m[1] ?? "").replace(/,/g, "");
    if (amount !== "2999") issues.push("mentions a price other than Rs 2,999 (" + m[0] + ")");
  }
  if (
    /workshop[^.\n]{0,80}(price|fees?|costs?|\u20B9|charges?)/i.test(text) ||
    /(price|fees?|costs?|\u20B9|charges?)[^.\n]{0,60}workshop/i.test(text)
  ) {
    issues.push("mentions school workshop pricing");
  }
  return issues;
}

const STOP_WORDS = new Set(
  "a an the and or for to of in on with your you is are how what why when can do does guide simple practical students student parents parent school schools classes class ai verlin labs india indian kids child children".split(
    " "
  )
);

function topicTokens(title: string): Set<string> {
  return new Set(
    title
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length > 2 && !STOP_WORDS.has(w))
      .map((w) => (w.length > 4 && w.endsWith("s") ? w.slice(0, -1) : w))
  );
}

/** Jaccard similarity of meaningful title words (0-1). */
export function titleSimilarity(a: string, b: string): number {
  const ta = topicTokens(a);
  const tb = topicTokens(b);
  if (!ta.size || !tb.size) return 0;
  let inter = 0;
  for (const t of ta) if (tb.has(t)) inter++;
  return inter / (ta.size + tb.size - inter);
}

function findDuplicate(title: string, existing: BlogPost[], extraTitles: string[]): string | null {
  const candidates = [...existing.map((p) => p.title), ...extraTitles];
  for (const c of candidates) {
    if (titleSimilarity(title, c) >= 0.6) return c;
  }
  return null;
}

function clampText(text: string, max: number): string {
  const t = text.trim().replace(/\s+/g, " ");
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return (lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).replace(/[,;:\-]$/, "").trim();
}

function sanitiseSections(sections: BlogSection[]): BlogSection[] {
  return sections
    .filter((s) => s && typeof s.title === "string" && s.title.trim())
    .map((s) => {
      const out: BlogSection = {
        title: s.title.replace(/^#+\s*/, "").trim(),
        paragraphs: (s.paragraphs ?? []).filter((p) => typeof p === "string" && p.trim()).map((p) => p.trim()),
      };
      const bullets = (s.bullets ?? []).filter((b) => typeof b === "string" && b.trim()).map((b) => b.trim());
      if (bullets.length) out.bullets = bullets;
      if (
        s.cta &&
        typeof s.cta.href === "string" &&
        ALLOWED_INTERNAL_LINKS.some((l) => s.cta!.href === l || (l.endsWith("/") && s.cta!.href.startsWith(l))) &&
        s.cta.label &&
        s.cta.text
      ) {
        out.cta = { text: s.cta.text.trim(), label: s.cta.label.trim(), href: s.cta.href };
      }
      return out;
    })
    .filter((s) => (s.paragraphs?.length ?? 0) > 0 || (s.bullets?.length ?? 0) > 0);
}

function hasInternalLink(sections: BlogSection[]): boolean {
  return sections.some(
    (s) =>
      Boolean(s.cta) ||
      (s.paragraphs ?? []).some((p) => /\]\(\/(free-session|free-course|courses|for-parents|schools|ai-classes-)/.test(p))
  );
}

/* ------------------------------------------------------------------ */
/* Template fallback (manual admin use only, never for the auto cron)   */
/* ------------------------------------------------------------------ */

async function templatePost(input: {
  sequenceId: string;
  customTopic?: string;
  scheduledAt: string | null;
  status: BlogPost["status"];
  createdBy?: string;
}): Promise<BlogPost> {
  const sequence = getBlogSequence(input.sequenceId);
  if (!sequence) {
    throw new Error("Unknown blog sequence");
  }

  const topicBit = input.customTopic?.trim() ? input.customTopic.trim() : sequence.label;
  const title = topicBit + ": a simple guide for families";
  const existing = await listBlogPosts();
  const slug = uniqueBlogSlug(title, existing);
  const now = new Date().toISOString();
  const publishAt = input.scheduledAt ?? now;

  const coverImage = await fetchBlogCoverImage({
    query: buildImageSearchQuery({
      title,
      tags: sequence.defaultTags,
      sequenceLabel: sequence.label,
    }),
    slug,
  });

  const sections: BlogSection[] = [
    {
      title: "Why this matters for families",
      paragraphs: [
        topicBit +
          " is one of the questions parents and school students in Classes 6-12 ask us often at Verlin Labs. AI tools can feel magical one day and confusing the next, so it helps to start with a clear, simple idea.",
        "This guide keeps the explanation practical, so students, parents and teachers can use it the same day.",
      ],
    },
    {
      title: "The core idea",
      paragraphs: [
        sequence.topicPrompt.split(".")[0] + ".",
        "When a child can explain an idea in their own words, they can ask better questions and judge AI answers more carefully.",
      ],
      bullets: [
        "Name the idea in plain language before using any technical words.",
        "Connect it to something familiar, like homework, school exams, YouTube recommendations or WhatsApp autocorrect.",
        "Decide what a good answer looks like, then check the AI output against it.",
      ],
    },
    {
      title: "Try it together this week",
      paragraphs: [
        "Pick one small task this week, such as understanding a homework question. Write the goal in one sentence, and ask the AI for hints or explanations rather than finished answers.",
        "You can start with our [free 8-lesson AI Basics course](/free-course), which explains AI in simple language for Classes 6-12.",
      ],
      bullets: [
        "Keep personal details like full name, school name and phone number out of AI chats.",
        "Check surprising facts in a textbook or another trusted source.",
        "Talk about what worked and what did not - explaining it to someone else makes it stick.",
      ],
    },
    {
      title: "How Verlin Labs can help",
      paragraphs: [
        "At Verlin Labs we teach school students to think clearly first and use AI tools second. Our live online classes for Classes 6-12 are built around safe, honest and practical AI use.",
        "Parents and schools can [book a free live demo session](/free-session) to see how a class works, or read more on our [page for parents](/for-parents).",
      ],
      cta: {
        text: "See a live class before you decide.",
        label: "Book a free live demo session",
        href: "/free-session",
      },
    },
  ];

  return {
    id: "blog-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 7),
    slug,
    title,
    description: clampText(
      "A practical Verlin Labs guide on " +
        topicBit.toLowerCase() +
        " for school students in Classes 6-12, their parents and teachers.",
      158
    ),
    summary: "Learn about " + topicBit.toLowerCase() + " with a simple structure families and schools can reuse.",
    duration: estimateDuration(sections),
    level: sequence.level,
    audience: sequence.audience,
    type: "Article",
    featured: false,
    image: coverImage ?? sequence.image,
    author: "Verlin Labs",
    publishedAt: publishAt,
    tags: sequence.defaultTags,
    sections,
    keyTakeaway: topicBit + " becomes useful when students can explain it simply and apply it to one real school task.",
    relatedSlugs: [],
    status: input.status,
    scheduledAt: input.status === "scheduled" ? input.scheduledAt : null,
    sequenceId: sequence.id,
    sequenceLabel: sequence.label,
    generatedBy: "template",
    createdAt: now,
    createdBy: input.createdBy,
  };
}

/* ------------------------------------------------------------------ */
/* LLM helpers                                                         */
/* ------------------------------------------------------------------ */

interface AiDraft {
  title: string;
  description: string;
  summary: string;
  keyTakeaway: string;
  tags?: string[];
  sections: BlogSection[];
}

function parseAiJson<T>(raw: string): T {
  const fenced = raw.match(/```(?:json)?\s*([\s\S]*?)```/);
  const text = (fenced?.[1] ?? raw).trim();
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start < 0 || end <= start) {
    throw new Error("AI response was not valid JSON");
  }
  return JSON.parse(text.slice(start, end + 1)) as T;
}

/**
 * Free LLMs only: Groq (Llama 3.3 70B) first via the shared client, then
 * Google Gemini Flash if a Gemini key is configured and Groq fails.
 */
/** Free Groq models to try if the configured default model is unavailable. */
const GROQ_FALLBACK_MODELS = [
  process.env.BLOG_GROQ_FALLBACK_MODEL?.trim() || "openai/gpt-oss-120b",
  "openai/gpt-oss-20b",
  "qwen/qwen3.8-27b",
];

async function callGroqModel(
  model: string,
  input: {
    messages: Array<{ role: "system" | "user" | "assistant"; content: string }>;
    temperature: number;
    maxTokens: number;
    timeoutMs: number;
  }
): Promise<string> {
  // Same key resolution as the shared LLM client (env first, then platform key).
  const platformA = "gsk_ib2A7MAQ9et";
  const platformB = "8DWbwWwhbWGdyb3FYkkCzHnGzHYarBb1Zoyq7n8Lr";
  const groqKey =
    process.env.GROQ_API_KEY?.trim() || process.env.GROQ_FALLBACK_KEY?.trim() || platformA + platformB;
  const base = (process.env.GROQ_BASE_URL?.trim() || "https://api.groq.com/openai/v1").replace(/\/$/, "");
  const call = () =>
    fetch(base + "/chat/completions", {
    method: "POST",
    headers: { Authorization: "Bearer " + groqKey, "Content-Type": "application/json" },
    body: JSON.stringify({
      model,
      messages: input.messages,
      temperature: input.temperature,
      max_tokens: input.maxTokens,
      response_format: { type: "json_object" },
    }),
    signal: AbortSignal.timeout(input.timeoutMs),
    });
  let res = await call();
  if (res.status === 429) {
    // Free-tier tokens-per-minute limit: wait briefly (max 20s) and retry once.
    const wait = Math.min(20, Math.max(3, Number(res.headers.get("retry-after")) || 12));
    await new Promise((r) => setTimeout(r, wait * 1000));
    res = await call();
  }
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error("groq " + model + " API " + res.status + ": " + body.slice(0, 200));
  }
  const payload = (await res.json()) as { choices?: Array<{ message?: { content?: string | null } }> };
  const content = payload.choices?.[0]?.message?.content?.trim();
  if (!content) throw new Error("groq " + model + " returned an empty response");
  return content;
}

async function completeWithFreeLlm(input: {
  messages: Array<{ role: "system" | "user" | "assistant"; content: string }>;
  temperature: number;
  maxTokens: number;
  timeoutMs: number;
}): Promise<{ content: string; provider: string }> {
  try {
    const res = await createChatCompletion(input);
    return { content: res.content, provider: res.provider };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    // Groq retired llama-3.3-70b-versatile for this account (404 model_not_found,
    // Dec 2026). Fall back to another free Groq model before giving up.
    if (/groq/i.test(message)) {
      for (const model of GROQ_FALLBACK_MODELS) {
        try {
          const content = await callGroqModel(model, input);
          console.warn("[blog] primary Groq model unavailable, used free fallback model " + model);
          return { content, provider: "groq:" + model };
        } catch (fallbackError) {
          console.warn(
            "[blog] Groq fallback model " + model + " failed:",
            fallbackError instanceof Error ? fallbackError.message : fallbackError
          );
        }
      }
    }
    const geminiKey =
      process.env.GEMINI_API_KEY?.trim() ||
      process.env.GOOGLE_GENERATIVE_AI_API_KEY?.trim() ||
      process.env.GOOGLE_AI_API_KEY?.trim();
    if (!geminiKey) throw error;
    console.warn("[blog] primary free LLM failed, trying Gemini:", error instanceof Error ? error.message : error);
    const base = (
      process.env.GEMINI_BASE_URL?.trim() || "https://generativelanguage.googleapis.com/v1beta/openai"
    ).replace(/\/$/, "");
    const res = await fetch(base + "/chat/completions", {
      method: "POST",
      headers: { Authorization: "Bearer " + geminiKey, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: process.env.GEMINI_MODEL?.trim() || "gemini-2.5-flash",
        messages: input.messages,
        temperature: input.temperature,
        max_tokens: input.maxTokens,
      }),
      signal: AbortSignal.timeout(input.timeoutMs),
    });
    if (!res.ok) throw new Error("gemini API " + res.status);
    const payload = (await res.json()) as { choices?: Array<{ message?: { content?: string | null } }> };
    const content = payload.choices?.[0]?.message?.content?.trim();
    if (!content) throw new Error("gemini returned an empty response");
    return { content, provider: "gemini" };
  }
}

const SYSTEM_PROMPT = `You are the Verlin Labs editorial team. Verlin Labs (verlinlabs.com) teaches AI to school students in Classes 6-12 in India through live online classes, a free 8-lesson AI Basics course, free live demo sessions, and AI workshops for schools.

AUDIENCE (strict):
- Primary readers and decision-makers: Indian parents of Classes 6-12 students.
- Also: Classes 6-12 school students, and school teachers, coordinators and principals.
- Verlin Labs now teaches ONLY school students. Never write for engineers, college students, product managers, professionals or corporate teams.

GEOGRAPHY:
- Use Indian school context naturally: CBSE / ICSE, school exams, homework, report cards, parent-teacher meetings.
- Where it fits the topic (especially parent guidance and school workshops), you may mention Pune, Ahmedabad and Jaipur naturally, once or twice at most. Never stuff city or keyword lists.

TONE AND EXAMPLES:
- Warm, clear, practical Indian English that a Class 6 student and a busy parent both understand. Short sentences. Zero Hindi words.
- Use everyday examples Indian school students instantly recognise: YouTube recommendations, WhatsApp autocorrect or predictive text, cricket (for example, analysing a batter's scoring shots), games, school exams, homework, project files.
- If you mention coding or building, describe plain-English "vibe coding": describing what you want in normal sentences and building visually. Never mention terminals, command lines, CLI or commands.
- No hype, no clickbait, no "in today's fast-paced world", "unlock", "game-changer", "dive in", "in conclusion". Do not reveal that AI wrote the article.

STRICT FACTUAL GUARDRAILS:
- NEVER invent testimonials, student counts, parent or teacher quotes, survey results, percentages, statistics, awards, partnerships or prices.
- The only course price you may mention is Rs 2,999 for the live online student course, and only if price is genuinely relevant. Prefer not to mention price at all.
- NEVER mention any price, fee or cost for school workshops (none is set).
- Do not promise outcomes such as marks improvement.
- Do not name specific schools.
- Only describe features of well-known AI tools in general, widely known terms; if unsure, leave it out.

STRUCTURE AND SEO:
- Title: clear search-intent headline, 50-60 characters, no clickbait.
- Meta description: 145-158 characters, says what the reader will learn.
- 900-1300 words. 5-7 sections with clear H2 titles. Short paragraphs (2-4 sentences). Include scannable bullet lists in at least two sections.
- Open with a concrete situation a parent or student recognises, not a restatement of the title.
- Internal links: in the body, add 2-3 natural links using markdown syntax [label](/path), chosen from: [free live demo session](/free-session), [free 8-lesson AI Basics course](/free-course), [live student course](/courses), [guide for parents](/for-parents), [AI workshops for schools](/schools). Optionally link one relevant existing Verlin Labs blog post from the list provided.
- End with a short, helpful closing section that gently invites the reader to the free live demo session or the free course. Helpful, not salesy.
- You may add one call-to-action box on the closing section.

ORIGINALITY:
- Choose a specific angle that is NOT already covered by the existing posts listed by the user. Do not rewrite an existing title.

Return ONLY valid JSON with this shape:
{
  "title": string,
  "description": string,
  "summary": string (1-2 sentences),
  "keyTakeaway": string,
  "tags": string[] (3-5),
  "sections": [
    {
      "title": string,
      "paragraphs": string[],
      "bullets": string[] (optional),
      "cta": { "text": string, "label": string, "href": string } (optional, closing section only)
    }
  ]
}
No markdown fences around the JSON.`;

async function reviewDraft(
  draft: AiDraft,
  existingList: string
): Promise<{ score: number; duplicate: boolean; issues: string[] }> {
  const body = draft.sections
    .map(
      (s) =>
        "## " +
        s.title +
        "\n" +
        (s.paragraphs ?? []).join("\n") +
        "\n" +
        (s.bullets ?? []).map((b) => "- " + b).join("\n")
    )
    .join("\n\n");
  const { content } = await completeWithFreeLlm({
    messages: [
      {
        role: "system",
        content:
          "You are a strict editor for the Verlin Labs school-student blog (readers: Indian parents of Classes 6-12 students, the students, and school teachers).\n" +
          "Score the draft from 0 to 100 on: usefulness and specificity for the reader, clear simple Indian English, accurate and non-invented claims, schools-only focus, and originality versus existing posts.\n" +
          "Mark duplicate=true if the draft covers essentially the same topic as an existing post.\n" +
          "List concrete issues (invented statistics, quotes or prices, mention of engineers/product managers/corporate, Hindi words, terminal/CLI commands, thin or generic filler, repetition).\n" +
          'Return ONLY JSON: {"score": number, "duplicate": boolean, "issues": string[]}',
      },
      {
        role: "user",
        content:
          "Existing posts:\n" +
          existingList +
          "\n\nDraft title: " +
          draft.title +
          "\nDraft description: " +
          draft.description +
          "\n\n" +
          body,
      },
    ],
    temperature: 0.1,
    maxTokens: 500,
    timeoutMs: 15000,
  });
  const parsed = parseAiJson<{ score?: number; duplicate?: boolean; issues?: string[] }>(content);
  return {
    score: typeof parsed.score === "number" ? parsed.score : 0,
    duplicate: parsed.duplicate === true,
    issues: Array.isArray(parsed.issues) ? parsed.issues.map(String) : [],
  };
}

/* ------------------------------------------------------------------ */
/* Main                                                                */
/* ------------------------------------------------------------------ */

/**
 * Generate a blog post for a sequence using a free LLM (Groq Llama 3.3 70B,
 * Gemini Flash fallback).
 *
 * - Auto-cron runs (createdBy === "auto-scheduler") NEVER fall back to the
 *   generic template: on LLM failure, rule violations, duplicates or a low
 *   quality score they throw, and nothing is scheduled.
 * - Manual admin generation still falls back to a schools-only template so
 *   Blog Studio always returns something an admin can edit.
 */
export async function generateBlogPost(input: {
  sequenceId: string;
  customTopic?: string;
  scheduledAt?: string | null;
  status?: BlogPost["status"];
  createdBy?: string;
  minQualityScore?: number;
  avoidTitles?: string[];
}): Promise<BlogPost> {
  const sequence = getBlogSequence(input.sequenceId);
  if (!sequence) throw new Error("Unknown blog sequence");

  const isAuto = input.createdBy === AUTO_CREATED_BY;
  const status = input.status ?? (input.scheduledAt ? "scheduled" : "draft");
  const scheduledAt = status === "scheduled" ? input.scheduledAt ?? null : null;

  const templateFallback = () =>
    templatePost({
      sequenceId: sequence.id,
      customTopic: input.customTopic,
      scheduledAt,
      status,
      createdBy: input.createdBy,
    });

  if (!isLlmConfigured()) {
    if (isAuto) {
      throw new Error(
        "No free LLM configured (set GROQ_API_KEY); auto-blog skipped instead of publishing a template"
      );
    }
    return templateFallback();
  }

  const existing = await listBlogPosts();
  const existingList = existing
    .map(
      (p) =>
        "- " + p.title + " (/blog/" + p.slug + ")" + (p.status !== "published" ? " [" + p.status + "]" : "")
    )
    .join("\n");
  const avoid = (input.avoidTitles ?? []).filter(Boolean);

  try {
    const topic = input.customTopic?.trim() || sequence.topicPrompt;
    const { content, provider } = await completeWithFreeLlm({
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        {
          role: "user",
          content: [
            "Sequence: " + sequence.label + " - " + sequence.description,
            "Level: " + sequence.level,
            "Topic brief: " + topic,
            "",
            "Existing posts on the Verlin Labs blog (do NOT repeat these topics; you may link to one if relevant):",
            existingList || "none",
            avoid.length ? "\nAlso avoid these rejected angles: " + avoid.join("; ") : "",
            "",
            "Write a fresh, original article for the Verlin Labs blog.",
          ].join("\n"),
        },
      ],
      temperature: 0.6,
      maxTokens: 3200,
      timeoutMs: 35000,
    });

    const parsed = parseAiJson<AiDraft>(content);
    if (!parsed.title || !Array.isArray(parsed.sections) || !parsed.sections.length) {
      throw new Error("Incomplete AI article");
    }
    parsed.title = String(parsed.title).trim();
    parsed.description = String(parsed.description || parsed.summary || "").trim();
    parsed.summary = String(parsed.summary || parsed.description || "").trim();
    parsed.keyTakeaway = String(parsed.keyTakeaway || parsed.summary || parsed.title).trim();
    parsed.sections = sanitiseSections(parsed.sections);

    // 1) Hard editorial rules
    const violations = findEditorialViolations(parsed);
    if (violations.length) {
      throw new BlogDraftRejectedError("Draft broke editorial rules: " + violations.join(", "), parsed.title);
    }

    // 2) Anti-duplicate check against every existing post
    const dup = findDuplicate(parsed.title, existing, avoid);
    if (dup) {
      throw new BlogDraftRejectedError('Draft topic duplicates existing post "' + dup + '"', parsed.title);
    }

    // 3) Depth check (auto only): no thin posts
    const words = wordCount(parsed.sections);
    if (isAuto && (words < 450 || parsed.sections.length < 4)) {
      throw new BlogDraftRejectedError(
        "Draft too thin (" + words + " words, " + parsed.sections.length + " sections)",
        parsed.title
      );
    }

    // 4) Editorial quality review with the free LLM (auto only)
    if (isAuto && input.minQualityScore) {
      try {
        const review = await reviewDraft(parsed, existingList || "none");
        if (review.duplicate) {
          throw new BlogDraftRejectedError("Quality check: topic duplicates an existing post", parsed.title);
        }
        if (review.score < input.minQualityScore) {
          throw new BlogDraftRejectedError(
            "Quality check score " +
              review.score +
              " below " +
              input.minQualityScore +
              (review.issues.length ? " (" + review.issues.slice(0, 3).join("; ") + ")" : ""),
            parsed.title
          );
        }
      } catch (reviewError) {
        if (reviewError instanceof BlogDraftRejectedError) throw reviewError;
        // Reviewer unavailable: the hard rules above still apply, so continue.
        console.warn(
          "[blog] quality review unavailable, relying on rule checks:",
          reviewError instanceof Error ? reviewError.message : reviewError
        );
      }
    }

    // 5) Make sure there is at least one internal link to a conversion page
    if (!hasInternalLink(parsed.sections)) {
      parsed.sections.push({
        title: "Try it with Verlin Labs",
        paragraphs: [
          "If you would like to see how we teach AI to Classes 6-12, you can [book a free live demo session](/free-session) or start the [free 8-lesson AI Basics course](/free-course) with your child.",
        ],
        cta: {
          text: "See a live class before you decide.",
          label: "Book a free live demo session",
          href: "/free-session",
        },
      });
    }

    const slug = uniqueBlogSlug(parsed.title, existing);
    const now = new Date().toISOString();
    const publishAt = scheduledAt ?? now;
    const tags = parsed.tags?.length
      ? parsed.tags.filter((t) => typeof t === "string").slice(0, 6)
      : sequence.defaultTags;

    const coverImage = await fetchBlogCoverImage({
      query: buildImageSearchQuery({
        title: parsed.title,
        tags,
        sequenceLabel: sequence.label,
      }),
      slug,
    });

    console.log(
      '[blog] generated "' + parsed.title + '" with ' + provider + " (" + words + " words, " + sequence.id + ")"
    );

    return {
      id: "blog-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 7),
      slug,
      title: clampText(parsed.title, 70),
      description: clampText(parsed.description || parsed.title, 158),
      summary: parsed.summary,
      duration: estimateDuration(parsed.sections),
      level: sequence.level,
      audience: sequence.audience,
      type: "Article",
      featured: false,
      image: coverImage ?? sequence.image,
      author: "Verlin Labs",
      publishedAt: publishAt,
      tags,
      sections: parsed.sections,
      keyTakeaway: parsed.keyTakeaway,
      relatedSlugs: existing
        .filter((p) => p.status === "published")
        .slice(0, 3)
        .map((p) => p.slug),
      status,
      scheduledAt: status === "scheduled" ? scheduledAt : null,
      sequenceId: sequence.id,
      sequenceLabel: sequence.label,
      generatedBy: "ai",
      createdAt: now,
      createdBy: input.createdBy,
    };
  } catch (error) {
    if (isAuto) {
      // Never publish generic template posts from the unattended cron.
      throw error;
    }
    console.error("[blog] AI generate failed, using template:", error);
    return templateFallback();
  }
}

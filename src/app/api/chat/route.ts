import { assertAgentActive } from "@/lib/agents/controls";
import { pickChatActions } from "@/lib/chat/actions";
import { enforceSchoolsOnlyAnswer, isNonSchoolEntry, toSchoolChatEntries } from "@/lib/chat/schools-only";
import { getLlmPublicInfo, isLlmConfigured } from "@/lib/chat/llm-client";
import { answerWithLlm } from "@/lib/chat/llm-answer";
import { loadChatbotIndex } from "@/lib/chat/load-index";
import { buildChatMenu, getEntryAnswer } from "@/lib/chat/menu";
import { getActiveKnowledgeEntries } from "@/lib/chat/training-store";
import type { KnowledgeEntry } from "@/lib/chat/types";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const maxDuration = 30;

const RATE_LIMIT = new Map<string, { count: number; resetAt: number }>();
const MAX_REQUESTS = 40;
const WINDOW_MS = 60_000;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = RATE_LIMIT.get(ip);
  if (!entry || now > entry.resetAt) {
    RATE_LIMIT.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }
  if (entry.count >= MAX_REQUESTS) return false;
  entry.count++;
  return true;
}

/** Prefer trained index (with embeddings); fall back to live training entries */
function getKnowledgeEntries(): Array<KnowledgeEntry & { embedding?: number[] }> {
  const index = loadChatbotIndex();
  const all = index?.entries?.length ? index.entries : getActiveKnowledgeEntries();
  // Schools-only: hide FAQ entries about retired college / PM / corporate tracks.
  return toSchoolChatEntries(all.filter((entry) => !isNonSchoolEntry(entry)));
}

export async function GET() {
  const paused = await assertAgentActive("site-chatbot");
  if (paused) {
    return NextResponse.json({ ...paused, llmEnabled: false, categories: [], topics: [] }, { status: 503 });
  }
  const entries = getKnowledgeEntries();
  const menu = buildChatMenu(entries);
  const llm = getLlmPublicInfo();
  const index = loadChatbotIndex();

  return NextResponse.json({
    ...menu,
    llmEnabled: llm.enabled,
    model: llm.model,
    provider: llm.provider,
    modelLabel: llm.label,
    training: {
      entries: entries.length,
      trained: Boolean(index?.entries?.length),
      embeddingModel: index?.model ?? null,
      builtAt: index?.builtAt ?? null,
    },
  });
}

export async function POST(request: Request) {
  const paused = await assertAgentActive("site-chatbot");
  if (paused) {
    return NextResponse.json(paused, { status: 503 });
  }
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (!checkRateLimit(ip)) {
    return NextResponse.json({ error: "Too many requests. Please wait a moment." }, { status: 429 });
  }

  let body: {
    entryId?: string;
    message?: string;
    history?: Array<{ role: "user" | "assistant"; content: string }>;
  };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const entries = getKnowledgeEntries();

  const entryId = body.entryId?.trim();
  if (entryId) {
    const response = getEntryAnswer(entryId, entries);
    if (!response) {
      return NextResponse.json({ error: "Question not found." }, { status: 404 });
    }
    const entry = entries.find((item) => item.id === entryId);
    return NextResponse.json({
      ...response,
      answer: enforceSchoolsOnlyAnswer(response.answer, entry?.question),
      actions: pickChatActions(
        entry?.question ?? "",
        entry?.category,
        enforceSchoolsOnlyAnswer(response.answer, entry?.question)
      ),
    });
  }

  const message = body.message?.trim();
  if (!message) {
    return NextResponse.json({ error: "message or entryId is required." }, { status: 400 });
  }

  if (message.length > 2000) {
    return NextResponse.json({ error: "Message is too long." }, { status: 400 });
  }

  const history = Array.isArray(body.history)
    ? body.history
        .filter(
          (item) =>
            item &&
            (item.role === "user" || item.role === "assistant") &&
            typeof item.content === "string"
        )
        .slice(-8)
    : [];

  const response = await answerWithLlm({ message, entries, history });
  // Every reply ends with 1-2 next-step actions (book, free course, school workshop, paid course).
  const actions =
    response.actions && response.actions.length > 0
      ? response.actions
      : pickChatActions(message, undefined, enforceSchoolsOnlyAnswer(response.answer, message));
  return NextResponse.json({
    ...response,
    answer: enforceSchoolsOnlyAnswer(response.answer, message),
    actions: actions.slice(0, 2),
    llmEnabled: isLlmConfigured(),
  });
}

import { NextResponse } from "next/server";
import { getOptionalSession } from "@/lib/safe-auth";
import { checkRateLimit } from "@/lib/rate-limit";
import { getClientIp } from "@/lib/request-security";
import {
  generateKidStudioBuild,
  KidStudioGenerationError,
  type StudioHistoryItem,
} from "@/lib/kid-studio/generate";
import type { StudioLevelId } from "@/lib/kid-studio/types";

export const runtime = "nodejs";
export const maxDuration = 60;

const NOINDEX_HEADERS = {
  "X-Robots-Tag": "noindex, nofollow",
  "Cache-Control": "no-store",
};

const WINDOW_MS = 15 * 60 * 1000;
const GUEST_LIMIT = 8;
const SIGNED_IN_LIMIT = 20;
const MAX_PROMPT_LENGTH = 1500;
const MAX_HTML_LENGTH = 60_000;

function parseLevel(value: unknown): StudioLevelId {
  if (value === 1 || value === 2 || value === 3 || value === 4) return value;
  return 1;
}

export async function POST(request: Request) {
  const session = await getOptionalSession();
  const userEmail = session?.user?.email?.trim().toLowerCase() || null;
  const ip = getClientIp(request);

  const rateKey = userEmail ? `kid-studio:user:${userEmail}` : `kid-studio:ip:${ip}`;
  const limit = userEmail ? SIGNED_IN_LIMIT : GUEST_LIMIT;
  const rl = checkRateLimit(rateKey, limit, WINDOW_MS);

  if (!rl.allowed) {
    return NextResponse.json(
      {
        error: userEmail
          ? `You have reached the studio limit for now. Please wait ${rl.retryAfterSec ?? 60} seconds and try again.`
          : `You have reached the guest try-out limit. Sign in for more builds or try again in ${rl.retryAfterSec ?? 60} seconds.`,
      },
      {
        status: 429,
        headers: {
          ...NOINDEX_HEADERS,
          "Retry-After": String(rl.retryAfterSec ?? 60),
        },
      }
    );
  }

  let body: {
    prompt?: unknown;
    level?: unknown;
    currentHtml?: unknown;
    currentTitle?: unknown;
    history?: unknown;
  };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400, headers: NOINDEX_HEADERS }
    );
  }

  const prompt = typeof body.prompt === "string" ? body.prompt.trim() : "";
  if (!prompt) {
    return NextResponse.json(
      { error: "Please describe what you want to build or change." },
      { status: 400, headers: NOINDEX_HEADERS }
    );
  }
  if (prompt.length > MAX_PROMPT_LENGTH) {
    return NextResponse.json(
      { error: `Please keep your message under ${MAX_PROMPT_LENGTH} characters.` },
      { status: 400, headers: NOINDEX_HEADERS }
    );
  }

  const level = parseLevel(body.level);
  const currentHtml =
    typeof body.currentHtml === "string"
      ? body.currentHtml.slice(0, MAX_HTML_LENGTH)
      : undefined;
  const currentTitle =
    typeof body.currentTitle === "string"
      ? body.currentTitle.trim().slice(0, 80)
      : undefined;

  const history: StudioHistoryItem[] = Array.isArray(body.history)
    ? body.history
        .filter(
          (item): item is StudioHistoryItem =>
            Boolean(item) &&
            typeof item === "object" &&
            ((item as { role?: unknown }).role === "user" ||
              (item as { role?: unknown }).role === "assistant") &&
            typeof (item as { text?: unknown }).text === "string"
        )
        .slice(-6)
    : [];

  try {
    const result = await generateKidStudioBuild({
      prompt,
      level,
      currentHtml,
      currentTitle,
      history,
    });
    return NextResponse.json(result, { headers: NOINDEX_HEADERS });
  } catch (error) {
    if (error instanceof KidStudioGenerationError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.status, headers: NOINDEX_HEADERS }
      );
    }
    console.error("[api/kid-studio/generate] unexpected error:", error);
    return NextResponse.json(
      { error: "Could not generate your build right now. Please try again." },
      { status: 500, headers: NOINDEX_HEADERS }
    );
  }
}

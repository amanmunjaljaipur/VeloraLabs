import { NextResponse } from "next/server";
import { getOptionalSession } from "@/lib/safe-auth";
import { sanitizeGeneratedHtml } from "@/lib/kid-studio/generate";
import {
  buildProjectSharePath,
  isKidStudioStorageAvailable,
  listKidStudioProjectsForOwner,
  saveKidStudioProject,
  toProjectSummary,
} from "@/lib/kid-studio/store";
import type { StudioLevelId } from "@/lib/kid-studio/types";

export const runtime = "nodejs";

const NOINDEX_HEADERS = {
  "X-Robots-Tag": "noindex, nofollow",
  "Cache-Control": "no-store",
};

const MAX_PROJECT_HTML_BYTES = 150_000;

function parseLevel(value: unknown): StudioLevelId {
  if (value === 1 || value === 2 || value === 3 || value === 4) return value;
  return 1;
}

export async function GET() {
  const session = await getOptionalSession();
  const email = session?.user?.email?.trim().toLowerCase();
  if (!email) {
    return NextResponse.json(
      { error: "Please sign in to view your saved projects." },
      { status: 401, headers: NOINDEX_HEADERS }
    );
  }

  if (!isKidStudioStorageAvailable()) {
    return NextResponse.json(
      {
        storageAvailable: false,
        projects: [],
        message: "Saving is not available yet while project storage is being connected.",
      },
      { headers: NOINDEX_HEADERS }
    );
  }

  const projects = await listKidStudioProjectsForOwner(email);
  return NextResponse.json(
    { storageAvailable: true, projects },
    { headers: NOINDEX_HEADERS }
  );
}

export async function POST(request: Request) {
  const session = await getOptionalSession();
  const email = session?.user?.email?.trim().toLowerCase();
  if (!email) {
    return NextResponse.json(
      { error: "Please sign in to save and publish your project." },
      { status: 401, headers: NOINDEX_HEADERS }
    );
  }

  if (!isKidStudioStorageAvailable()) {
    return NextResponse.json(
      {
        code: "STORAGE_UNAVAILABLE",
        error:
          "Saving and private share links are not available yet because the database is not connected. You can still build, test, and download your HTML file right now.",
      },
      { status: 503, headers: NOINDEX_HEADERS }
    );
  }

  let body: {
    id?: unknown;
    title?: unknown;
    level?: unknown;
    html?: unknown;
    published?: unknown;
  };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400, headers: NOINDEX_HEADERS }
    );
  }

  const rawHtml = typeof body.html === "string" ? body.html.trim() : "";
  if (!rawHtml || rawHtml.length < 40) {
    return NextResponse.json(
      { error: "Build an app first before saving or publishing." },
      { status: 400, headers: NOINDEX_HEADERS }
    );
  }
  if (rawHtml.length > MAX_PROJECT_HTML_BYTES) {
    return NextResponse.json(
      { error: "This project is too large to save right now." },
      { status: 400, headers: NOINDEX_HEADERS }
    );
  }

  const title =
    typeof body.title === "string" && body.title.trim()
      ? body.title.trim().slice(0, 80)
      : "My Verlin Labs Project";

  const saved = await saveKidStudioProject({
    id: typeof body.id === "string" ? body.id : undefined,
    title,
    level: parseLevel(body.level),
    html: sanitizeGeneratedHtml(rawHtml),
    ownerEmail: email,
    ownerName: session?.user?.name || "Verlin Labs Student",
    published: body.published !== false,
  });

  if (!saved) {
    return NextResponse.json(
      {
        code: "STORAGE_WRITE_FAILED",
        error: "Could not save your project right now. Please try downloading the HTML file instead.",
      },
      { status: 500, headers: NOINDEX_HEADERS }
    );
  }

  return NextResponse.json(
    {
      project: toProjectSummary(saved),
      sharePath: buildProjectSharePath(saved),
    },
    { headers: NOINDEX_HEADERS }
  );
}

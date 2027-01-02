import { auth } from "@/auth";
import { parseNcertClass } from "@/lib/ncert/ncert-classes";
import { readFile } from "fs/promises";
import path from "path";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const TYPES: Record<string, string> = {
  "notes.pdf": "application/pdf",
  "mindmap.pdf": "application/pdf",
  "mindmap.png": "image/png",
  "worksheet.pdf": "application/pdf",
  "answers.pdf": "application/pdf",
  "teacher-plan.pdf": "application/pdf",
};

function escapeHtml(value: unknown) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function flashcardHtml(cards: { front: string; back: string }[]) {
  const body = cards
    .map(
      (c, i) =>
        `<details><summary><span>Card ${i + 1}</span>${escapeHtml(c.front)}<small>Show answer</small></summary><p>${escapeHtml(c.back)}</p></details>`,
    )
    .join("\n");
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Flashcards | Verlin Labs</title><style>body{font-family:system-ui,sans-serif;max-width:720px;margin:32px auto;padding:0 16px;color:#172033;background:#f8fafc}details{background:white;border:1px solid #d8dee9;border-radius:12px;padding:16px;margin:12px 0}summary{cursor:pointer;font-size:18px;font-weight:600}summary span,summary small{display:block;font-weight:400;color:#526077;font-size:13px;margin:4px 0}p{font-size:17px;line-height:1.5}</style></head><body><h1>Flashcards</h1>${body}</body></html>`;
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ classNum: string; chapterId: string; file: string }> },
) {
  const { classNum, chapterId, file } = await params;
  const session = await auth();
  if (!session?.user) {
    const pathname = new URL(request.url).pathname;
    return new Response(null, {
      status: 307,
      headers: { Location: "/login?callbackUrl=" + encodeURIComponent(pathname), "Cache-Control": "private, no-store" },
    });
  }
  const cls = /^(6|7|8|9|10)$/.test(classNum) ? parseNcertClass(classNum) : null;
  if (
    !cls ||
    !/^[a-z0-9-]+$/.test(chapterId) ||
    !(Object.prototype.hasOwnProperty.call(TYPES, file) || file === "flashcards.html")
  ) {
    return new Response("Not found", { status: 404 });
  }
  const stored = file === "flashcards.html" ? "flashcards.json" : file;
  try {
    const data = await readFile(path.join(process.cwd(), "ncert-packs", "class-" + cls, chapterId, stored));
    const headers = {
      "Content-Type": file === "flashcards.html" ? "text/html; charset=utf-8" : TYPES[file],
      "Content-Disposition": `inline; filename="${chapterId}-${file}"`,
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex, nofollow",
      "X-Content-Type-Options": "nosniff",
    };
    if (file === "flashcards.html") {
      return new Response(flashcardHtml(JSON.parse(data.toString("utf8"))), { headers });
    }
    return new Response(new Uint8Array(data), { headers });
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return new Response("Not found", { status: 404 });
    throw error;
  }
}

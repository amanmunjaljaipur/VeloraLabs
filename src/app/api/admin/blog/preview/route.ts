import { renderBlogMarkdown } from "@/lib/blog/markdown";
import { requireSuperAdmin } from "@/lib/cms/admin-auth";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

/** Super Admin: render Markdown to sanitized HTML for the manual-post editor preview. */
export async function POST(request: Request) {
  const session = await requireSuperAdmin();
  if (!session) return NextResponse.json({ error: "Forbidden - Super Admin only" }, { status: 403 });

  const body = (await request.json().catch(() => ({}))) as { markdown?: string };
  const markdown = typeof body.markdown === "string" ? body.markdown.slice(0, 120_000) : "";
  const html = await renderBlogMarkdown(markdown);
  return NextResponse.json({ html });
}

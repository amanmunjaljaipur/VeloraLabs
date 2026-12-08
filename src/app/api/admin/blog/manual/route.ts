import { requireSuperAdmin } from "@/lib/cms/admin-auth";
import { buildManualPost, ManualPostError, type ManualPostInput } from "@/lib/blog/manual";
import { saveBlogPost } from "@/lib/blog/store";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

/**
 * Super Admin: create a hand-written blog post from the Blog Studio
 * "Write post manually" form. Saved with saveBlogPost() - the same storage
 * the Gen AI flow (POST /api/admin/blog) and the import route use - so the
 * post shows on /blog, carries its SEO metadata and appears in the sitemap.
 * The Gen AI flow is untouched.
 */
export async function POST(request: Request) {
  const session = await requireSuperAdmin();
  if (!session) return NextResponse.json({ error: "Forbidden - Super Admin only" }, { status: 403 });

  let body: ManualPostInput;
  try {
    body = (await request.json()) as ManualPostInput;
  } catch {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }

  try {
    const post = await buildManualPost(body, session.user?.email ?? undefined);
    await saveBlogPost(post);
    return NextResponse.json({ post }, { status: 201 });
  } catch (error) {
    if (error instanceof ManualPostError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    const message = error instanceof Error ? error.message : "Failed to save post";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

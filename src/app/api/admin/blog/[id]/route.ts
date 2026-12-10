import { requireCmsEditor, requireSuperAdmin } from "@/lib/cms/admin-auth";
import {
  applyManualEdit,
  hasManualEditFields,
  ManualPostError,
  type ManualPostInput,
} from "@/lib/blog/manual";
import {
  deleteBlogPost,
  getBlogPost,
  saveBlogPost,
} from "@/lib/blog/store";
import type { BlogPost, BlogPostStatus } from "@/lib/blog/types";
import { RepoStorageError } from "@/lib/blog/github-content";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

type Ctx = { params: Promise<{ id: string }> };

function storageErrorResponse(error: unknown, fallback: string) {
  if (error instanceof RepoStorageError) {
    return NextResponse.json({ error: error.message }, { status: error.status });
  }
  const message = error instanceof Error ? error.message : fallback;
  return NextResponse.json({ error: message }, { status: 500 });
}

export async function GET(_req: NextRequest, context: Ctx) {
  const session = await requireCmsEditor();
  if (!session) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const { id } = await context.params;
  const post = await getBlogPost(id);
  if (!post) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ post });
}

export async function PATCH(req: NextRequest, context: Ctx) {
  const session = await requireCmsEditor();
  if (!session) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const { id } = await context.params;
  const existing = await getBlogPost(id);
  if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 });

  let body: {
    status?: BlogPostStatus;
    scheduledAt?: string | null;
    title?: string;
    description?: string;
    summary?: string;
    featured?: boolean;
  } & ManualPostInput;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }

  // Content edits from the "Write post manually" editor (body, slug, tags,
  // cover image, key takeaway) are Super Admin only.
  if (hasManualEditFields(body as Record<string, unknown>)) {
    const superAdmin = await requireSuperAdmin();
    if (!superAdmin) {
      return NextResponse.json({ error: "Forbidden - Super Admin only" }, { status: 403 });
    }
  }

  const now = new Date().toISOString();
  let next: BlogPost = { ...existing, updatedAt: now };

  try {
    next = await applyManualEdit(next, {
      title: body.title,
      slug: body.slug,
      description: body.description,
      summary: body.summary,
      bodyMarkdown: body.bodyMarkdown,
      tags: body.tags,
      image: body.image,
      keyTakeaway: body.keyTakeaway,
    });
  } catch (error) {
    if (error instanceof ManualPostError) {
      return NextResponse.json({ error: error.message }, { status: error.status });
    }
    throw error;
  }

  if (typeof body.featured === "boolean") next.featured = body.featured;

  if (body.status) {
    next.status = body.status;
    if (body.status === "published") {
      // Manually publishing early (e.g. "Publish now" on a scheduled post)
      // must keep the original scheduled date/time intact, not stamp "now" -
      // mirrors the cron auto-publish behavior in publishDueBlogPosts().
      next.publishedAt = existing.scheduledAt ?? existing.publishedAt ?? now;
      next.scheduledAt = null;
    }
    if (body.status === "scheduled") {
      const at = body.scheduledAt ?? existing.scheduledAt;
      if (!at) {
        return NextResponse.json({ error: "scheduledAt required" }, { status: 400 });
      }
      next.scheduledAt = at;
      next.publishedAt = at;
    }
    if (body.status === "draft") {
      next.scheduledAt = null;
    }
  } else if (body.scheduledAt !== undefined) {
    next.scheduledAt = body.scheduledAt;
    if (body.scheduledAt && next.status === "draft") {
      next.status = "scheduled";
      next.publishedAt = body.scheduledAt;
    }
  }

  try {
    await saveBlogPost(next);
  } catch (error) {
    return storageErrorResponse(error, "Failed to save post");
  }
  return NextResponse.json({ post: next });
}

export async function DELETE(_req: NextRequest, context: Ctx) {
  const session = await requireCmsEditor();
  if (!session) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const { id } = await context.params;
  try {
    if (!(await deleteBlogPost(id))) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
  } catch (error) {
    return storageErrorResponse(error, "Failed to delete post");
  }
  return NextResponse.json({ ok: true });
}

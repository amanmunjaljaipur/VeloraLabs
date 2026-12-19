import { verifyApiKey } from "@/lib/api-key-auth";
import { ensureScheduledBlogQueue } from "@/lib/blog/auto-schedule";
import { isRepoStorageConfigured } from "@/lib/blog/github-content";
import { publishDueBlogPosts } from "@/lib/blog/store";
import { getLlmPublicInfo } from "@/lib/chat/llm-client";
import { logError } from "@/lib/diagnostics/log-store";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const maxDuration = 60;

/**
 * Vercel Cron - runs daily at 04:15 UTC / 09:45 IST (see vercel.json).
 * 1. Publishes any scheduled blog posts whose time has come.
 * 2. Tops up the scheduled-post queue with schools-only posts written by the
 *    free Groq model (every 3 days, queue depth 3), so publishing never runs dry.
 * Auth: Authorization: Bearer CRON_SECRET
 *
 * Storage: posts are committed to content/blog/posts.json through the GitHub
 * Contents API (BLOG_GITHUB_TOKEN). No Vercel Blob is used.
 */
export async function GET(request: NextRequest) {
  const cronHeader = request.headers.get("authorization");
  const vercelCron = cronHeader === `Bearer ${process.env.CRON_SECRET}`;

  if (!vercelCron && !verifyApiKey(request, "CRON_SECRET")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { assertAgentActive } = await import("@/lib/agents/controls");
  const paused = await assertAgentActive("cron-blog");
  if (paused) {
    console.warn("[cron/blog] skipped: cron-blog is paused in Super Admin > Agents");
    return NextResponse.json({ success: false, ...paused, publishedCount: 0, generatedCount: 0 });
  }

  const llm = getLlmPublicInfo();
  const storageConfigured = isRepoStorageConfigured();

  try {
    const published = await publishDueBlogPosts();
    const { created: generated, errors } = await ensureScheduledBlogQueue();

    if (errors.length) {
      console.error("[cron/blog] auto-generation errors:", errors);
      void logError("cron/blog", "auto_generate_failed", { errors });
    }

    return NextResponse.json({
      success: errors.length === 0,
      publishedCount: published.length,
      posts: published.map((p) => ({
        id: p.id,
        slug: p.slug,
        title: p.title,
        publishedAt: p.publishedAt,
        sequenceId: p.sequenceId,
      })),
      generatedCount: generated.length,
      generated: generated.map((p) => ({
        id: p.id,
        slug: p.slug,
        title: p.title,
        scheduledAt: p.scheduledAt,
        sequenceId: p.sequenceId,
      })),
      generationErrors: errors,
      llm: { provider: llm.provider, model: llm.model },
      storage: storageConfigured
        ? "github:content/blog/posts.json"
        : "NOT CONNECTED: set BLOG_GITHUB_TOKEN on Vercel (Contents: read & write)",
    });
  } catch (error) {
    console.error("[cron/blog] failed:", error);
    const message = error instanceof Error ? error.message : "Blog cron failed";
    void logError("cron/blog", "cron_failed", { error: message });
    return NextResponse.json({ success: false, error: message, storageConfigured }, { status: 500 });
  }
}

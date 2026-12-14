import { verifyApiKey } from "@/lib/api-key-auth";
import { publishWeeklyNewsletterViaMcp } from "@/lib/newsletter-publish-weekly";
import { logError } from "@/lib/diagnostics/log-store";
import { getDurableBackend } from "@/lib/data-store";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const maxDuration = 120;

/**
 * Vercel Cron - weekly newsletter (generate from web + publish + email).
 * Schedule: Sunday 03:30 UTC (~09:00 IST).
 *
 * Idempotent: if this IST week already has an edition, returns success without
 * creating a duplicate.
 */
export async function GET(request: NextRequest) {
  const cronHeader = request.headers.get("authorization");
  const vercelCron = cronHeader === `Bearer ${process.env.CRON_SECRET}`;

  if (!vercelCron && !verifyApiKey(request, "CRON_SECRET")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { assertAgentActive } = await import("@/lib/agents/controls");
  const paused = await assertAgentActive("cron-newsletter");
  if (paused) {
    return NextResponse.json({ success: false, ...paused });
  }

  // Fail loudly instead of "sending" to an empty list: subscribers and editions live in
  // runtime storage, and Vercel Blob is suspended on this plan. Postgres (DATABASE_URL) is required.
  if (getDurableBackend() !== "postgres" && process.env.NEWSLETTER_ALLOW_BLOB !== "1") {
    const error =
      "Newsletter storage unavailable: DATABASE_URL is not set (Vercel Blob is suspended). Connect a Postgres database to this Vercel project.";
    console.error("[cron/newsletter] " + error);
    void logError("cron/newsletter", "storage_unavailable", { error });
    return NextResponse.json({ success: false, error }, { status: 503 });
  }

  try {
    const result = await publishWeeklyNewsletterViaMcp();

    return NextResponse.json({
      success: true,
      message: result.alreadyPublished
        ? "Newsletter already published for this week"
        : "Weekly newsletter generated, published, and emailed",
      alreadyPublished: result.alreadyPublished,
      generated: result.generated,
      edition: result.edition,
      email: {
        configured: result.email.configured,
        subscriberCount: result.email.subscriberCount,
        sentCount: result.email.sentCount,
        failedCount: result.email.failedCount,
      },
    });
  } catch (error) {
    console.error("[cron/newsletter] failed:", error);
    const message = error instanceof Error ? error.message : "Publish failed";
    void logError("cron/newsletter", "publish_failed", { error: message });
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}

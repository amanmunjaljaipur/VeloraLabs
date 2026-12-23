import { verifyApiKey } from "@/lib/api-key-auth";
import { runWeeklyParentUpdates } from "@/lib/parent-updates";
import { logError } from "@/lib/diagnostics/log-store";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const maxDuration = 120;

/**
 * Vercel Cron - weekly parent progress update emails.
 * Schedule: Sunday 13:00 UTC (18:30 IST), see vercel.json.
 * Sends only to parent emails saved for enrolled students on the students track,
 * built only from recorded course progress. Does nothing (and logs why) when
 * storage (DATABASE_URL) or email sending (SMTP / RESEND_API_KEY) is not configured.
 * Auth: Authorization: Bearer CRON_SECRET
 */
export async function GET(request: NextRequest) {
  const cronHeader = request.headers.get("authorization");
  const vercelCron = Boolean(process.env.CRON_SECRET) && cronHeader === `Bearer ${process.env.CRON_SECRET}`;

  if (!vercelCron && !verifyApiKey(request, "CRON_SECRET")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const result = await runWeeklyParentUpdates({ trigger: "cron" });
    if (!result.ok) {
      void logError("cron/parent-updates", "blocked", { reason: result.blocked });
      return NextResponse.json({ success: false, ...result }, { status: 503 });
    }
    return NextResponse.json({ success: true, ...result });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Run failed";
    console.error("[cron/parent-updates] failed:", error);
    void logError("cron/parent-updates", "run_failed", { error: message });
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}

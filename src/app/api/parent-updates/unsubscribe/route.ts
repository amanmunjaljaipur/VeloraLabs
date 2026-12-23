import {
  getParentUpdatesStorageStatus,
  unsubscribeParent,
  verifyUnsubscribeToken,
} from "@/lib/parent-updates";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

function page(title: string, message: string, status: number) {
  const safe = message.replace(/</g, "&lt;");
  return new NextResponse(
    `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8" /><meta name="robots" content="noindex" /><meta name="viewport" content="width=device-width,initial-scale=1" /><title>${title}</title>
    <style>body{font-family:system-ui,sans-serif;max-width:480px;margin:80px auto;padding:0 16px;text-align:center;color:#1f2937;line-height:1.5}</style>
    </head><body><h1>${title}</h1><p>${safe}</p><p><a href="https://www.verlinlabs.com/safeguarding">Safeguarding at Verlin Labs</a></p></body></html>`,
    { status, headers: { "Content-Type": "text/html; charset=utf-8" } }
  );
}

/** Public link from the weekly parent update email footer. Signed with an HMAC. */
export async function GET(req: NextRequest) {
  const s = req.nextUrl.searchParams.get("s")?.trim() ?? "";
  const p = req.nextUrl.searchParams.get("p")?.trim() ?? "";
  const t = req.nextUrl.searchParams.get("t")?.trim() ?? "";
  if (!s || !p || !verifyUnsubscribeToken(s, p, t)) {
    return page("Link not valid", "This unsubscribe link is not valid. To stop weekly updates, email contact@verlinlabs.com.", 400);
  }
  if (!getParentUpdatesStorageStatus().ok) {
    return page("Please contact us", "We could not save this request right now. Please email contact@verlinlabs.com and we will stop the weekly updates.", 503);
  }
  const ok = await unsubscribeParent(s, p);
  if (!ok) {
    return page("Already changed", "This parent email is no longer saved for weekly updates, so there is nothing more to stop.", 200);
  }
  return page("Weekly updates stopped", "You will not receive further weekly progress updates at this email. If this was a mistake, reply to any Verlin Labs email or write to contact@verlinlabs.com.", 200);
}

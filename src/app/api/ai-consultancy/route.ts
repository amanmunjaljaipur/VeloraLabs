import { checkRateLimit } from "@/lib/rate-limit";
import { sendTransactionalEmail } from "@/lib/send-email";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  track: z.enum(["school", "business"]),
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(254),
  organization: z.string().trim().min(2).max(160),
  phone: z.string().trim().max(30).optional().default(""),
  preferredTime: z.string().trim().max(200).optional().default(""),
  message: z.string().trim().min(10).max(3000),
  website: z.string().max(200).optional().default(""),
});

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown";
  const limit = checkRateLimit(`ai-consultancy:${ip}`, 5, 10 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { success: false, error: "Too many requests. Please try again later or email us." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSec ?? 600) } }
    );
  }

  let raw: unknown;
  try {
    const text = await req.text();
    if (text.length > 12000) {
      return NextResponse.json({ success: false, error: "Your request is too long." }, { status: 413 });
    }
    raw = JSON.parse(text);
  } catch {
    return NextResponse.json({ success: false, error: "Invalid submission." }, { status: 400 });
  }

  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    return NextResponse.json(
      { success: false, error: "Please check the required fields and try again." },
      { status: 400 }
    );
  }

  const data = parsed.data;
  if (data.website) {
    return NextResponse.json({ success: false, error: "Invalid submission." }, { status: 400 });
  }

  const track = data.track === "school" ? "For Schools" : "For Businesses";
  const rows: [string, string][] = [
    ["Track", track],
    ["Name", data.name],
    ["Email", data.email],
    ["School or business", data.organization],
    ["Phone", data.phone || "Not provided"],
    ["Preferred day and time", data.preferredTime || "Not provided"],
    ["Message", data.message],
  ];
  const html =
    "<h2>New AI consultancy discovery call request</h2>" +
    rows
      .map(
        ([label, value]) =>
          `<p><strong>${label}:</strong><br/>${escapeHtml(value).replace(/\r?\n/g, "<br/>")}</p>`
      )
      .join("");

  const sent = await sendTransactionalEmail({
    to: "contact@verlinlabs.com",
    replyTo: data.email,
    subject: `AI consultancy discovery call (${track}): ${data.organization.replace(/[\r\n]+/g, " ")}`,
    html,
  });

  if (!sent) {
    return NextResponse.json(
      { success: false, error: "We could not send your request. Please email us directly." },
      { status: 503 }
    );
  }
  return NextResponse.json({ success: true });
}

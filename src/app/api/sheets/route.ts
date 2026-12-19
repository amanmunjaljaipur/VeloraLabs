import {
  ingestBookingLead,
  ingestContactLead,
  ingestNewsletterLead,
} from "@/lib/crm/ingest";
import { ensureNewsletterSubscriber } from "@/lib/newsletter-subscribers";
import { isTransactionalEmailConfigured, sendTransactionalEmail } from "@/lib/send-email";
import { CONTACT_EMAIL } from "@/lib/brand-email";
import { isDatabaseConfigured } from "@/lib/db/postgres";
import { enrichBookingPayload } from "@/lib/sheets-booking";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const bookingSchema = z.object({
  type: z.literal("booking"),
  name: z.string().min(2),
  email: z.string().email(),
  audience: z.string().min(1),
  date: z.string().min(1),
  time: z.string().min(1),
  bookingId: z.string().optional(),
  timezone: z.string().optional(),
  status: z.string().optional(),
  source: z.string().optional(),
  audienceLabel: z.string().optional(),
});

const contactSchema = z.object({
  type: z.literal("contact"),
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
  source: z.string().optional(),
});

const newsletterSchema = z.object({
  type: z.literal("newsletter"),
  email: z.string().email(),
  source: z.string().optional(),
});

const schema = z.discriminatedUnion("type", [
  bookingSchema,
  contactSchema,
  newsletterSchema,
]);

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: "Invalid submission" },
        { status: 400 }
      );
    }

    try {
      if (parsed.data.type === "booking") {
        const booking = enrichBookingPayload(parsed.data);
        ingestBookingLead({
          name: booking.name,
          email: booking.email,
          audience: booking.audience,
          audienceLabel: booking.audienceLabel,
          date: booking.date,
          time: booking.time,
          bookingId: booking.bookingId,
          status: booking.status,
          source: booking.source,
        });
      } else if (parsed.data.type === "contact") {
        ingestContactLead(parsed.data);
      } else {
        ingestNewsletterLead(parsed.data);
        let stored = false;
        try {
          await ensureNewsletterSubscriber(
            parsed.data.email,
            parsed.data.source ?? "Newsletter signup"
          );
          // Without Postgres, the JSON store only lives on this serverless instance
          // (Vercel Blob is suspended), so it is not a durable record.
          stored = isDatabaseConfigured() || !(process.env.VERCEL === "1");
        } catch (error) {
          console.error("Failed to persist newsletter subscriber:", error);
        }

        // Private fallback while no database is connected: email the signup to the
        // Verlin Labs inbox so the subscriber is never lost. Subscriber emails are
        // never committed to the public GitHub repo and Vercel Blob is not used.
        let notified = false;
        if (isTransactionalEmailConfigured()) {
          const email = parsed.data.email.trim().toLowerCase();
          const source = parsed.data.source ?? "Newsletter signup";
          const safe = (v: string) =>
            v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
          notified = await sendTransactionalEmail({
            to: CONTACT_EMAIL,
            replyTo: email,
            subject: `New newsletter subscriber: ${email}`,
            html: `<p>A new visitor subscribed to the Verlin Labs newsletter.</p><p><strong>Email:</strong> ${safe(email)}<br/><strong>Source:</strong> ${safe(source)}<br/><strong>Time:</strong> ${new Date().toISOString()}</p><p>Saved to the subscriber store: ${stored ? "yes" : "no (no database connected)"}.</p>`,
          });
        }

        if (!stored && !notified) {
          console.error("Newsletter signup could not be stored or emailed");
          return NextResponse.json(
            { success: false, error: "Could not save subscription" },
            { status: 503 }
          );
        }
      }
    } catch (error) {
      console.error("CRM ingest failed:", error);
      return NextResponse.json(
        { success: false, error: "Failed to save submission" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      synced: true,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Server error" },
      { status: 500 }
    );
  }
}
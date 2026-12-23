import { auth } from "@/auth";
import { getEnrolledLearnerAudience, isEnrolledLearner } from "@/lib/enrollment";
import {
  getParentUpdatesStorageStatus,
  loadParentUpdates,
  setParentContact,
} from "@/lib/parent-updates";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

export const runtime = "nodejs";

/** Lets a signed-in, enrolled students-track learner save an optional parent email for weekly updates. */
async function enrolledStudentEmail(): Promise<string | null> {
  const session = await auth();
  const email = session?.user?.email;
  if (!email || !isEnrolledLearner(email, session?.user?.role)) return null;
  if (getEnrolledLearnerAudience(email, session?.user?.role) !== "students") return null;
  return email.toLowerCase().trim();
}

export async function GET() {
  const email = await enrolledStudentEmail();
  if (!email) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const storage = getParentUpdatesStorageStatus();
  if (!storage.ok) return NextResponse.json({ available: false });
  const data = await loadParentUpdates();
  const c = data.contacts[email];
  return NextResponse.json({
    available: true,
    parentEmail: c?.parentEmail ?? "",
    parentName: c?.parentName ?? "",
    unsubscribed: Boolean(c?.unsubscribed),
  });
}

const schema = z.object({
  parentEmail: z.string().trim().max(200),
  parentName: z.string().trim().max(100).optional(),
});

export async function POST(req: NextRequest) {
  const email = await enrolledStudentEmail();
  if (!email) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  const result = await setParentContact({
    studentEmail: email,
    parentEmail: parsed.data.parentEmail,
    parentName: parsed.data.parentName ?? null,
    source: "student",
    actor: email,
  });
  return result.ok
    ? NextResponse.json({ ok: true })
    : NextResponse.json({ error: result.error }, { status: 400 });
}

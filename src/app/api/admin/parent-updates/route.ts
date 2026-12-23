import { requireCmsEditor } from "@/lib/cms/admin-auth";
import {
  buildWeeklyDrafts,
  getParentUpdatesEmailStatus,
  getParentUpdatesStorageStatus,
  getUpcomingWeekWindow,
  getWeekWindow,
  listEnrolledStudents,
  loadParentUpdates,
  resubscribeParent,
  runWeeklyParentUpdates,
  sendWeeklyTestToContact,
  setParentContact,
} from "@/lib/parent-updates";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

export const runtime = "nodejs";
export const maxDuration = 120;

export async function GET() {
  const session = await requireCmsEditor();
  if (!session) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const storage = getParentUpdatesStorageStatus();
  const email = getParentUpdatesEmailStatus();
  const data = await loadParentUpdates();
  const students = listEnrolledStudents(data).map((s) => {
    const c = data.contacts[s.studentEmail];
    return {
      ...s,
      parentEmail: c?.parentEmail ?? "",
      parentName: c?.parentName ?? "",
      unsubscribed: Boolean(c?.unsubscribed),
      updatedAt: c?.updatedAt ?? null,
      source: c?.source ?? null,
    };
  });
  const closed = getWeekWindow();
  const upcoming = getUpcomingWeekWindow();
  return NextResponse.json({
    storage,
    email,
    students,
    closedWeek: { ...closed, drafts: buildWeeklyDrafts(data, closed)},
    upcomingWeek: { ...upcoming, drafts: buildWeeklyDrafts(data, upcoming)},
    log: data.log.slice(-100).reverse(),
  });
}

const actionSchema = z.discriminatedUnion("action", [
  z.object({
    action: z.literal("save_contact"),
    studentEmail: z.string().email(),
    parentEmail: z.string().trim().max(200).optional().nullable(),
    parentName: z.string().trim().max(100).optional().nullable(),
    studentName: z.string().trim().max(100).optional().nullable(),
  }),
  z.object({ action: z.literal("resubscribe"), studentEmail: z.string().email() }),
  z.object({ action: z.literal("send_test") }),
  z.object({ action: z.literal("send_week") }),
]);

export async function POST(req: NextRequest) {
  const session = await requireCmsEditor();
  if (!session) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  const actor = session.user?.email ?? "admin";

  const parsed = actionSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  const body = parsed.data;

  if (body.action === "save_contact") {
    const result = await setParentContact({ ...body, source: "admin", actor });
    return result.ok ? NextResponse.json(result) : NextResponse.json({ error: result.error }, { status: 400 });
  }
  if (body.action === "resubscribe") {
    const ok = await resubscribeParent(body.studentEmail, actor);
    return NextResponse.json({ ok });
  }
  if (body.action === "send_test") {
    const result = await sendWeeklyTestToContact(actor);
    return NextResponse.json(result, { status: result.ok ? 200 : 400 });
  }
  // Manual send of the last completed week to parents (admin-triggered).
  const result = await runWeeklyParentUpdates({ trigger: "manual", actor });
  return NextResponse.json(result, { status: result.ok ? 200 : 503 });
}

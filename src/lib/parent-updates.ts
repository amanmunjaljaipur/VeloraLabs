import { createHmac, timingSafeEqual } from "crypto";
import {
  ensureDataFileHydrated,
  getDurableBackend,
  isVercelRuntimeEnv,
  readJsonFile,
  writeJsonFileAsync,
} from "@/lib/data-store";
import { ensureRolesLoaded, getAllUserRoles } from "@/lib/roles";
import { getAllModuleAccessGrants } from "@/lib/module-access";
import { getAllVideoProgressForUser } from "@/lib/video-progress";
import { getCourseProgress } from "@/lib/course-progress";
import { getCourseTrack } from "@/lib/content";
import { buildSessionId } from "@/lib/session-videos";
import { CONTACT_EMAIL } from "@/lib/brand-email";
import {
  getEmailProvider,
  isTransactionalEmailConfigured,
  sendTransactionalEmail,
} from "@/lib/send-email";

/**
 * Weekly parent progress update emails (requested by the founder, 23 Dec 2026:
 * updates go by email, "the complete automation piece").
 *
 * - Parent emails are stored per enrolled student in runtime storage
 *   (Postgres when DATABASE_URL is set) - never in the public repo.
 * - Emails are built only from recorded progress (course days marked complete)
 *   and the day-wise AI Explorers curriculum in the repo. Nothing is invented.
 * - Only enrolled students on the students track are considered.
 * - If storage or email sending is not configured, nothing is sent and the
 *   reason is logged.
 */

export const PARENT_UPDATES_FILE = "parent-weekly-updates.json";
const SITE_URL = "https://www.verlinlabs.com";
const IST_OFFSET_MS = 330 * 60 * 1000;
const WEEK_MS = 7 * 24 * 60 * 60 * 1000;
/** Sunday 18:30 IST = Sunday 13:00 UTC (vercel.json cron "0 13 * * 0"). */
const SEND_HOUR_UTC = 13;
const MAX_LOG = 500;

export interface ParentContactRecord {
  studentEmail: string;
  studentName?: string;
  parentEmail?: string;
  parentName?: string;
  unsubscribed?: boolean;
  unsubscribedAt?: string;
  /** Days already reported to the parent, so each day is reported once. */
  reportedDays?: number[];
  source?: "admin" | "student";
  updatedAt: string;
  updatedBy?: string;
}

export interface ParentUpdateLogEntry {
  at: string;
  weekKey: string;
  kind: "weekly" | "manual" | "test" | "run";
  status: "sent" | "failed" | "skipped" | "blocked";
  studentEmail?: string;
  parentEmail?: string;
  subject?: string;
  reason?: string;
  triggeredBy?: string;
}

interface ParentUpdatesFile {
  contacts: Record<string, ParentContactRecord>;
  log: ParentUpdateLogEntry[];
}

const EMPTY: ParentUpdatesFile = { contacts: {}, log: [] };

function norm(email: string): string {
  return email.toLowerCase().trim();
}

export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

/** Storage that survives deploys and is shared across instances. */
export function getParentUpdatesStorageStatus(): { ok: boolean; backend: string; reason?: string } {
  const backend = getDurableBackend();
  if (!isVercelRuntimeEnv()) return { ok: true, backend: "local" };
  if (backend === "postgres") return { ok: true, backend };
  return {
    ok: false,
    backend,
    reason:
      "Database not configured: DATABASE_URL is not set (Vercel Blob is suspended), so parent emails and the send log cannot be stored safely. Nothing is sent.",
  };
}

export function getParentUpdatesEmailStatus(): { ok: boolean; provider: string; reason?: string } {
  const provider = getEmailProvider();
  if (isTransactionalEmailConfigured()) return { ok: true, provider };
  return { ok: false, provider, reason: "Email sending not configured: set SMTP or RESEND_API_KEY. Nothing is sent." };
}

export async function loadParentUpdates(): Promise<ParentUpdatesFile> {
  await Promise.all([
    ensureDataFileHydrated(PARENT_UPDATES_FILE, JSON.stringify(EMPTY), { force: true }),
    ensureDataFileHydrated("course-progress.json", "{}", { force: true }),
    ensureDataFileHydrated("video-progress.json", "{}", { force: true }),
    ensureDataFileHydrated("user-module-access.json", "{}", { force: true }),
    ensureRolesLoaded(true),
  ]);
  const data = readJsonFile<Partial<ParentUpdatesFile>>(PARENT_UPDATES_FILE, JSON.stringify(EMPTY));
  return { contacts: data.contacts ?? {}, log: Array.isArray(data.log) ? data.log : [] };
}

async function saveParentUpdates(data: ParentUpdatesFile): Promise<void> {
  data.log = data.log.slice(-MAX_LOG);
  await writeJsonFileAsync(PARENT_UPDATES_FILE, data, JSON.stringify(EMPTY));
}

export interface EnrolledStudent {
  studentEmail: string;
  studentName?: string;
}

/** Enrolled students on the students (Classes 6-12) track only. */
export function listEnrolledStudents(data: ParentUpdatesFile): EnrolledStudent[] {
  const map = new Map<string, EnrolledStudent>();
  for (const grant of getAllModuleAccessGrants()) {
    if (grant.audience !== "students") continue;
    map.set(norm(grant.email), { studentEmail: norm(grant.email), studentName: grant.name });
  }
  for (const user of getAllUserRoles()) {
    if (!user.roles.includes("student")) continue;
    const email = norm(user.email);
    if (!map.has(email)) map.set(email, { studentEmail: email });
  }
  for (const s of map.values()) {
    const c = data.contacts[s.studentEmail];
    if (!s.studentName && c?.studentName) s.studentName = c.studentName;
  }
  return [...map.values()].sort((a, b) => a.studentEmail.localeCompare(b.studentEmail));
}

export function isEnrolledStudent(data: ParentUpdatesFile, email: string): boolean {
  const e = norm(email);
  return listEnrolledStudents(data).some((s) => s.studentEmail === e);
}

export async function setParentContact(input: {
  studentEmail: string;
  parentEmail?: string | null;
  parentName?: string | null;
  studentName?: string | null;
  source: "admin" | "student";
  actor: string;
}): Promise<{ ok: true; record: ParentContactRecord } | { ok: false; error: string }> {
  const storage = getParentUpdatesStorageStatus();
  if (!storage.ok) return { ok: false, error: storage.reason! };
  const data = await loadParentUpdates();
  const studentEmail = norm(input.studentEmail);
  if (!isEnrolledStudent(data, studentEmail)) {
    return { ok: false, error: "This email is not an enrolled student on the students track." };
  }
  const existing = data.contacts[studentEmail];
  const parentEmail = input.parentEmail == null ? existing?.parentEmail : norm(input.parentEmail);
  if (parentEmail && !isValidEmail(parentEmail)) return { ok: false, error: "Enter a valid parent email." };
  const changed = parentEmail !== existing?.parentEmail;
  const record: ParentContactRecord = {
    ...existing,
    studentEmail,
    studentName: input.studentName?.trim() || existing?.studentName,
    parentEmail: parentEmail || undefined,
    parentName:
      input.parentName == null ? existing?.parentName : input.parentName.trim() || undefined,
    // A new parent email means the new address has not opted out.
    unsubscribed: changed ? false : existing?.unsubscribed,
    unsubscribedAt: changed ? undefined : existing?.unsubscribedAt,
    source: input.source,
    updatedAt: new Date().toISOString(),
    updatedBy: input.actor,
  };
  data.contacts[studentEmail] = record;
  await saveParentUpdates(data);
  return { ok: true, record };
}

export async function resubscribeParent(studentEmail: string, actor: string): Promise<boolean> {
  const data = await loadParentUpdates();
  const c = data.contacts[norm(studentEmail)];
  if (!c) return false;
  c.unsubscribed = false;
  c.unsubscribedAt = undefined;
  c.updatedAt = new Date().toISOString();
  c.updatedBy = actor;
  await saveParentUpdates(data);
  return true;
}

// ---------- unsubscribe tokens ----------

function tokenSecret(): string | null {
  return (
    process.env.AUTH_SECRET ||
    process.env.NEXTAUTH_SECRET ||
    process.env.CRON_SECRET ||
    (isVercelRuntimeEnv() ? null : "local-dev-only")
  );
}

export function makeUnsubscribeToken(studentEmail: string, parentEmail: string): string | null {
  const secret = tokenSecret();
  if (!secret) return null;
  return createHmac("sha256", secret)
    .update(`parent-weekly-update|${norm(studentEmail)}|${norm(parentEmail)}`)
    .digest("base64url");
}

export function verifyUnsubscribeToken(studentEmail: string, parentEmail: string, token: string): boolean {
  const expected = makeUnsubscribeToken(studentEmail, parentEmail);
  if (!expected || !token) return false;
  const a = Buffer.from(expected);
  const b = Buffer.from(token);
  return a.length === b.length && timingSafeEqual(a, b);
}

export function buildUnsubscribeUrl(studentEmail: string, parentEmail: string): string | null {
  const token = makeUnsubscribeToken(studentEmail, parentEmail);
  if (!token) return null;
  const q = new URLSearchParams({ s: norm(studentEmail), p: norm(parentEmail), t: token });
  return `${SITE_URL}/api/parent-updates/unsubscribe?${q.toString()}`;
}

export async function unsubscribeParent(
  studentEmail: string,
  parentEmail: string
): Promise<boolean> {
  const data = await loadParentUpdates();
  const c = data.contacts[norm(studentEmail)];
  if (!c || norm(c.parentEmail ?? "") !== norm(parentEmail)) return false;
  c.unsubscribed = true;
  c.unsubscribedAt = new Date().toISOString();
  await saveParentUpdates(data);
  return true;
}

// ---------- week window ----------

export interface WeekWindow {
  weekKey: string;
  start: Date;
  end: Date;
}

/** The weekly window ends at the most recent Sunday 18:30 IST at or before `now`. */
export function getWeekWindow(now = new Date()): WeekWindow {
  const end = new Date(now);
  end.setUTCHours(SEND_HOUR_UTC, 0, 0, 0);
  const day = end.getUTCDay(); // Sunday 13:00 UTC is still Sunday in IST
  end.setUTCDate(end.getUTCDate() - day);
  if (end.getTime() > now.getTime()) end.setUTCDate(end.getUTCDate() - 7);
  const start = new Date(end.getTime() - WEEK_MS);
  const ist = new Date(end.getTime() + IST_OFFSET_MS);
  return { weekKey: ist.toISOString().slice(0, 10), start, end };
}

/** The week in progress: from the last Sunday 18:30 IST send until now (for admin preview). */
export function getUpcomingWeekWindow(now = new Date()): WeekWindow {
  const last = getWeekWindow(now);
  const start = last.end;
  const end = new Date(start.getTime() + WEEK_MS);
  const ist = new Date(end.getTime() + IST_OFFSET_MS);
  return { weekKey: ist.toISOString().slice(0, 10), start, end: now < end ? now : end };
}

function formatIstDate(d: Date): string {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(d);
}

// ---------- progress ----------

interface DayInfo {
  day: number;
  title: string;
  description: string;
  topics?: string[];
  activities?: string[];
  assignment?: string;
}

function studentDays(): DayInfo[] {
  const course = getCourseTrack("students");
  return course.phases.flatMap((p) => p.days as DayInfo[]);
}

/** Try-at-home suggestions tied to each AI Explorers lesson (curriculum-based, no student data). */
const TRY_AT_HOME: Record<number, string> = {
  1: "Ask your child to point out one place where AI is already part of your day, such as YouTube recommendations or WhatsApp suggestions, and explain how it might work.",
  2: "Ask your child to explain, in their own words, what happens between tapping an app and seeing a result, and one privacy habit every student should follow.",
  3: "Ask your child to show you an AI answer they checked this week, and tell you why they trusted it or decided not to.",
  4: "Ask your child to pick one big topic from school and break it into smaller pieces, the way the class practised.",
  5: "Ask your child to write one prompt for revising a school topic, then improve it together by making it clearer and more specific.",
  6: "Sit with your child while they use an AI tool for a school task, and go through the tool safety checklist together.",
  7: "Ask your child to tell you about their mini project: the problem they picked and how they explored it.",
  8: "Ask your child to present their project to the family, and look together at the next steps on their learning roadmap.",
};

export interface CompletedDay {
  day: number;
  completedAt: string | null;
}

/** Completed course days for a student, with the best recorded completion time available. */
export function getCompletedDaysWithTimes(studentEmail: string): CompletedDay[] {
  const email = norm(studentEmail);
  const completed = getCourseProgress(email).completedDays;
  const videos = getAllVideoProgressForUser(email);
  return completed
    .slice()
    .sort((a, b) => a - b)
    .map((day) => {
      const v = videos[buildSessionId("students", day)];
      return { day, completedAt: v?.percent >= 90 ? v.updatedAt : null };
    });
}

// ---------- email building ----------

export type UpdateStatus = "ready" | "no_parent_email" | "unsubscribed" | "already_sent" | "no_progress_yet";

export interface ParentUpdateDraft {
  studentEmail: string;
  studentName?: string;
  parentEmail?: string;
  status: UpdateStatus;
  reason?: string;
  kind: "progress" | "neutral";
  completedDays: number[];
  newDays: number[];
  subject: string;
  html: string;
  text: string;
}

function esc(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function listOr(items: string[] | undefined): string {
  return (items ?? []).filter(Boolean).join(", ");
}

export function buildParentUpdateEmail(input: {
  studentName?: string;
  days: DayInfo[];
  allDone: boolean;
  window: WeekWindow;
  unsubscribeUrl: string;
  test?: boolean;
}): { subject: string; html: string; text: string; kind: "progress" | "neutral" } {
  const who = input.studentName?.trim();
  const childText = who ?? "your child";
  const period = `${formatIstDate(input.window.start)} to ${formatIstDate(input.window.end)}`;
  const kind = input.days.length ? "progress" : "neutral";
  const subject =
    (input.test ? "[Test] " : "") +
    (kind === "progress" ? "Weekly progress update from Verlin Labs" : "Weekly update from Verlin Labs");

  const learned: string[] = [];
  const built: string[] = [];
  const home: string[] = [];
  for (const d of input.days) {
    learned.push(`Day ${d.day}: ${d.title}. ${d.description}${d.topics?.length ? ` Topics: ${listOr(d.topics)}.` : ""}`);
    const practice = d.activities?.length
      ? listOr(d.activities)
      : d.assignment
        ? d.assignment
        : d.topics?.length
          ? listOr(d.topics)
          : d.description;
    built.push(`Day ${d.day}: ${practice}`);
    if (TRY_AT_HOME[d.day]) home.push(TRY_AT_HOME[d.day]);
  }

  const textParts: string[] = [];
  const htmlParts: string[] = [];
  const section = (title: string, items: string[]) => {
    textParts.push(title, ...items.map((i) => `- ${i}`), "");
    htmlParts.push(
      `<h3 style="margin:18px 0 6px;font-size:15px;color:#0f172a">${esc(title)}</h3><ul style="margin:0;padding-left:20px;color:#334155">${items
        .map((i) => `<li style="margin:4px 0">${esc(i)}</li>`)
        .join("")}</ul>`
    );
  };

  let intro: string;
  if (kind === "progress") {
    intro = `Here is what ${childText} covered in the AI Explorers course, based on the course days marked complete between ${period}.`;
    section("What your child learned", learned);
    section("What your child built or practised", built);
    section("Try at home", home.slice(0, 2));
    if (input.allDone) {
      const done = "All 8 course days are now marked complete. Thank you for learning with us.";
      textParts.push(done, "");
      htmlParts.push(`<p style="color:#334155">${done}</p>`);
    }
  } else {
    intro = `No new course days were marked complete for ${childText} between ${period}. That can simply mean a different pace or a busy week. If you have any questions, just reply to this email.`;
  }

  const footerNote =
    "You receive this because you are the parent or guardian of an enrolled Verlin Labs student. We use your email only to run classes and share learning updates, as described in our safeguarding page.";
  const text = [
    "Hello,",
    "",
    intro,
    "",
    ...textParts,
    "Questions? Reply to this email or write to " + CONTACT_EMAIL + ".",
    "",
    footerNote,
    "Safeguarding: " + SITE_URL + "/safeguarding",
    "Stop weekly updates: " + input.unsubscribeUrl,
    "",
    "Verlin Labs",
  ].join("\n");

  const html = `<!DOCTYPE html><html><body style="margin:0;background:#f8fafc;font-family:Arial,Helvetica,sans-serif">
<div style="max-width:600px;margin:0 auto;padding:24px">
  <div style="background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;padding:24px">
    <p style="margin:0 0 4px;font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:#0d9488">Verlin Labs - weekly parent update</p>
    <h2 style="margin:0 0 12px;font-size:20px;color:#0f172a">This week in AI Explorers</h2>
    <p style="margin:0;color:#334155">Hello,</p>
    <p style="color:#334155;line-height:1.5">${esc(intro)}</p>
    ${htmlParts.join("\n")}
    <p style="color:#334155;line-height:1.5">Questions? Reply to this email or write to <a href="mailto:${CONTACT_EMAIL}" style="color:#0d9488">${CONTACT_EMAIL}</a>.</p>
  </div>
  <p style="font-size:12px;color:#64748b;line-height:1.5;margin:16px 4px">${esc(footerNote)} <a href="${SITE_URL}/safeguarding" style="color:#64748b">Safeguarding</a>.<br/>
  <a href="${esc(input.unsubscribeUrl)}" style="color:#64748b">Stop receiving weekly updates</a></p>
</div></body></html>`;

  return { subject, html, text, kind };
}

function alreadySentForWeek(data: ParentUpdatesFile, weekKey: string, studentEmail: string): boolean {
  return data.log.some(
    (l) => l.weekKey === weekKey && l.studentEmail === studentEmail && l.status === "sent" && l.kind !== "test"
  );
}

export function buildWeeklyDrafts(data: ParentUpdatesFile, window: WeekWindow): ParentUpdateDraft[] {
  const days = studentDays();
  const byDay = new Map(days.map((d) => [d.day, d]));
  return listEnrolledStudents(data).map((s) => {
    const c = data.contacts[s.studentEmail];
    const completed = getCompletedDaysWithTimes(s.studentEmail);
    const reported = new Set(c?.reportedDays ?? []);
    const inWindow = completed.filter((cd) => {
      if (reported.has(cd.day)) return false;
      if (!cd.completedAt) return false; // undated progress is never attributed to a week
      const t = new Date(cd.completedAt).getTime();
      return t > window.start.getTime() && t <= window.end.getTime();
    });
    const newDays = inWindow.map((cd) => cd.day);
    const allDone = days.length > 0 && days.every((d) => completed.some((cd) => cd.day === d.day));
    const parentEmail = c?.parentEmail;
    const unsub = parentEmail ? buildUnsubscribeUrl(s.studentEmail, parentEmail) ?? SITE_URL + "/safeguarding" : SITE_URL + "/safeguarding";
    const mail = buildParentUpdateEmail({
      studentName: s.studentName,
      days: newDays.map((d) => byDay.get(d)).filter((d): d is DayInfo => Boolean(d)),
      allDone,
      window,
      unsubscribeUrl: unsub,
    });
    let status: UpdateStatus = "ready";
    let reason: string | undefined;
    if (!parentEmail) {
      status = "no_parent_email";
      reason = "No parent email saved";
    } else if (c?.unsubscribed) {
      status = "unsubscribed";
      reason = "Parent unsubscribed";
    } else if (newDays.length === 0 && completed.length === 0) {
      status = "no_progress_yet";
      reason = "No course progress recorded yet, so no update is sent";
    } else if (alreadySentForWeek(data, window.weekKey, s.studentEmail)) {
      status = "already_sent";
      reason = "Already sent for this week";
    }
    return {
      studentEmail: s.studentEmail,
      studentName: s.studentName,
      parentEmail,
      status,
      reason,
      kind: mail.kind,
      completedDays: completed.map((c) => c.day),
      newDays,
      subject: mail.subject,
      html: mail.html,
      text: mail.text,
    };
  });
}

// ---------- sending ----------

export interface WeeklyRunResult {
  ok: boolean;
  weekKey: string;
  blocked?: string;
  sent: number;
  failed: number;
  skipped: number;
  dryRun: boolean;
}

export async function runWeeklyParentUpdates(options: {
  trigger: "cron" | "manual";
  actor?: string;
  now?: Date;
}): Promise<WeeklyRunResult> {
  const window = getWeekWindow(options.now);
  const kind = options.trigger === "cron" ? "weekly" : "manual";
  const storage = getParentUpdatesStorageStatus();
  if (!storage.ok) {
    console.error("[parent-updates] " + storage.reason);
    return { ok: false, weekKey: window.weekKey, blocked: storage.reason, sent: 0, failed: 0, skipped: 0, dryRun: false };
  }
  const data = await loadParentUpdates();
  const email = getParentUpdatesEmailStatus();
  if (!email.ok || !tokenSecret()) {
    const reason = !email.ok ? email.reason! : "No secret available to sign unsubscribe links. Nothing is sent.";
    data.log.push({ at: new Date().toISOString(), weekKey: window.weekKey, kind: "run", status: "blocked", reason, triggeredBy: options.actor ?? options.trigger });
    await saveParentUpdates(data);
    return { ok: false, weekKey: window.weekKey, blocked: reason, sent: 0, failed: 0, skipped: 0, dryRun: false };
  }

  const drafts = buildWeeklyDrafts(data, window);
  let sent = 0, failed = 0, skipped = 0;
  for (const d of drafts) {
    if (d.status !== "ready" || !d.parentEmail) {
      skipped++;
      data.log.push({ at: new Date().toISOString(), weekKey: window.weekKey, kind, status: "skipped", studentEmail: d.studentEmail, parentEmail: d.parentEmail, reason: d.reason, triggeredBy: options.actor ?? options.trigger });
      continue;
    }
    // Re-check enrolment right before sending.
    if (!isEnrolledStudent(data, d.studentEmail)) {
      skipped++;
      continue;
    }
    const ok = await sendTransactionalEmail({
      to: d.parentEmail,
      subject: d.subject,
      html: d.html,
      replyTo: CONTACT_EMAIL,
    });
    if (ok) {
      sent++;
      const c = data.contacts[d.studentEmail];
      if (c) c.reportedDays = Array.from(new Set([...(c.reportedDays ?? []), ...d.newDays])).sort((a, b) => a - b);
    } else failed++;
    data.log.push({ at: new Date().toISOString(), weekKey: window.weekKey, kind, status: ok ? "sent" : "failed", studentEmail: d.studentEmail, parentEmail: d.parentEmail, subject: d.subject, reason: ok ? undefined : "Email provider rejected the send", triggeredBy: options.actor ?? options.trigger });
  }
  data.log.push({ at: new Date().toISOString(), weekKey: window.weekKey, kind: "run", status: failed ? "failed" : "sent", reason: `Run finished: ${sent} sent, ${failed} failed, ${skipped} skipped (${drafts.length} enrolled students)`, triggeredBy: options.actor ?? options.trigger });
  await saveParentUpdates(data);
  return { ok: true, weekKey: window.weekKey, sent, failed, skipped, dryRun: false };
}

/** Sends this week's drafts to contact@ only, each marked [Test]. Never sends to parents. */
export async function sendWeeklyTestToContact(actor: string, now = new Date()): Promise<{ ok: boolean; error?: string; sent: number; drafts: number }> {
  const window = getWeekWindow(now);
  const storage = getParentUpdatesStorageStatus();
  if (!storage.ok) return { ok: false, error: storage.reason, sent: 0, drafts: 0 };
  const emailStatus = getParentUpdatesEmailStatus();
  if (!emailStatus.ok) return { ok: false, error: emailStatus.reason, sent: 0, drafts: 0 };
  const data = await loadParentUpdates();
  const drafts = buildWeeklyDrafts(data, window);
  let sent = 0;
  if (drafts.length === 0) {
    const days = studentDays().filter((d) => d.day === 1);
    const sample = buildParentUpdateEmail({ studentName: undefined, days, allDone: false, window, unsubscribeUrl: SITE_URL + "/safeguarding", test: true });
    const html = `<p style="font-family:Arial;padding:8px;background:#fef9c3"><strong>Test only.</strong> There are no enrolled students on the students track yet, so this shows the layout using Day 1 of the curriculum. It is not a real student's progress.</p>${sample.html}`;
    if (await sendTransactionalEmail({ to: CONTACT_EMAIL, subject: "[Test] Weekly parent update - layout preview", html, replyTo: CONTACT_EMAIL })) sent++;
  }
  for (const d of drafts.slice(0, 20)) {
    const note = `<p style="font-family:Arial;padding:8px;background:#fef9c3"><strong>Test only - sent to ${CONTACT_EMAIL}.</strong> Student: ${esc(d.studentEmail)}. Parent email: ${esc(d.parentEmail ?? "none saved")}. Status: ${esc(d.status)}${d.reason ? " (" + esc(d.reason) + ")" : ""}.</p>`;
    const ok = await sendTransactionalEmail({
      to: CONTACT_EMAIL,
      subject: `[Test] ${d.subject} - ${d.studentEmail}`,
      html: note + d.html,
      replyTo: CONTACT_EMAIL,
    });
    if (ok) sent++;
    data.log.push({ at: new Date().toISOString(), weekKey: window.weekKey, kind: "test", status: ok ? "sent" : "failed", studentEmail: d.studentEmail, parentEmail: CONTACT_EMAIL, subject: d.subject, triggeredBy: actor });
  }
  if (drafts.length === 0) {
    data.log.push({ at: new Date().toISOString(), weekKey: window.weekKey, kind: "test", status: sent ? "sent" : "failed", parentEmail: CONTACT_EMAIL, subject: "[Test] layout preview", triggeredBy: actor });
  }
  await saveParentUpdates(data);
  return { ok: sent > 0, sent, drafts: drafts.length, error: sent ? undefined : "The test email could not be sent." };
}

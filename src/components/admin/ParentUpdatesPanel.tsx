"use client";

import { useCallback, useEffect, useState } from "react";

interface StudentRow {
  studentEmail: string;
  studentName?: string;
  parentEmail: string;
  parentName: string;
  unsubscribed: boolean;
  updatedAt: string | null;
  source: string | null;
}

interface Draft {
  studentEmail: string;
  studentName?: string;
  parentEmail?: string;
  status: string;
  reason?: string;
  kind: "progress" | "neutral";
  newDays: number[];
  completedDays: number[];
  subject: string;
  html: string;
}

interface LogEntry {
  at: string;
  weekKey: string;
  kind: string;
  status: string;
  studentEmail?: string;
  parentEmail?: string;
  subject?: string;
  reason?: string;
  triggeredBy?: string;
}

interface WeekBlock {
  weekKey: string;
  start: string;
  end: string;
  drafts: Draft[];
}

interface Payload {
  storage: { ok: boolean; backend: string; reason?: string };
  email: { ok: boolean; provider: string; reason?: string };
  students: StudentRow[];
  closedWeek: WeekBlock;
  upcomingWeek: WeekBlock;
  log: LogEntry[];
}

function ist(value: string) {
  return new Date(value).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" }) + " IST";
}

const STATUS_LABEL: Record<string, string> = {
  ready: "Will be sent",
  no_parent_email: "No parent email",
  unsubscribed: "Unsubscribed",
  already_sent: "Already sent",
  no_progress_yet: "No progress yet",
};

export function ParentUpdatesPanel() {
  const [data, setData] = useState<Payload | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [edits, setEdits] = useState<Record<string, { parentEmail: string; parentName: string; studentName: string }>>({});
  const [week, setWeek] = useState<"upcoming" | "closed">("upcoming");
  const [openDraft, setOpenDraft] = useState<string | null>(null);

  const load = useCallback(async () => {
    setError(null);
    const res = await fetch("/api/admin/parent-updates", { cache: "no-store" });
    if (!res.ok) {
      setError("Could not load parent updates.");
      return;
    }
    const json = (await res.json()) as Payload;
    setData(json);
    const next: typeof edits = {};
    for (const s of json.students) {
      next[s.studentEmail] = { parentEmail: s.parentEmail, parentName: s.parentName, studentName: s.studentName ?? "" };
    }
    setEdits(next);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial fetch of admin data on mount
    void load();
  }, [load]);

  async function post(body: Record<string, unknown>, okMessage: string) {
    setBusy(true);
    setMessage(null);
    setError(null);
    try {
      const res = await fetch("/api/admin/parent-updates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(json.error ?? json.blocked ?? "The action failed.");
      } else if (body.action === "send_test") {
        setMessage(`Test sent to contact@verlinlabs.com (${json.sent} email${json.sent === 1 ? "" : "s"}).`);
      } else if (body.action === "send_week") {
        setMessage(`Weekly run finished: ${json.sent} sent, ${json.failed} failed, ${json.skipped} skipped.`);
      } else {
        setMessage(okMessage);
      }
      await load();
    } finally {
      setBusy(false);
    }
  }

  if (!data) {
    return <p className="text-sm text-text-secondary">{error ?? "Loading..."}</p>;
  }

  const block = week === "upcoming" ? data.upcomingWeek : data.closedWeek;
  const input = "w-full rounded-lg border border-border bg-background px-3 py-2 text-sm";
  const btn = "rounded-lg px-3 py-2 text-sm font-medium disabled:opacity-50";

  return (
    <div className="space-y-8">
      <section className="rounded-xl border border-border p-4">
        <h2 className="font-semibold text-foreground">Setup status</h2>
        <ul className="mt-2 space-y-1 text-sm">
          <li className={data.storage.ok ? "text-teal" : "text-red-600"}>
            Storage: {data.storage.ok ? `ready (${data.storage.backend})` : data.storage.reason}
          </li>
          <li className={data.email.ok ? "text-teal" : "text-red-600"}>
            Email sending: {data.email.ok ? `ready (${data.email.provider})` : data.email.reason}
          </li>
          <li className="text-text-secondary">
            Schedule: every Sunday at 6:30 PM IST. Updates go only to parent emails saved below for enrolled students on the students track.
          </li>
        </ul>
      </section>

      {error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      {message && <p className="rounded-lg bg-accent-teal/10 p-3 text-sm text-teal">{message}</p>}

      <section>
        <h2 className="font-semibold text-foreground">Parent emails for enrolled students</h2>
        <p className="mt-1 text-sm text-text-secondary">
          Used only to send weekly progress updates. Leave blank to send nothing for that student.
        </p>
        {data.students.length === 0 ? (
          <p className="mt-3 text-sm text-text-secondary">No enrolled students on the students track yet.</p>
        ) : (
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-xs uppercase text-text-secondary">
                <tr>
                  <th className="py-2 pr-3">Student</th>
                  <th className="py-2 pr-3">Student name (optional)</th>
                  <th className="py-2 pr-3">Parent email</th>
                  <th className="py-2 pr-3">Parent name (optional)</th>
                  <th className="py-2 pr-3">Status</th>
                  <th className="py-2"></th>
                </tr>
              </thead>
              <tbody>
                {data.students.map((s) => {
                  const e = edits[s.studentEmail] ?? { parentEmail: "", parentName: "", studentName: "" };
                  return (
                    <tr key={s.studentEmail} className="border-t border-border align-top">
                      <td className="py-2 pr-3">{s.studentEmail}</td>
                      <td className="py-2 pr-3">
                        <input className={input} value={e.studentName} onChange={(ev) => setEdits({ ...edits, [s.studentEmail]: { ...e, studentName: ev.target.value } })} />
                      </td>
                      <td className="py-2 pr-3">
                        <input className={input} type="email" value={e.parentEmail} onChange={(ev) => setEdits({ ...edits, [s.studentEmail]: { ...e, parentEmail: ev.target.value } })} />
                      </td>
                      <td className="py-2 pr-3">
                        <input className={input} value={e.parentName} onChange={(ev) => setEdits({ ...edits, [s.studentEmail]: { ...e, parentName: ev.target.value } })} />
                      </td>
                      <td className="py-2 pr-3">
                        {s.unsubscribed ? (
                          <button className="text-teal hover:underline" disabled={busy} onClick={() => post({ action: "resubscribe", studentEmail: s.studentEmail }, "Parent resubscribed.")}>
                            Unsubscribed - resubscribe
                          </button>
                        ) : s.parentEmail ? (
                          "Subscribed"
                        ) : (
                          "-"
                        )}
                      </td>
                      <td className="py-2">
                        <button
                          className={`${btn} bg-teal text-white`}
                          disabled={busy || !data.storage.ok}
                          onClick={() => post({ action: "save_contact", studentEmail: s.studentEmail, ...e }, "Saved.")}
                        >
                          Save
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-semibold text-foreground">Preview</h2>
          <div className="flex gap-2">
            <button className={`${btn} border border-border ${week === "upcoming" ? "bg-accent-teal/10" : ""}`} onClick={() => setWeek("upcoming")}>
              Week in progress
            </button>
            <button className={`${btn} border border-border ${week === "closed" ? "bg-accent-teal/10" : ""}`} onClick={() => setWeek("closed")}>
              Last completed week
            </button>
          </div>
        </div>
        <p className="mt-1 text-sm text-text-secondary">
          Week ending {block.weekKey} ({ist(block.start)} to {ist(block.end)}).
          {week === "upcoming" ? " Shows what the next Sunday email would contain based on progress recorded so far." : " The week the last Sunday run covered."}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button className={`${btn} bg-teal text-white`} disabled={busy || !data.storage.ok || !data.email.ok} onClick={() => post({ action: "send_test" }, "")}>
            Send test to contact@
          </button>
          <button
            className={`${btn} border border-border`}
            disabled={busy || !data.storage.ok || !data.email.ok}
            onClick={() => {
              if (window.confirm("Send the last completed week's updates to parents now? Parents who already received this week's update are skipped.")) {
                void post({ action: "send_week" }, "");
              }
            }}
          >
            Send last completed week now
          </button>
        </div>
        {block.drafts.length === 0 ? (
          <p className="mt-3 text-sm text-text-secondary">No enrolled students, so there is nothing to preview. The test email sends a layout preview built from Day 1 of the curriculum.</p>
        ) : (
          <ul className="mt-3 space-y-2">
            {block.drafts.map((d) => (
              <li key={d.studentEmail} className="rounded-xl border border-border p-3 text-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="font-medium text-foreground">{d.studentName ? `${d.studentName} (${d.studentEmail})` : d.studentEmail}</span>
                    <span className="ml-2 text-text-secondary">Parent: {d.parentEmail || "none saved"}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span>{STATUS_LABEL[d.status] ?? d.status}</span>
                    <span className="text-text-secondary">
                      {d.kind === "progress" ? `New days: ${d.newDays.join(", ")}` : "Neutral note"}
                    </span>
                    <button className="text-teal hover:underline" onClick={() => setOpenDraft(openDraft === d.studentEmail ? null : d.studentEmail)}>
                      {openDraft === d.studentEmail ? "Hide" : "Preview"}
                    </button>
                  </div>
                </div>
                {openDraft === d.studentEmail && (
                  <div className="mt-3">
                    <p className="mb-2 text-text-secondary">Subject: {d.subject}</p>
                    <iframe title={`Preview for ${d.studentEmail}`} sandbox="" srcDoc={d.html} className="h-96 w-full rounded-lg border border-border bg-white" />
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section>
        <h2 className="font-semibold text-foreground">Send log</h2>
        {data.log.length === 0 ? (
          <p className="mt-2 text-sm text-text-secondary">No runs yet.</p>
        ) : (
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-xs uppercase text-text-secondary">
                <tr>
                  <th className="py-2 pr-3">When</th>
                  <th className="py-2 pr-3">Week</th>
                  <th className="py-2 pr-3">Type</th>
                  <th className="py-2 pr-3">Status</th>
                  <th className="py-2 pr-3">Student</th>
                  <th className="py-2 pr-3">Sent to</th>
                  <th className="py-2">Note</th>
                </tr>
              </thead>
              <tbody>
                {data.log.map((l, i) => (
                  <tr key={i} className="border-t border-border">
                    <td className="py-2 pr-3 whitespace-nowrap">{ist(l.at)}</td>
                    <td className="py-2 pr-3">{l.weekKey}</td>
                    <td className="py-2 pr-3">{l.kind}</td>
                    <td className="py-2 pr-3">{l.status}</td>
                    <td className="py-2 pr-3">{l.studentEmail ?? "-"}</td>
                    <td className="py-2 pr-3">{l.parentEmail ?? "-"}</td>
                    <td className="py-2">{l.reason ?? ""}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

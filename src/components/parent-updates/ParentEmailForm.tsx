"use client";

import { useEffect, useState } from "react";

/** Optional parent email for weekly progress updates, shown to enrolled students-track learners on /my-course. */
export function ParentEmailForm() {
  const [available, setAvailable] = useState(false);
  const [parentEmail, setParentEmail] = useState("");
  const [saved, setSaved] = useState("");
  const [unsubscribed, setUnsubscribed] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    fetch("/api/parent-updates/me", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => {
        if (!j?.available) return;
        setAvailable(true);
        setParentEmail(j.parentEmail ?? "");
        setSaved(j.parentEmail ?? "");
        setUnsubscribed(Boolean(j.unsubscribed));
      })
      .catch(() => undefined);
  }, []);

  if (!available) return null;

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage(null);
    try {
      const res = await fetch("/api/parent-updates/me", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ parentEmail }),
      });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) setMessage(j.error ?? "Could not save.");
      else {
        setSaved(parentEmail);
        setMessage(parentEmail ? "Saved. Weekly updates will go to this email." : "Removed.");
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="mx-auto mt-8 max-w-3xl rounded-2xl border border-border p-5" aria-labelledby="parent-email-heading">
      <h2 id="parent-email-heading" className="text-lg font-semibold text-foreground">
        Parent email for weekly updates (optional)
      </h2>
      <p className="mt-1 text-sm text-text-secondary">
        Add a parent or guardian&apos;s email to receive a short progress update by email every Sunday evening.
        It is used only to share learning updates. A parent can stop the updates from any update email.
      </p>
      <form onSubmit={save} className="mt-3 flex flex-col gap-2 sm:flex-row">
        <label className="sr-only" htmlFor="parent-email-input">Parent email</label>
        <input
          id="parent-email-input"
          type="email"
          value={parentEmail}
          onChange={(e) => setParentEmail(e.target.value)}
          placeholder="parent@example.com"
          className="flex-1 rounded-lg border border-border bg-background px-3 py-2 text-sm"
        />
        <button type="submit" disabled={busy || parentEmail === saved} className="rounded-lg bg-teal px-4 py-2 text-sm font-medium text-white disabled:opacity-50">
          Save
        </button>
      </form>
      {unsubscribed && saved && <p className="mt-2 text-sm text-text-secondary">This parent email has unsubscribed from weekly updates.</p>}
      {message && <p className="mt-2 text-sm text-teal">{message}</p>}
    </section>
  );
}

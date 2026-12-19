"use client";

import { cn } from "@/lib/utils";
import type { ChatFlowId } from "@/lib/chat/types";
import {
  ArrowLeft,
  BookOpen,
  CalendarCheck,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  Loader2,
  School,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState, type ReactNode } from "react";

export const CONTACT_EMAIL = "contact@verlinlabs.com";
export const ENGLISH_PLAYLIST = "https://www.youtube.com/playlist?list=PLDTsVSb3toC8";
export const HINDI_PLAYLIST = "https://www.youtube.com/playlist?list=PLAbn-UpFExVA";
const BOOK_PAGE = "/free-session#book";

/* ---------------------------------------------------------------- */
/* Opening action cards                                              */
/* ---------------------------------------------------------------- */

const CARDS: Array<{
  id: ChatFlowId;
  title: string;
  subtitle: string;
  Icon: typeof CalendarCheck;
}> = [
  {
    id: "book",
    title: "Book a Free Live Session",
    subtitle: "Pick a 7-10 AM IST slot right here",
    Icon: CalendarCheck,
  },
  {
    id: "course",
    title: "Start Free AI Basics Course",
    subtitle: "8 lessons, in English or Hindi",
    Icon: BookOpen,
  },
  {
    id: "school",
    title: "Request a School Workshop",
    subtitle: "For teachers and principals",
    Icon: School,
  },
  {
    id: "paid",
    title: "Live Student Course (₹2,999)",
    subtitle: "Mentor-led live classes, Classes 6-12",
    Icon: GraduationCap,
  },
];

export function ChatActionCards({ onPick }: { onPick: (flow: ChatFlowId) => void }) {
  return (
    <div className="space-y-1.5" data-chat-actions="home">
      <p className="px-1 text-[11px] font-medium uppercase tracking-wide text-text-secondary">
        What would you like to do?
      </p>
      {CARDS.map(({ id, title, subtitle, Icon }) => (
        <button
          key={id}
          type="button"
          onClick={() => onPick(id)}
          className={cn(
            "flex w-full items-center gap-2.5 rounded-xl border px-3 py-2 text-left transition-colors",
            id === "book"
              ? "border-accent-teal/50 bg-accent-teal/10 hover:bg-accent-teal/20"
              : "border-border bg-background hover:border-accent-teal/40 hover:bg-accent-teal/10"
          )}
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent-teal/15 text-accent-teal">
            <Icon className="h-4 w-4" aria-hidden />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-semibold text-foreground">{title}</span>
            <span className="block text-[11px] text-text-secondary">{subtitle}</span>
          </span>
        </button>
      ))}
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* Shared bits                                                       */
/* ---------------------------------------------------------------- */

const inputCls =
  "w-full rounded-lg border border-border bg-background px-2.5 py-2 text-sm text-foreground placeholder:text-text-muted focus:border-accent-teal focus:outline-none focus:ring-2 focus:ring-accent-teal/20 disabled:opacity-50";
const primaryBtn =
  "inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-accent-teal px-3 py-2 text-sm font-semibold text-white transition hover:bg-teal disabled:opacity-50";
const secondaryBtn =
  "inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-accent-teal/30 bg-accent-teal/10 px-3 py-2 text-sm font-medium text-accent-teal transition-colors hover:bg-accent-teal/20";
const chipCls =
  "rounded-lg border border-border bg-background px-2 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-accent-teal/40 hover:bg-accent-teal/10 disabled:opacity-40";
const chipActive = "border-accent-teal bg-accent-teal text-white hover:bg-accent-teal";

function FlowShell({
  title,
  onBack,
  children,
}: {
  title: string;
  onBack: () => void;
  children: ReactNode;
}) {
  return (
    <div className="mb-3 space-y-2.5 rounded-xl border border-border bg-muted/40 p-3" data-chat-flow={title}>
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1 text-[11px] font-medium text-text-secondary transition-colors hover:text-accent-teal"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
          Back
        </button>
        <p className="text-xs font-semibold text-foreground">{title}</p>
      </div>
      {children}
    </div>
  );
}

function PageLink({
  href,
  children,
  onNavigate,
  primary,
}: {
  href: string;
  children: ReactNode;
  onNavigate: () => void;
  primary?: boolean;
}) {
  const external = href.startsWith("http");
  const cls = primary ? primaryBtn : secondaryBtn;
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
        <ExternalLink className="h-3.5 w-3.5" aria-hidden />
      </a>
    );
  }
  return (
    <Link href={href} className={cls} onClick={onNavigate}>
      {children}
    </Link>
  );
}

function isEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
}

function isPhone(v: string) {
  return /^[+\d][\d\s-]{7,15}$/.test(v.trim());
}

/* ---------------------------------------------------------------- */
/* 1. Book a free live session                                       */
/* ---------------------------------------------------------------- */

type Slot = { id: string; time: string; total: number; available: number };
type DayOption = { key: string; label: string };

function istDateKey(offsetDays: number): { key: string; weekday: number; label: string } {
  const d = new Date(Date.now() + offsetDays * 86_400_000);
  const key = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(d);
  const weekdayName = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Kolkata", weekday: "short" }).format(d);
  const dayMonth = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "numeric",
    month: "short",
  }).format(d);
  const weekday = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(weekdayName);
  const label = offsetDays === 0 ? "Today" : offsetDays === 1 ? "Tomorrow" : weekdayName + " " + dayMonth;
  return { key, weekday, label };
}

function upcomingWeekdays(): DayOption[] {
  const days: DayOption[] = [];
  for (let i = 0; i < 12 && days.length < 6; i++) {
    const d = istDateKey(i);
    // Free-session slots are offered on weekdays (the booking API returns none on Sat/Sun).
    if (d.weekday === 0 || d.weekday === 6) continue;
    days.push({ key: d.key, label: d.label });
  }
  return days;
}

function formatTime(t: string) {
  const [h, m] = t.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  const hh = h % 12 === 0 ? 12 : h % 12;
  return hh + ":" + String(m).padStart(2, "0") + " " + suffix;
}

type BookStep = "details" | "otp" | "done";

export function BookSessionFlow({
  onBack,
  onNavigate,
}: {
  onBack: () => void;
  onNavigate: () => void;
}) {
  const days = useMemo(() => upcomingWeekdays(), []);
  const [date, setDate] = useState(days[0]?.key ?? "");
  const [slots, setSlots] = useState<Slot[] | null>(null);
  const [slotsError, setSlotsError] = useState(false);
  const [slotId, setSlotId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [grade, setGrade] = useState("");
  const [language, setLanguage] = useState<"English" | "Hindi/Hinglish">("English");
  const [step, setStep] = useState<BookStep>("details");
  const [challengeId, setChallengeId] = useState<string | null>(null);
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    if (!date) return;
    let cancelled = false;
    Promise.resolve().then(() => {
      if (cancelled) return;
      setSlots(null);
      setSlotsError(false);
      setSlotId(null);
    });
    fetch("/api/booking/slots?audience=students&date=" + encodeURIComponent(date))
      .then(async (res) => {
        if (!res.ok) throw new Error("slots");
        const data = (await res.json()) as { slots?: Slot[] };
        if (!cancelled) setSlots(Array.isArray(data.slots) ? data.slots : []);
      })
      .catch(() => {
        if (!cancelled) {
          setSlots([]);
          setSlotsError(true);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [date]);

  const selectedSlot = slots?.find((s) => s.id === slotId) ?? null;
  const dayLabel = days.find((d) => d.key === date)?.label ?? date;

  const validDetails =
    Boolean(selectedSlot) &&
    name.trim().length >= 2 &&
    isEmail(email) &&
    grade !== "" &&
    (phone.trim() === "" || isPhone(phone));

  async function requestCode() {
    if (!validDetails || !selectedSlot) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/booking/otp/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          date,
          slotId: selectedSlot.id,
          name: name.trim(),
          email: email.trim(),
          audience: "students",
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { challengeId?: string; error?: string };
      if (res.ok && data.challengeId) {
        setChallengeId(data.challengeId);
        setStep("otp");
        return;
      }
      if (res.status === 409) {
        setError("That slot just filled up. Please pick another time.");
        setSlotId(null);
        return;
      }
      if (res.status === 429) {
        setError("Too many attempts. Please wait a few minutes and try again.");
        return;
      }
      if (res.status === 400) {
        setError("Please check the details and try again.");
        return;
      }
      // Email or storage problem on the server: hand off to the full booking page.
      setFallback(true);
    } catch {
      setFallback(true);
    } finally {
      setBusy(false);
    }
  }

  async function verifyCode() {
    if (!challengeId || code.trim().length < 4) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/booking/otp/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ challengeId, code: code.trim() }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        booking?: { id?: string; time?: string };
        error?: string;
      };
      if (res.ok && data.booking) {
        setStep("done");
        return;
      }
      if (res.status === 410) {
        setError("That code has expired. Go back and request a new one.");
        return;
      }
      if (res.status === 409) {
        setError("That slot just filled up. Go back and pick another time.");
        return;
      }
      setError("That code did not match. Please check your email and try again.");
    } catch {
      setError("Could not confirm right now. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  if (step === "done") {
    return (
      <FlowShell title="Booked" onBack={onBack}>
        <div className="flex items-start gap-2 rounded-lg bg-accent-teal/10 p-3 text-sm text-foreground">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-teal" aria-hidden />
          <p>
            Your free session is booked for <strong>{dayLabel}</strong>
            {selectedSlot ? (
              <>
                {" "}
                at <strong>{formatTime(selectedSlot.time)} IST</strong>
              </>
            ) : null}
            . A confirmation email is on its way to {email.trim()}.
          </p>
        </div>
        <PageLink href="/free-course/what-is-ai" onNavigate={onNavigate}>
          Start Lesson 1 of the Free Course
        </PageLink>
      </FlowShell>
    );
  }

  if (fallback) {
    return (
      <FlowShell title="Book a Free Live Session" onBack={onBack}>
        <p className="text-sm text-foreground">
          Online booking in the chat is not available right now. Please finish on the booking page, or email us at{" "}
          <a href={"mailto:" + CONTACT_EMAIL} className="text-accent-teal underline">
            {CONTACT_EMAIL}
          </a>
          .
        </p>
        <PageLink href={BOOK_PAGE} onNavigate={onNavigate} primary>
          Open the booking page
        </PageLink>
      </FlowShell>
    );
  }

  if (step === "otp") {
    return (
      <FlowShell title="Confirm your email" onBack={() => setStep("details")}>
        <p className="text-sm text-foreground">
          We sent a one-time code to <strong>{email.trim()}</strong>. Enter it to confirm your seat for{" "}
          <strong>{dayLabel}</strong>
          {selectedSlot ? ", " + formatTime(selectedSlot.time) + " IST" : ""}.
        </p>
        <input
          className={inputCls}
          inputMode="numeric"
          autoComplete="one-time-code"
          placeholder="Enter code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          maxLength={12}
          aria-label="One-time code"
        />
        {error && <p className="text-xs text-red-600">{error}</p>}
        <button type="button" className={primaryBtn} disabled={busy || code.trim().length < 4} onClick={() => void verifyCode()}>
          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          Confirm booking
        </button>
      </FlowShell>
    );
  }

  return (
    <FlowShell title="Book a Free Live Session" onBack={onBack}>
      <div>
        <p className="mb-1 text-[11px] font-medium text-text-secondary">1. Pick a day (Mon-Fri)</p>
        <div className="flex flex-wrap gap-1.5">
          {days.map((d) => (
            <button
              key={d.key}
              type="button"
              onClick={() => setDate(d.key)}
              className={cn(chipCls, d.key === date && chipActive)}
            >
              {d.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-1 text-[11px] font-medium text-text-secondary">2. Pick a time (IST)</p>
        {slots === null ? (
          <p className="flex items-center gap-1.5 text-xs text-text-secondary">
            <Loader2 className="h-3.5 w-3.5 animate-spin" /> Loading slots...
          </p>
        ) : slots.length === 0 ? (
          <div className="space-y-1.5">
            <p className="text-xs text-text-secondary">
              {slotsError
                ? "Could not load slots here."
                : "No slots are open on this day. Try another day, or use the booking page."}
            </p>
            <PageLink href={BOOK_PAGE} onNavigate={onNavigate}>
              Open the booking page
            </PageLink>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-1.5">
            {slots.map((s) => (
              <button
                key={s.id}
                type="button"
                disabled={s.available <= 0}
                onClick={() => setSlotId(s.id)}
                className={cn(chipCls, s.id === slotId && chipActive)}
              >
                {formatTime(s.time)}
                {s.available <= 0 ? " (full)" : ""}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="space-y-1.5">
        <p className="text-[11px] font-medium text-text-secondary">3. Your details</p>
        <input className={inputCls} placeholder="Student or parent name" value={name} onChange={(e) => setName(e.target.value)} maxLength={120} aria-label="Name" />
        <input className={inputCls} type="email" placeholder="Email (for the confirmation code)" value={email} onChange={(e) => setEmail(e.target.value)} maxLength={200} aria-label="Email" />
        <input className={inputCls} type="tel" placeholder="Phone (optional)" value={phone} onChange={(e) => setPhone(e.target.value)} maxLength={20} aria-label="Phone" />
        <div className="grid grid-cols-2 gap-1.5">
          <select className={inputCls} value={grade} onChange={(e) => setGrade(e.target.value)} aria-label="Student class">
            <option value="">Class</option>
            {[6, 7, 8, 9, 10, 11, 12].map((g) => (
              <option key={g} value={"Class " + g}>
                Class {g}
              </option>
            ))}
          </select>
          <select
            className={inputCls}
            value={language}
            onChange={(e) => setLanguage(e.target.value as "English" | "Hindi/Hinglish")}
            aria-label="Preferred language"
          >
            <option value="English">English</option>
            <option value="Hindi/Hinglish">Hindi/Hinglish</option>
          </select>
        </div>
      </div>

      {error && <p className="text-xs text-red-600">{error}</p>}
      <button type="button" className={primaryBtn} disabled={!validDetails || busy} onClick={() => void requestCode()}>
        {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
        Send confirmation code
      </button>
      <p className="text-center text-[10px] text-text-secondary">
        Free session, 7-10 AM IST. Prefer the full page?{" "}
        <Link href={BOOK_PAGE} onClick={onNavigate} className="text-accent-teal underline">
          Book here
        </Link>
      </p>
    </FlowShell>
  );
}

/* ---------------------------------------------------------------- */
/* 2. Free course                                                    */
/* ---------------------------------------------------------------- */

export function FreeCourseFlow({ onBack, onNavigate }: { onBack: () => void; onNavigate: () => void }) {
  return (
    <FlowShell title="Start Free AI Basics Course" onBack={onBack}>
      <p className="text-sm text-foreground">
        8 short lessons for Classes 6-12, with kid-friendly examples. Start with Lesson 1, or watch the playlist in
        English or Hindi.
      </p>
      <PageLink href="/free-course/what-is-ai" onNavigate={onNavigate} primary>
        Open Lesson 1: What is AI?
      </PageLink>
      <PageLink href={ENGLISH_PLAYLIST} onNavigate={onNavigate}>
        English playlist on YouTube
      </PageLink>
      <PageLink href={HINDI_PLAYLIST} onNavigate={onNavigate}>
        Hindi playlist on YouTube
      </PageLink>
      <PageLink href="/free-course" onNavigate={onNavigate}>
        See all lessons
      </PageLink>
    </FlowShell>
  );
}

/* ---------------------------------------------------------------- */
/* 3. School workshop inquiry                                        */
/* ---------------------------------------------------------------- */

export function SchoolWorkshopFlow({ onBack, onNavigate }: { onBack: () => void; onNavigate: () => void }) {
  const [name, setName] = useState("");
  const [school, setSchool] = useState("");
  const [city, setCity] = useState("");
  const [contact, setContact] = useState("");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<"idle" | "sent" | "fallback">("idle");
  const [error, setError] = useState<string | null>(null);

  const contactOk = isEmail(contact) || isPhone(contact);
  const valid = name.trim().length >= 2 && school.trim().length >= 2 && city.trim().length >= 2 && contactOk;

  const messageBody = [
    "School workshop request (from the site chat)",
    "Name: " + name.trim(),
    "School: " + school.trim(),
    "City: " + city.trim(),
    "Contact: " + contact.trim(),
    note.trim() ? "Note: " + note.trim() : "",
  ]
    .filter(Boolean)
    .join("\n");

  const mailto =
    "mailto:" +
    CONTACT_EMAIL +
    "?subject=" +
    encodeURIComponent("School workshop request - " + (school.trim() || "our school")) +
    "&body=" +
    encodeURIComponent(messageBody);

  async function submit() {
    if (!valid) return;
    if (!isEmail(contact)) {
      // The contact inbox endpoint needs an email; with only a phone, hand off to email.
      setStatus("fallback");
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/sheets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "contact",
          name: name.trim(),
          email: contact.trim(),
          message: messageBody,
          source: "Chatbot school workshop request",
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { success?: boolean };
      setStatus(res.ok && data.success ? "sent" : "fallback");
    } catch {
      setStatus("fallback");
    } finally {
      setBusy(false);
    }
  }

  if (status === "sent") {
    return (
      <FlowShell title="Request sent" onBack={onBack}>
        <div className="flex items-start gap-2 rounded-lg bg-accent-teal/10 p-3 text-sm text-foreground">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-teal" aria-hidden />
          <p>Thank you! We received your school workshop request and will get back to you soon.</p>
        </div>
        <PageLink href="/schools" onNavigate={onNavigate}>
          See Verlin Labs for Schools
        </PageLink>
      </FlowShell>
    );
  }

  if (status === "fallback") {
    return (
      <FlowShell title="Request a School Workshop" onBack={() => setStatus("idle")}>
        <p className="text-sm text-foreground">
          Please send your request by email. We have filled it in for you, just press send.
        </p>
        <a href={mailto} className={primaryBtn}>
          Email {CONTACT_EMAIL}
        </a>
        <PageLink href="/contact?topic=schools" onNavigate={onNavigate}>
          Use the schools contact form
        </PageLink>
      </FlowShell>
    );
  }

  return (
    <FlowShell title="Request a School Workshop" onBack={onBack}>
      <p className="text-xs text-text-secondary">For teachers and principals in Pune, Ahmedabad, Jaipur and anywhere in India. Tell us about your school and we will reply.</p>
      <div className="space-y-1.5">
        <input className={inputCls} placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} maxLength={120} aria-label="Your name" />
        <input className={inputCls} placeholder="School name" value={school} onChange={(e) => setSchool(e.target.value)} maxLength={160} aria-label="School name" />
        <div className="space-y-1.5">
          <input className={inputCls} placeholder="Pune, Ahmedabad, Jaipur, or your city" value={city} onChange={(e) => setCity(e.target.value)} maxLength={80} aria-label="City" />
          <div className="flex flex-wrap items-center gap-1.5" data-chat-city-chips>
            <span className="text-[10px] text-text-secondary">Popular:</span>
            {["Pune", "Ahmedabad", "Jaipur"].map((c) => (
              <button key={c} type="button" onClick={() => setCity(c)} className={cn(chipCls, city.trim().toLowerCase() === c.toLowerCase() && chipActive)}>
                {c}
              </button>
            ))}
            <span className="text-[10px] text-text-secondary">Any city in India is welcome</span>
          </div>
        </div>
        <input className={inputCls} placeholder="Email or phone" value={contact} onChange={(e) => setContact(e.target.value)} maxLength={200} aria-label="Email or phone" />
        <input className={inputCls} placeholder="Classes or anything else (optional)" value={note} onChange={(e) => setNote(e.target.value)} maxLength={300} aria-label="Note" />
      </div>
      {contact.trim() && !contactOk && <p className="text-xs text-red-600">Please enter a valid email or phone number.</p>}
      {error && <p className="text-xs text-red-600">{error}</p>}
      <button type="button" className={primaryBtn} disabled={!valid || busy} onClick={() => void submit()}>
        {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
        Send workshop request
      </button>
    </FlowShell>
  );
}

/* ---------------------------------------------------------------- */
/* 4. Paid live student course                                       */
/* ---------------------------------------------------------------- */

export function PaidCourseFlow({ onBack, onNavigate }: { onBack: () => void; onNavigate: () => void }) {
  return (
    <FlowShell title="Live Student Course" onBack={onBack}>
      <p className="text-sm text-foreground">
        Live, mentor-led AI classes for <strong>Classes 6-12</strong>. Students learn how AI works, how to use it
        safely and honestly, and build small projects of their own. Course fee: <strong>₹2,999</strong>.
      </p>
      <p className="text-xs text-text-secondary">
        Not sure yet? Join the free live session first and see how we teach.
      </p>
      <PageLink href={BOOK_PAGE} onNavigate={onNavigate} primary>
        Book a Free Demo Session
      </PageLink>
      <PageLink href="/courses/students" onNavigate={onNavigate}>
        View the Student Course
      </PageLink>
      <PageLink href="/schools" onNavigate={onNavigate}>
        For Schools
      </PageLink>
    </FlowShell>
  );
}

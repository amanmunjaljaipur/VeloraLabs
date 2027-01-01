"use client";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { ArrowRight, CheckCircle2, Mail } from "lucide-react";
import Link from "next/link";
import { FormEvent, ReactNode, useEffect, useState } from "react";

type Track = "school" | "business";

export function TrackLink({ track, children }: { track: Track; children: ReactNode }) {
  return (
    <a
      href="#discovery-call"
      onClick={() => {
        window.dispatchEvent(new CustomEvent("ai-consultancy-track", { detail: track }));
      }}
      className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-foreground underline decoration-accent-teal/60 underline-offset-4 hover:decoration-accent-teal"
    >
      {children}
      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
    </a>
  );
}

const initial = {
  track: "",
  name: "",
  email: "",
  organization: "",
  phone: "",
  preferredTime: "",
  message: "",
  website: "",
};

const fieldClass =
  "w-full rounded-xl border border-border bg-card px-4 text-foreground placeholder:text-text-secondary/60 focus:border-accent-teal focus:ring-2 focus:ring-accent-teal/20 focus:outline-none";

export function ConsultancyForm() {
  const [data, setData] = useState(initial);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    const onTrack = (event: Event) => {
      const track = (event as CustomEvent<Track>).detail;
      if (track === "school" || track === "business") {
        setData((prev) => ({ ...prev, track }));
      }
    };
    window.addEventListener("ai-consultancy-track", onTrack);
    return () => window.removeEventListener("ai-consultancy-track", onTrack);
  }, []);

  const update = (key: keyof typeof initial, value: string) =>
    setData((prev) => ({ ...prev, [key]: value }));

  const trackLabel =
    data.track === "school" ? "For Schools" : data.track === "business" ? "For Businesses" : "";
  const mailBody = [
    "Hello Verlin Labs,",
    "",
    "I would like to book a free 30-minute AI consultancy discovery call.",
    "",
    `Track: ${trackLabel}`,
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `School or business: ${data.organization}`,
    ...(data.phone ? [`Phone: ${data.phone}`] : []),
    ...(data.preferredTime ? [`Preferred day and time: ${data.preferredTime}`] : []),
    "",
    data.message,
  ].join("\n");
  const mailto = `mailto:contact@verlinlabs.com?subject=${encodeURIComponent(
    "Free AI consultancy discovery call" + (trackLabel ? " - " + trackLabel : "")
  )}&body=${encodeURIComponent(mailBody)}`;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/ai-consultancy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = (await res.json().catch(() => ({}))) as { success?: boolean; error?: string };
      if (!res.ok || body.success !== true) {
        setError(body.error || "We could not send your request. Please email us directly.");
        setStatus("error");
        return;
      }
      setStatus("sent");
      setData(initial);
    } catch {
      setError("We could not send your request. Please check your connection or email us directly.");
      setStatus("error");
    }
  }

  const mailLink = (
    <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-text-secondary">
      <Mail className="h-4 w-4 shrink-0 text-accent-teal" aria-hidden />
      <span>Prefer email?</span>
      <a href={mailto} className="font-medium text-foreground underline underline-offset-4 break-all">
        Write to contact@verlinlabs.com
      </a>
    </p>
  );

  if (status === "sent") {
    return (
      <Card className="border-accent-teal/30 p-6 text-center md:p-10">
        <div role="status">
          <CheckCircle2 className="mx-auto h-10 w-10 text-accent-teal" aria-hidden />
          <h3 className="mt-4 text-xl font-semibold text-foreground">Thank you, we have your request</h3>
          <p className="mt-3 leading-relaxed text-text-secondary">
            We will contact you to arrange a time for your free 30-minute discovery call.
          </p>
        </div>
        <div className="mt-6 flex justify-center">{mailLink}</div>
        <Button className="mt-6" variant="secondary" onClick={() => setStatus("idle")}>
          Send another request
        </Button>
      </Card>
    );
  }

  return (
    <Card className="p-5 md:p-8">
      <form onSubmit={onSubmit} className="space-y-5">
        <p className="text-sm text-text-secondary">Fields marked with * are required.</p>
        <div className="space-y-2">
          <label htmlFor="consultancy-track" className="block text-sm font-medium text-foreground">
            I am enquiring for *
          </label>
          <select
            id="consultancy-track"
            name="track"
            required
            value={data.track}
            onChange={(e) => update("track", e.target.value)}
            className={`${fieldClass} h-12`}
          >
            <option value="" disabled>
              Choose a school or a business
            </option>
            <option value="school">A school</option>
            <option value="business">A business</option>
          </select>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <Input
            id="consultancy-name"
            name="name"
            label="Your name *"
            autoComplete="name"
            required
            minLength={2}
            maxLength={120}
            value={data.name}
            onChange={(e) => update("name", e.target.value)}
          />
          <Input
            id="consultancy-email"
            name="email"
            type="email"
            label="Email address *"
            autoComplete="email"
            required
            maxLength={254}
            value={data.email}
            onChange={(e) => update("email", e.target.value)}
          />
          <Input
            id="consultancy-organization"
            name="organization"
            label="School or business name *"
            autoComplete="organization"
            required
            minLength={2}
            maxLength={160}
            value={data.organization}
            onChange={(e) => update("organization", e.target.value)}
          />
          <Input
            id="consultancy-phone"
            name="phone"
            type="tel"
            label="Phone (optional)"
            autoComplete="tel"
            maxLength={30}
            value={data.phone}
            onChange={(e) => update("phone", e.target.value)}
          />
        </div>
        <Input
          id="consultancy-time"
          name="preferredTime"
          label="Preferred day and time (optional)"
          placeholder="Tell us when a call would suit you"
          maxLength={200}
          value={data.preferredTime}
          onChange={(e) => update("preferredTime", e.target.value)}
        />
        <div className="space-y-2">
          <label htmlFor="consultancy-message" className="block text-sm font-medium text-foreground">
            What would you like help with? *
          </label>
          <textarea
            id="consultancy-message"
            name="message"
            rows={4}
            required
            minLength={10}
            maxLength={3000}
            value={data.message}
            onChange={(e) => update("message", e.target.value)}
            className={`${fieldClass} py-3`}
            placeholder={
              data.track === "business"
                ? "Share a little about your team and the work you would like to improve."
                : data.track === "school"
                  ? "Share a little about your school, your students and what you have in mind."
                  : "Tell us a little about what you would like to achieve."
            }
          />
        </div>
        <div hidden aria-hidden="true">
          <label htmlFor="consultancy-website">Leave this field empty</label>
          <input
            id="consultancy-website"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={data.website}
            onChange={(e) => update("website", e.target.value)}
          />
        </div>
        {status === "error" && (
          <p role="alert" className="text-sm text-red-500">
            {error}
          </p>
        )}
        <Button type="submit" variant="cta" size="lg" loading={status === "sending"} className="w-full sm:w-auto">
          Request a free discovery call
        </Button>
        {mailLink}
        <p className="text-xs text-text-secondary">
          See our{" "}
          <Link href="/privacy" className="underline underline-offset-2">
            privacy policy
          </Link>{" "}
          to learn how we handle your details.
        </p>
        <noscript>
          <p className="text-sm text-text-secondary">
            To send your request without JavaScript, please use the email link above.
          </p>
        </noscript>
      </form>
    </Card>
  );
}

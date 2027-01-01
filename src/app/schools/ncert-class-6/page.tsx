import { BreadcrumbJsonLd } from "@/components/layout/BreadcrumbJsonLd";
import { PageHeader } from "@/components/layout/PageHeader";
import { CONTACT_EMAIL } from "@/lib/brand-email";
import { CLASS6_NCERT_SUBJECTS } from "@/lib/ncert/class6-catalog";
import { createMetadata } from "@/lib/seo";
import { BookOpen, CheckCircle2, PlayCircle, Sparkles } from "lucide-react";
import Link from "next/link";

export const metadata = createMetadata({
  title: "Class 6 NCERT Visual Learning & Kid Coding Studio Stack for Schools",
  absoluteTitle: true,
  description:
    "Chapter-by-chapter NCERT Class 6 explainer videos built around relatable Indian anchor stories, original diagrams, worked exam questions, and hands-on Kid Coding Studio mini-apps for schools.",
  path: "/schools/ncert-class-6",
  keywords: [
    "NCERT Class 6 videos for schools",
    "Curiosity Science Class 6",
    "Ganita Prakash Class 6",
    "AI learning stack for schools India",
    "Verlin Labs schools",
  ],
});

const PILLARS = [
  {
    title: "Overview, then deep walkthrough",
    body: "Every chapter opens with a clear big-picture map before zooming into concepts step by step, so students understand the full idea instead of memorising isolated paragraphs.",
  },
  {
    title: "One relatable Indian anchor story per chapter",
    body: "From a kitchen pressure cooker to a cricket pitch, Diwali rangoli diyas, or a school botanical walk, each chapter explains every concept and worked question through one familiar story.",
  },
  {
    title: "Original diagrams & Pause-and-Guess questions",
    body: "Every visual concept gets custom-drawn diagrams — protractors, magnetic field lines, balanced thalis, dot patterns, and ruler parallax — paired with interactive thinking pauses before answers appear.",
  },
  {
    title: "Transfer to real life + Kid Coding Studio",
    body: "Dedicated 'Where else do you see this?' beats help students apply concepts beyond exams, and each chapter includes a plain-English vibe-coding activity in Verlin Labs Kid Coding Studio.",
  },
];

const INSIDE_EACH_CHAPTER = [
  "Warm introduction & big-picture chapter overview",
  "Original step-by-step visual diagrams (20–25 visual beats per chapter)",
  "Every important NCERT & school-exam question type with worked step-by-step solutions",
  "'Where else do you see this?' real-world application examples",
  "Hands-on Kid Coding Studio mini-app prompt (plain English, no code syntax required)",
  "5-question rapid-fire recap quiz with explained answers",
];

export default function SchoolsNcertClass6Page() {
  return (
    <main>
      <BreadcrumbJsonLd
        currentPath="/schools/ncert-class-6"
        items={[
          { label: "Home", href: "/" },
          { label: "For Schools", href: "/schools" },
          { label: "Class 6 NCERT Stack" },
        ]}
      />

      <PageHeader
        eyebrow="For School Principals & Academic Leads"
        title="NCERT Class 6 Chapter Videos + Kid Coding Studio"
        subtitle="A concept-first NCERT learning stack designed for Indian schools — helping Class 6 students genuinely understand every chapter through relatable stories, original diagrams, worked exam questions, and interactive mini-apps."
      />

      <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          {PILLARS.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-border bg-card p-6 shadow-sm"
            >
              <div className="flex items-center gap-2 text-primary">
                <Sparkles className="h-5 w-5" />
                <h2 className="text-lg font-semibold text-foreground">{item.title}</h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-border bg-muted/30 p-6 sm:p-8">
          <h2 className="text-xl font-bold text-foreground">What every chapter video includes</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {INSIDE_EACH_CHAPTER.map((line) => (
              <li key={line} className="flex items-start gap-2.5 text-sm text-foreground">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-foreground">NCERT Class 6 Syllabus Coverage</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Aligned with the current NEP 2020 / NCF-SE NCERT textbooks. Core Science and Mathematics chapters are produced first, followed by Social Science, English, NEP skill books, and languages.
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-6">
            {CLASS6_NCERT_SUBJECTS.map((subj) => {
              const readyCount = subj.chapters.filter((c) => c.status === "ready").length;
              return (
                <div key={subj.id} className="rounded-2xl border border-border bg-card p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <BookOpen className="h-5 w-5 text-primary" />
                      <h3 className="text-lg font-semibold text-foreground">
                        {subj.subject} — <span className="italic font-normal">{subj.book}</span>
                      </h3>
                    </div>
                    <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                      {readyCount > 0
                        ? `${readyCount} of ${subj.chapters.length} chapters ready`
                        : `${subj.chapters.length} items in roadmap`}
                    </span>
                  </div>

                  <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                    {subj.chapters.map((ch) => (
                      <div
                        key={ch.id}
                        className="flex items-start justify-between gap-3 rounded-xl border border-border/70 bg-background px-3.5 py-2.5 text-sm"
                      >
                        <div>
                          <p className="font-medium text-foreground">
                            Ch {ch.chapterNum}: {ch.title}
                          </p>
                          {ch.anchorStory && (
                            <p className="mt-0.5 text-xs text-muted-foreground">
                              Anchor story: {ch.anchorStory}
                            </p>
                          )}
                        </div>
                        <span
                          className={
                            ch.status === "ready"
                              ? "shrink-0 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-300"
                              : "shrink-0 rounded-full bg-muted px-2.5 py-0.5 text-xs text-muted-foreground"
                          }
                        >
                          {ch.status === "ready" ? `Ready (${ch.duration})` : "Planned"}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-12 rounded-2xl border border-primary/25 bg-primary/5 p-6 sm:p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-primary">
                <PlayCircle className="h-5 w-5" />
                <span className="text-sm font-semibold uppercase tracking-wide">
                  Preview with your faculty
                </span>
              </div>
              <h2 className="mt-2 text-2xl font-bold text-foreground">
                Request a demo for your school
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                We tailor access and implementation to your school's timetable and classes. Book a free live intro session or write to us directly at{" "}
                <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-primary underline">
                  {CONTACT_EMAIL}
                </a>{" "}
                to preview sample Class 6 chapters and Kid Coding Studio activities with your teachers.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/free-session" className="inline-flex items-center justify-center rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition hover:opacity-90">
                Book a free intro session
              </Link>
              <Link href="/schools" className="inline-flex items-center justify-center rounded-xl border border-border bg-background px-5 py-2.5 text-sm font-semibold text-foreground transition hover:bg-muted">
                Explore school workshops
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

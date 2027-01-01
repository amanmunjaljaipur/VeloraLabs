import { devanagariFont } from "@/lib/ncert/class6-devanagari";
import { BreadcrumbJsonLd } from "@/components/layout/BreadcrumbJsonLd";
import { NcertClassPicker } from "@/components/ncert/NcertClassPicker";
import { NcertSearch } from "@/components/ncert/NcertSearch";
import { ncertAvailability } from "@/components/ncert/NcertPublicClassPage";
import { getNcertSearchIndex } from "@/lib/ncert/ncert-classes";
import { Suspense } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { CONTACT_EMAIL } from "@/lib/brand-email";
import { class6SubjectAvailable, formatDuration, getClass6PublicLibrary } from "@/lib/ncert/class6-library";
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

const CHAPTER_STEPS = [
  {
    title: "Start Here: Chapter Summary",
    body: "A short overview of the whole chapter, built around one familiar story, so students see the big picture before the details.",
  },
  {
    title: "Learn Topic by Topic",
    body: "One video for each topic in the chapter, taught slowly at a teacher's pace with step-by-step diagrams and the same story example.",
  },
  {
    title: "Practice: Questions",
    body: "A chapter questions video that solves the exercise questions step by step, with a list so students can jump straight to any question.",
  },
];

export default function SchoolsNcertClass6Page() {
  const library = getClass6PublicLibrary();
  return (
    <main className={devanagariFont.variable + " class6-library"}>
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

      <section className="mx-auto max-w-5xl px-4 pt-8 sm:px-6 lg:px-8">
        <NcertClassPicker current={6} mode="public" available={ncertAvailability()} />
        <div className="mt-4">
          <Suspense fallback={null}>
            <NcertSearch docs={getNcertSearchIndex()} classNum={6} />
          </Suspense>
        </div>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href="/free-session" className="inline-flex min-h-11 items-center rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
            Book a free live demo session
          </Link>
        </div>
      </section>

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

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {CHAPTER_STEPS.map((step, i) => (
              <div key={step.title} className="rounded-2xl border border-border bg-card p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-primary">Step {i + 1}</p>
                <h3 className="mt-1 text-base font-semibold text-foreground">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
              </div>
            ))}
          </div>

          <nav aria-label="Subjects" className="mt-8 flex flex-wrap gap-2">
            {library.map((subj) => (
              <a
                key={subj.id}
                href={`#${subj.id}`}
                className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition hover:bg-muted"
              >
                {subj.tabLabel}
                {!class6SubjectAvailable(subj) && (
                  <span className="ml-2 rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                    Coming soon
                  </span>
                )}
              </a>
            ))}
          </nav>

          <div className="mt-6 space-y-6">
            {library.map((subj) => (
              <div key={subj.id} id={subj.id} className="scroll-mt-24 rounded-2xl border border-border bg-card p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <BookOpen className="h-5 w-5 text-primary" />
                    <h3 className="text-lg font-semibold text-foreground">
                      {subj.subject} — <span className="italic font-normal">{subj.book}</span>
                    </h3>
                  </div>
                  <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                    {subj.id === "english"
                      ? subj.readyChapters + " of " + subj.chapters.length + " unit overviews ready"
                      : subj.readyChapters > 0 || subj.bookOverviews?.some((o) => o.status === "ready")
                        ? subj.readyChapters +
                          " of " +
                          subj.chapters.length +
                          (subj.id === "nep-skills-languages" ? " book overviews ready" : " chapters ready")
                        : subj.chapters.length + " items in roadmap"}
                  </span>
                </div>

                {subj.bookOverviews && subj.bookOverviews.length > 0 && (
                  <div className="mt-4">
                    <h4 className="mb-2 text-base font-semibold text-foreground">Book overview</h4>
                    <ul className="grid gap-3 sm:grid-cols-2">
                      {subj.bookOverviews.map((o) => (
                        <li key={o.key} className="flex items-start justify-between gap-3 rounded-xl border border-border/70 bg-background px-3.5 py-2.5 text-sm">
                          <span className="font-medium text-foreground">{o.title}</span>
                          <span className="shrink-0 text-xs text-muted-foreground">
                            {o.status === "ready"
                              ? "Ready" + (o.durationSec ? " (" + formatDuration(o.durationSec) + ")" : "")
                              : "Coming soon"}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <h4 className="mt-4 text-base font-semibold text-foreground">Chapters</h4>
                  </div>
                )}

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {subj.chapters.map((ch) => {
                    const summaryReady = ch.summary.status === "ready";
                    const summaryLen = formatDuration(ch.summary.durationSec);
                    const topicReady = ch.topics.filter((t) => t.status === "ready").length;
                    return (
                      <details
                        key={ch.id}
                        className="group rounded-xl border border-border/70 bg-background px-3.5 py-2.5 text-sm"
                      >
                        <summary className="flex cursor-pointer list-none items-start justify-between gap-3">
                          <div>
                            <p className="font-medium text-foreground">
                              {ch.label ?? "Ch " + ch.chapterNum}: {ch.title}
                            </p>
                            {ch.anchorStory && (
                              <p className="mt-0.5 text-xs text-muted-foreground">
                                Anchor story: {ch.anchorStory}
                              </p>
                            )}
                            <p className="mt-1 text-xs text-primary">
                              What&apos;s inside:{" "}
                              {ch.pieces ? ch.pieces.length + " readings" : ch.totalCount + " videos planned"} ·{" "}
                              <span className="underline">see the plan</span>
                            </p>
                          </div>
                          <span
                            className={
                              summaryReady
                                ? "shrink-0 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-300"
                                : "shrink-0 rounded-full bg-muted px-2.5 py-0.5 text-xs text-muted-foreground"
                            }
                          >
                            {summaryReady ? `Ready${summaryLen ? ` (${summaryLen})` : ""}` : "Planned"}
                          </span>
                        </summary>

                        <div className="mt-3 space-y-3 border-t border-border/70 pt-3">
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                              Start Here: {ch.summaryLabel ?? "Chapter Summary"}
                            </p>
                            <p className="mt-1 text-xs text-muted-foreground">
                              {summaryReady
                                ? `Ready${summaryLen ? ` · ${summaryLen}` : ""}`
                                : "Coming soon"}{" "}
                              — {ch.overviewOnly ? "a quick overview." : "a quick overview of the whole chapter."}
                            </p>
                          </div>
                          {ch.pieces && (
                            <div>
                              <p className="text-xs font-semibold uppercase tracking-wide text-primary">Readings in this Unit</p>
                              <ul className="mt-1.5 space-y-1">
                                {ch.pieces.map((p) => (
                                  <li key={p.id} className="flex items-start justify-between gap-2 text-xs">
                                    <span className="text-foreground">{p.label} {p.title}</span>
                                    <span className="shrink-0 text-muted-foreground">
                                      {p.status === "ready" ? "Ready" : "Coming soon"}
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                          {!ch.overviewOnly && (
                          <>
                          {ch.topics.length > 0 && (
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                              Learn Topic by Topic
                            </p>
                            <p className="mt-1 text-xs text-muted-foreground">
                              {topicReady} of {ch.topics.length} topic videos ready
                            </p>
                            <ul className="mt-1.5 space-y-1">
                              {ch.topics.map((t) => (
                                <li key={t.key} className="flex items-start justify-between gap-2 text-xs">
                                  <span className="text-foreground">
                                    {t.key} {t.title}
                                  </span>
                                  <span className="shrink-0 text-muted-foreground">
                                    {t.status === "ready" ? "Ready" : "Coming soon"}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          )}
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                              Practice: Questions
                            </p>
                            <p className="mt-1 text-xs text-muted-foreground">
                              {ch.questions.status === "ready" ? "Ready" : "Coming soon"} — every exercise
                              question solved step by step.
                            </p>
                            {ch.questionParts && (
                              <ul className="mt-1.5 space-y-1">
                                {ch.questionParts.map((p) => (
                                  <li key={p.key} className="flex items-start justify-between gap-2 text-xs">
                                    <span className="text-foreground">{p.label}</span>
                                    <span className="shrink-0 text-muted-foreground">
                                      {p.status === "ready" ? "Ready" : "Coming soon"}
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                          </>
                          )}
                        </div>
                      </details>
                    );
                  })}
                </div>
              </div>
            ))}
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
                We tailor access and implementation to your school&apos;s timetable and classes. Book a free live intro session or write to us directly at{" "}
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

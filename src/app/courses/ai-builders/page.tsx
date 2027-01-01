import { BreadcrumbJsonLd } from "@/components/layout/BreadcrumbJsonLd";
import { InstructorsSection } from "@/components/sections/InstructorsSection";
import { PersonJsonLd } from "@/components/seo/PersonJsonLd";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import {
  AI_BUILDERS_COURSE_PATH,
  buildAiBuildersSessionId,
  getAiBuildersCourse,
} from "@/lib/ai-builders";
import { SITE_ORIGIN } from "@/lib/seo";
import { ArrowRight, CheckCircle2, Hammer, Lock, Sparkles, Target } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "AI Builders: Create Real Projects with AI (Level 2 for Classes 6–12)",
  description:
    "Level-2 follow-on course after AI Explorers for Classes 6–12 students. Train real models, master 4-step prompt chains, vibe code 5 interactive apps in AI Kid Coding Studio, and present a Demo Day portfolio. Pricing announced soon.",
  alternates: {
    canonical: `${SITE_ORIGIN}${AI_BUILDERS_COURSE_PATH}`,
  },
};

export default function AiBuildersCoursePage() {
  const course = getAiBuildersCourse();
  const totalSessions = course.phases.reduce((sum, p) => sum + p.days.length, 0);

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Programs", href: "/programs" },
    { label: "Courses", href: "/courses" },
    { label: "AI Builders (Level 2)" },
  ];

  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbs} currentPath={AI_BUILDERS_COURSE_PATH} />
      <PersonJsonLd />

      <section className="relative overflow-hidden border-b border-border/80">
        <div className="absolute inset-0">
          <OptimizedImage
            src="/images/audience-students-illustration-v2.jpg"
            alt="School students building AI projects in AI Builders Level 2 at Verlin Labs"
            fill
            aboveFold
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/75" />
          <div className="absolute inset-0 bg-gradient-to-t from-background/30 to-transparent" />
        </div>
        <div className="pattern-grid absolute inset-0 opacity-30" aria-hidden="true" />

        <div className="container-verlin relative flex flex-col gap-6 py-12 md:py-16 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-teal uppercase tracking-wider">
              {course.levelLabel}
            </p>
            <h1 className="mt-2 text-3xl md:text-4xl font-semibold text-foreground">
              {course.title}
            </h1>
            <p className="mt-3 text-base text-text-secondary leading-relaxed">
              {course.description}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-teal/10 px-3 py-1 font-medium text-teal">
                <Sparkles className="h-3.5 w-3.5" />
                Next step after AI Explorers
              </span>
              <span className="rounded-full border border-border bg-background/80 px-3 py-1 font-medium text-foreground">
                {course.duration}
              </span>
              <span className="rounded-full border border-amber-500/40 bg-amber-500/10 px-3 py-1 font-medium text-foreground">
                {course.pricingNote}
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Link href="/free-session?audience=students">
              <Button size="md">Book Free Session</Button>
            </Link>
            <Link href="/courses/students">
              <Button size="md" variant="secondary">
                Start with AI Explorers (Level 1)
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-border/80 bg-muted/20 py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-4 md:px-8 grid gap-6 md:grid-cols-2">
          <Card>
            <p className="text-xs font-semibold uppercase tracking-wider text-teal">
              Next step after AI Explorers
            </p>
            <h2 className="mt-2 text-xl font-semibold text-foreground">
              From safe AI user to confident AI builder
            </h2>
            <p className="mt-3 text-sm text-text-secondary leading-relaxed">
              <strong>Prerequisite:</strong> {course.prerequisite}.
            </p>
            <p className="mt-3 text-sm text-text-secondary leading-relaxed">
              In <strong>AI Explorers (Level 1)</strong>, students build clear mental models and
              safe AI habits. In <strong>AI Builders (Level 2)</strong>, they put those foundations
              to work—training a real browser classifier, designing multi-step study chains, and
              vibe coding 5 working web apps in{" "}
              <Link href="/kid-studio" className="text-teal font-medium hover:underline">
                AI Kid Coding Studio
              </Link>{" "}
              with zero complex setup.
            </p>
            <p className="mt-3 text-sm text-text-secondary leading-relaxed">{course.format}</p>
          </Card>

          <Card>
            <p className="text-xs font-semibold uppercase tracking-wider text-teal">
              What students will be able to do
            </p>
            <h2 className="mt-2 text-xl font-semibold text-foreground">
              Clear outcomes across all {totalSessions} sessions
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-text-secondary">
              {course.outcomes.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-teal mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </section>

      <section id="curriculum" className="py-12 md:py-16 scroll-mt-20">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-2xl md:text-3xl font-semibold text-foreground">
                {totalSessions}-Session Project Curriculum
              </h2>
              <p className="mt-2 text-text-secondary max-w-2xl">
                Every session follows one relatable everyday anchor example, builds a working
                artifact, and finishes with a practical homework challenge.
              </p>
            </div>
            <p className="text-sm font-medium text-teal shrink-0">{course.duration}</p>
          </div>

          <div className="space-y-12">
            {course.phases.map((phase) => (
              <div key={phase.title}>
                <h3 className="text-xl font-semibold text-foreground mb-5">{phase.title}</h3>
                <div className="grid gap-5 md:grid-cols-2">
                  {phase.days.map((session) => {
                    const sessionId = buildAiBuildersSessionId(session.day);
                    return (
                      <Card key={sessionId} className="flex flex-col justify-between gap-4">
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center rounded-full bg-teal/10 px-2.5 py-0.5 text-xs font-semibold text-teal">
                              Session {session.day}
                            </span>
                            <Link
                              href={`/sessions/${sessionId}`}
                              className="inline-flex items-center gap-1 text-xs font-medium text-teal hover:underline"
                            >
                              <Lock className="h-3 w-3" />
                              Open lesson
                            </Link>
                          </div>
                          <h4 className="mt-2.5 text-lg font-semibold text-foreground">
                            {session.title}
                          </h4>
                          <p className="mt-1.5 text-sm text-text-secondary leading-relaxed">
                            {session.description}
                          </p>

                          <div className="mt-4 space-y-2.5 text-xs text-text-secondary">
                            <p className="flex items-start gap-2">
                              <Target className="h-3.5 w-3.5 shrink-0 text-teal mt-0.5" />
                              <span>
                                <strong className="text-foreground">Outcome:</strong>{" "}
                                {session.outcome}
                              </span>
                            </p>
                            <p className="flex items-start gap-2">
                              <Hammer className="h-3.5 w-3.5 shrink-0 text-teal mt-0.5" />
                              <span>
                                <strong className="text-foreground">Hands-on build:</strong>{" "}
                                {session.handsOnBuild}
                              </span>
                            </p>
                            <p>
                              <strong className="text-foreground">Anchor example:</strong>{" "}
                              {session.anchor}
                            </p>
                          </div>
                        </div>

                        <div className="pt-3 border-t border-border/60 flex items-center justify-between text-xs">
                          <span className="text-text-secondary">
                            Members-only session video &amp; notes
                          </span>
                          <Link
                            href={`/sessions/${sessionId}`}
                            className="inline-flex items-center gap-1 font-medium text-teal hover:underline"
                          >
                            View Session {session.day}
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </Card>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="enroll" className="py-14 md:py-20 bg-muted/30 scroll-mt-20">
        <div className="mx-auto max-w-lg px-4 md:px-8 text-center">
          <Card className="border-teal ring-2 ring-teal/10">
            <p className="text-sm font-medium text-teal uppercase tracking-wider">
              Level 2 · School Students (Classes 6–12)
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-foreground">{course.pricingNote}</h2>
            <p className="mt-2 text-sm text-text-secondary">
              {course.duration} · Next step after{" "}
              <Link href="/courses/students" className="text-teal font-medium hover:underline">
                AI Explorers for School Students
              </Link>
              . Book a free demo session or message us to join the early interest list.
            </p>
            <div className="mt-7 flex flex-col gap-3">
              <Link href="/free-session?audience=students">
                <Button size="lg" className="w-full">
                  Book Free Session
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="secondary" className="w-full">
                  Register Interest for AI Builders
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </section>

      <InstructorsSection compact />
    </>
  );
}

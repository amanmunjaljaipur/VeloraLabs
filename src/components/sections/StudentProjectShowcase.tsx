import { Card } from "@/components/ui/Card";
import { ImageIcon, MessageSquareText, TestTube2, Wand2 } from "lucide-react";
import Link from "next/link";

/**
 * Student coding / vibe-coding project showcase module (built 23 Dec 2026, kept hidden).
 * Rendered only by /student-projects, which returns 404 while
 * STUDENT_PROJECT_SHOWCASE_ENABLED is false (see src/lib/student-project-showcase.ts).
 *
 * Contains no student projects, names or photos. The slots below are clearly labelled
 * placeholders. Project ideas come from free-course Lesson 7 (Vibe Coding for Kids).
 * Never add real student work without the parent's permission.
 */

const steps = [
  {
    icon: MessageSquareText,
    title: "Describe",
    text: "The student writes what they want in plain English: what it should do, who will use it, and which buttons it needs.",
  },
  {
    icon: TestTube2,
    title: "Test",
    text: "They try the small project the AI tool makes and check whether it does what they described.",
  },
  {
    icon: Wand2,
    title: "Tweak",
    text: "They change their description in plain English and try again, until the project feels right.",
  },
];

const projectIdeas = [
  { title: "Flashcard quiz", text: "One question at a time, click to see the answer. Useful for revising any subject." },
  { title: "Homework timer", text: "25 minutes of focus, then a 5-minute break." },
  { title: "Word-of-the-day page", text: "A simple page for English vocabulary practice." },
  { title: "Weekly mood tracker", text: "A smiley for each day of the week." },
];

const slots = [1, 2, 3];

export function StudentProjectShowcase() {
  return (
    <div className="space-y-12" data-vl41="student-project-showcase">
      <div>
        <p className="text-sm font-medium uppercase tracking-wider text-teal">How students build</p>
        <h2 className="mt-2 text-2xl font-semibold text-foreground">Vibe coding: building by describing</h2>
        <p className="mt-3 leading-relaxed text-text-secondary">
          In vibe coding, students describe what they want in plain English and an AI tool writes the code
          for a small app or web page. There are no commands to memorise and no code to type. Students
          stay the creator in charge by following the Describe, Test, Tweak loop from{" "}
          <Link href="/free-course/vibe-coding-for-kids" className="text-teal hover:underline">
            Lesson 7 of the free AI Basics course
          </Link>
          .
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <Card key={title} className="p-5">
              <div className="flex items-center gap-2">
                <Icon className="h-5 w-5 text-accent-teal" aria-hidden />
                <h3 className="font-semibold text-foreground">
                  {i + 1}. {title}
                </h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">{text}</p>
            </Card>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-semibold text-foreground">Student projects</h2>
        <p className="mt-2 text-sm text-text-secondary">
          Project slots are placeholders for now. Real student work will be added only with the parent&apos;s permission.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {slots.map((n) => (
            <div
              key={n}
              className="flex min-h-56 flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-muted/20 p-6 text-center"
            >
              <ImageIcon className="h-8 w-8 text-text-secondary" aria-hidden />
              <p className="mt-3 text-sm font-semibold text-foreground">Placeholder: student project {n}</p>
              <p className="mt-1 text-xs text-text-secondary">Coming later. No student work is shown here yet.</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-semibold text-foreground">Kinds of projects students can try</h2>
        <p className="mt-2 text-sm text-text-secondary">
          Small, useful ideas from the free course, each described in plain English:
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {projectIdeas.map((p) => (
            <Card key={p.title} className="p-5">
              <h3 className="font-semibold text-foreground">{p.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-text-secondary">{p.text}</p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

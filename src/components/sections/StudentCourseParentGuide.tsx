import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";

/**
 * Parent-facing summary shown on the public /courses/students page only.
 * Every statement here already appears elsewhere on the site (day-wise curriculum,
 * /for-parents, /schools, /faq). Do not add testimonials, counts or new promises.
 */

const takeaways = [
  "Explain what AI is, and what it is not, in their own words",
  "Describe how apps, the internet and cloud storage work, with privacy basics",
  "Use AI assistants such as ChatGPT with clear do's and don'ts",
  "Write clearer prompts for explanations, revision and school projects",
  "Use AI tools for study and creativity, following a tool safety checklist",
  "Finish a mini project on a problem they care about and present it at the showcase",
];

const safety = [
  {
    title: "Privacy basics",
    detail:
      "Day 2 covers privacy basics every student should know, and safe use includes what not to share with AI assistants.",
  },
  {
    title: "Honest homework help",
    detail:
      "Day 3 is about using AI assistants responsibly for homework help, curiosity and creativity, with clear do's and don'ts.",
  },
  {
    title: "Checking AI answers",
    detail:
      "Students learn when to trust, and when not to trust, an AI answer. Tool use in sessions is supervised.",
  },
  {
    title: "A safety checklist for home",
    detail:
      "Parents can go through our free printable AI safety checklist with their child.",
  },
];

export const STUDENT_COURSE_PARENT_FAQS = [
  {
    question: "Can we try a class before enrolling?",
    answer:
      "Yes. Students and parents can book a free 2-hour live online session on a weekday morning, 7-10 AM IST, before deciding on the 8-day course. Parents are welcome to join and ask questions.",
  },
  {
    question: "Does my child need coding or AI experience?",
    answer:
      "No. The course starts from zero, uses everyday analogies and plain language, and introduces technical words only after the idea is clear.",
  },
  {
    question: "How much does the course cost?",
    answer:
      "The 8-day live online AI Explorers course for Classes 6-12 costs ₹2,999, as a one-time fee. The free 2-hour session and the free AI Basics course cost nothing.",
  },
  {
    question: "What does my child finish with?",
    answer:
      "The course ends with a mini project showcase, a certificate ceremony and a personalized learning roadmap.",
  },
  {
    question: "What if we need to cancel?",
    answer:
      "Our Refund and Cancellation Policy explains how cancellations and refunds work, including a cooling-off period before the program starts.",
  },
];

export function StudentCourseParentGuide() {
  return (
    <>
      <section id="takeaways" className="border-t border-border/80 py-14 md:py-20 scroll-mt-20">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <p className="text-sm font-medium text-teal uppercase tracking-wider">For parents</p>
              <h2 className="mt-2 text-2xl font-semibold text-foreground">
                What your child will be able to do
              </h2>
              <p className="mt-2 text-text-secondary">
                By the end of the 8 days, a student in Classes 6-12 should be able to:
              </p>
              <ul className="mt-6 space-y-3">
                {takeaways.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-text-secondary">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-teal" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-sm font-medium text-teal uppercase tracking-wider">Safety first</p>
              <h2 className="mt-2 text-2xl font-semibold text-foreground">
                How we teach safe and honest AI use
              </h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {safety.map((item) => (
                  <Card key={item.title} className="p-5">
                    <h3 className="font-semibold text-foreground">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-text-secondary">{item.detail}</p>
                  </Card>
                ))}
              </div>
              <p className="mt-4 text-sm text-text-secondary">
                <Link href="/resources/ai-safety-checklist-for-parents" className="text-teal hover:underline">
                  AI safety checklist for parents
                </Link>
                {" · "}
                <Link href="/for-parents" className="text-teal hover:underline">
                  Parent&apos;s guide to AI
                </Link>
                {" · "}
                <Link href="/schools" className="text-teal hover:underline">
                  How we map to CBSE CT &amp; AI
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="parent-questions" className="border-t border-border/80 bg-muted/20 py-14 md:py-20 scroll-mt-20">
        <div className="mx-auto max-w-4xl px-4 md:px-8">
          <h2 className="text-2xl font-semibold text-foreground">Questions parents ask before enrolling</h2>
          <div className="mt-6 space-y-3">
            {STUDENT_COURSE_PARENT_FAQS.map((faq) => (
              <details key={faq.question} className="group rounded-xl border border-border bg-card px-5 py-4">
                <summary className="cursor-pointer list-none font-medium text-foreground">
                  {faq.question}
                </summary>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {faq.answer}{" "}
                  {faq.question === "What if we need to cancel?" && (
                    <Link href="/refund-policy" className="text-teal hover:underline">
                      Read the Refund &amp; Cancellation Policy
                    </Link>
                  )}
                </p>
              </details>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/free-session?audience=students">
              <Button size="lg">Book the free 2-hour session</Button>
            </Link>
            <Link href="/free-course">
              <Button size="lg" variant="secondary">Try the free AI Basics course</Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

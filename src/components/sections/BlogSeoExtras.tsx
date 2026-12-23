import { Button } from "@/components/ui/Button";
import { buildFaqPageJsonLd, type FaqSchemaItem } from "@/lib/faq-schema";
import { SITE_ORIGIN } from "@/lib/seo";
import { ArrowRight, Users } from "lucide-react";
import Link from "next/link";

/**
 * VL-40 (reach backlog T29, T31): per-post conversion blocks, FAQ + FAQPage JSON-LD and
 * internal links, added in code so the blog posts themselves (admin-managed) stay unchanged.
 */

const PROJECTS_SLUG = "ai-projects-for-students";
const SAFE_SLUG = "is-chatgpt-safe-for-students";
const PROJECTS_PATH = `/blog/${PROJECTS_SLUG}`;
const CHECKLIST_PATH = "/resources/ai-safety-checklist-for-parents";

/** T29: heading that starts right after the six projects in the post body. */
export const PROJECTS_SPLIT_HEADING = "## How to present an AI project at school";

const PROJECTS_FAQ: FaqSchemaItem[] = [
  {
    question: "What are easy AI projects for students?",
    answer:
      "Easy AI projects for Classes 6–12 students include a pattern-sorting game with picture cards (no computer needed), training a mini image model with a free browser tool, a \"confident but wrong\" hunt that checks chatbot answers against the textbook, a prompt clarity experiment, spotting AI-made content, and designing a simple AI study helper with clear limits. Each project needs one clear question, a small experiment and an honest write-up.",
  },
  {
    question: "Can students do AI projects without coding?",
    answer:
      "Yes. Most of the projects in this guide need no coding at all. Students can sort cards, use free browser tools, compare chatbot answers or judge AI-made content. Only older students who already code might choose to build a project in Python, and even they can do it as a written design instead.",
  },
  {
    question: "What age should students be to start AI projects?",
    answer:
      "Students can start from Class 6. Younger students can do the offline pattern-sorting game or work with a parent at the keyboard. Many AI chatbots require users to be at least 13, and parent permission for under-18s, so always check the tool's age rules first.",
  },
  {
    question: "How should a student present an AI project at school?",
    answer:
      "A strong write-up has five parts: the question, the prediction, the method, the results (including failures), and what the student would change next time. Teachers and judges look for that thinking, not for flashy screenshots.",
  },
];

/** T29: student posts that should link to the AI projects guide (skipped when the post already links to it). */
const LINK_TO_PROJECTS_FROM = new Set([
  "chatgpt-for-students",
  "mentalmodelforai",
  "how-llms-work",
  "ai-ethics-for-students",
  "hallucination-detection-guide",
  "prompt-engineering-basics",
  "how-chatgpt-works",
  "how-youtube-recommendations-work",
  "ai-careers-for-students",
  "checkaianswers",
  "using-ai-for-learning-a-guide-for-school-students",
  "how-to-teach-ai-class-8",
]);

function ParentBox({
  label,
  text,
  button,
  marker,
  extra,
}: {
  label: string;
  text: string;
  button: string;
  marker: string;
  extra?: import("react").ReactNode;
}) {
  return (
    <aside
      aria-label={label}
      data-vl40={marker}
      className="mt-6 rounded-xl border border-accent-teal/30 bg-accent-teal/5 p-5 sm:p-6"
    >
      <div className="flex items-center gap-2 text-accent-teal">
        <Users className="h-5 w-5" aria-hidden />
        <p className="text-sm font-semibold uppercase tracking-wider">{label}</p>
      </div>
      <p className="mt-2 leading-relaxed text-foreground">{text}</p>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <Link href="/free-session" data-vl40={`${marker}-cta`} className="w-full sm:w-auto">
          <Button size="lg" variant="cta" className="w-full whitespace-normal sm:w-auto">
            {button}
          </Button>
        </Link>
        {extra}
      </div>
    </aside>
  );
}

/** Blocks shown near the top of a blog post, right after the summary. */
export function BlogTopExtras({ slug }: { slug: string }) {
  if (slug === PROJECTS_SLUG) {
    return (
      <ParentBox
        marker="t29-parent-box"
        label="For parents"
        text="These six beginner AI projects help Classes 6–12 students understand how AI works, and most need no coding. In our free live demo, you and your child can see how a Verlin Labs trainer guides students through projects like these, safely and step by step."
        button="Book a free live demo for you and your child"
      />
    );
  }
  if (slug === SAFE_SLUG) {
    return (
      <ParentBox
        marker="t31-safe-demo"
        label="For parents"
        text="Want to see how your child can learn to use AI safely, with a real trainer? Join a short free live demo together."
        button="Book a free live demo for you and your child"
        extra={
          <Link href={CHECKLIST_PATH} className="text-sm font-medium text-teal hover:underline">
            Print the AI safety checklist for parents
          </Link>
        }
      />
    );
  }
  return null;
}

/** T29: shown right after the six projects in the AI projects guide. */
export function ProjectsLessonLink() {
  return (
    <div
      data-vl40="t29-lesson7"
      className="my-10 flex flex-col items-start gap-4 rounded-2xl border border-cta-amber/30 bg-cta-amber-light px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6"
    >
      <p className="text-base font-medium leading-relaxed text-foreground">
        Ready to build something? In our free course, Lesson 7 shows students how to turn an idea into a tiny
        working app by describing it in plain English.
      </p>
      <Link href="/free-course/vibe-coding-for-kids" className="w-full shrink-0 sm:w-auto">
        <Button variant="cta" size="md" className="w-full whitespace-normal sm:w-auto">
          Try Lesson 7: Build Your First Mini Project with Vibe Coding
          <ArrowRight className="h-4 w-4 shrink-0" />
        </Button>
      </Link>
    </div>
  );
}

function FaqBlock({ items, path, marker, heading }: { items: FaqSchemaItem[]; path: string; marker: string; heading: string }) {
  return (
    <div data-vl40={marker} className="mt-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqPageJsonLd(items, path, SITE_ORIGIN)) }}
      />
      <h2 className="text-2xl font-semibold text-foreground">{heading}</h2>
      <div className="mt-5 space-y-4">
        {items.map((item) => (
          <div key={item.question} className="rounded-xl border border-border bg-muted/20 px-5 py-4">
            <h3 className="font-medium text-foreground">{item.question}</h3>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">{item.answer}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Blocks shown after the body of a blog post. */
export function BlogBottomExtras({ slug, bodyText = "" }: { slug: string; bodyText?: string }) {
  if (slug === PROJECTS_SLUG) {
    return <FaqBlock items={PROJECTS_FAQ} path={PROJECTS_PATH} marker="t29-faq" heading="Questions about AI projects for students" />;
  }
  if (slug === SAFE_SLUG && !bodyText.includes(CHECKLIST_PATH)) {
    return (
      <div data-vl40="t31-safe-checklist-link" className="mt-12 rounded-xl border border-border p-5">
        <p className="text-sm font-semibold text-foreground">Free printable for parents</p>
        <p className="mt-2 text-sm leading-relaxed text-text-secondary">
          Go through our{" "}
          <Link href={CHECKLIST_PATH} className="font-medium text-teal hover:underline">
            AI safety checklist for parents
          </Link>{" "}
          with your child. It turns the house rules above into a short list you can print and keep near the computer.
        </p>
      </div>
    );
  }
  if (slug !== PROJECTS_SLUG && LINK_TO_PROJECTS_FROM.has(slug) && !bodyText.includes(PROJECTS_PATH)) {
    return (
      <div data-vl40="t29-inbound-link" className="mt-12 rounded-xl border border-border p-5">
        <p className="text-sm font-semibold text-foreground">Try it yourself</p>
        <p className="mt-2 text-sm leading-relaxed text-text-secondary">
          Looking for hands-on practice? See our{" "}
          <Link href={PROJECTS_PATH} className="font-medium text-teal hover:underline">
            6 beginner AI projects for school students
          </Link>
          , most of them with no coding, each with a safety tip for parents.
        </p>
      </div>
    );
  }
  return null;
}

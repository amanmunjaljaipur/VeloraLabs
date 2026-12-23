import { BreadcrumbJsonLd } from "@/components/layout/BreadcrumbJsonLd";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/Button";
import { createMetadata } from "@/lib/seo";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";

const PATH = "/for-parents/how-to-choose-an-ai-class";

export const metadata = createMetadata({
  title: "How to Choose an AI Class for Your Child: A Parent's Checklist",
  absoluteTitle: true,
  description:
    "A neutral checklist for parents of Classes 6–12 students choosing an AI class: live or recorded, age fit, safety and supervision, projects, fees and trying a free session first.",
  path: PATH,
  keywords: ["how to choose an AI class for kids", "AI classes for students parents", "AI course for Class 6 to 12"],
});

const checks = [
  {
    title: "Is it made for your child's age?",
    text: "Look for classes designed for your child's class group, such as Classes 6–12. Examples, pace and projects should suit school students, not adults or college learners.",
  },
  {
    title: "Live or recorded?",
    text: "Live classes let your child ask questions and get feedback straight away. Recorded lessons are flexible but offer less help when something is unclear. Ask which one you are getting.",
  },
  {
    title: "How big is the class?",
    text: "If the provider states a class or batch size, check it. Smaller groups usually mean more attention for each student. If it is not stated, ask.",
  },
  {
    title: "Is it safe and supervised?",
    text: "Check that sessions are supervised, that parents can join or observe, and that the class teaches what not to share with AI tools and how to check AI answers.",
  },
  {
    title: "Does your child build something?",
    text: "Good classes have hands-on work, such as prompts, small projects or building a mini app by describing it in plain English. Ask what your child will make and present by the end.",
  },
  {
    title: "Will you know how your child is doing?",
    text: "Ask how the provider keeps parents informed, for example through updates on what was learned and what to practise at home.",
  },
  {
    title: "Are the fees and refund rules clear?",
    text: "Look for a clear total fee, what is included, and a written refund or cancellation policy before you pay.",
  },
  {
    title: "Can you try before you decide?",
    text: "A free lesson or free live session lets you and your child see the teaching style first. Sit in with your child if parents are welcome.",
  },
];

const questions = [
  "Who teaches the class, and is the session supervised?",
  "Can a parent join or watch a session?",
  "What will my child build or present by the end?",
  "How do you keep parents updated on progress?",
  "What is the total fee, and what is the refund policy?",
];

export default function HowToChooseAiClassPage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "For Parents", href: "/for-parents" },
    { label: "How to choose an AI class" },
  ];
  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbs} currentPath={PATH} />
      <PageHeader
        breadcrumbs={breadcrumbs}
        eyebrow="For parents"
        title="How to choose an AI class for your child"
        subtitle="A simple checklist for parents of students in Classes 6–12, to compare any AI class fairly."
        compact
      />
      <section className="pb-16 md:pb-24">
        <div className="mx-auto max-w-4xl space-y-12 px-4 md:px-8">
          <p className="leading-relaxed text-text-secondary">
            There are many AI classes for children now, and it can be hard to tell them apart. Use this
            checklist to compare options on what matters most: whether the class suits your child&apos;s age,
            keeps them safe, and helps them learn by doing.
          </p>

          <div>
            <h2 className="text-2xl font-semibold text-foreground">The parent checklist</h2>
            <ol className="mt-6 space-y-4">
              {checks.map((c, i) => (
                <li key={c.title} className="rounded-xl border border-border bg-muted/20 p-5">
                  <h3 className="font-semibold text-foreground">
                    {i + 1}. {c.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary md:text-base">{c.text}</p>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-foreground">Questions worth asking any provider</h2>
            <ul className="mt-4 space-y-2">
              {questions.map((q) => (
                <li key={q} className="flex items-start gap-2.5 text-sm text-text-secondary md:text-base">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-accent-teal" aria-hidden />
                  <span>{q}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="text-sm text-text-secondary">
            More for parents:{" "}
            <Link href="/for-parents" className="text-teal hover:underline">
              AI for your child: a parent&apos;s guide
            </Link>
            {" · "}
            <Link href="/safeguarding" className="text-teal hover:underline">
              Safeguarding and children&apos;s data
            </Link>
            {" · "}
            <Link href="/resources/ai-safety-checklist-for-parents" className="text-teal hover:underline">
              AI safety checklist for parents
            </Link>
          </p>

          <div className="rounded-2xl border border-accent-teal/20 bg-accent-teal/5 p-6 md:p-8">
            <h2 className="text-xl font-semibold text-foreground">Try Verlin Labs before you decide</h2>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary md:text-base">
              Our classes are live and online for students in Classes 6–12, and parents are welcome to join.
              Book a free live session, or start the free AI Basics course at home with your child.
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Link href="/free-session?audience=students">
                <Button size="lg" variant="cta">Book a free live demo session</Button>
              </Link>
              <Link href="/free-course">
                <Button size="lg" variant="secondary">Try the free AI Basics course</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

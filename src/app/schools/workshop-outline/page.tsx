import { BreadcrumbJsonLd } from "@/components/layout/BreadcrumbJsonLd";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/Button";
import { PrintButton } from "@/components/ui/PrintButton";
import { CONTACT_EMAIL } from "@/lib/brand-email";
import { createMetadata } from "@/lib/seo";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";

/**
 * T12: printable one-page workshop outline for principals and school leaders.
 * Formats only: no workshop price, dates or school names are published.
 */
export const metadata = createMetadata({
  title: "AI Workshop Outline for Schools: One Page for Principals",
  absoluteTitle: true,
  description:
    "A free printable one-page outline of Verlin Labs AI workshops for Classes 6–12: what students learn, how a workshop runs and how to enquire. For schools in Pune, Ahmedabad and Jaipur.",
  path: "/schools/workshop-outline",
  keywords: ["AI workshop for schools", "AI workshop outline", "school AI workshop Pune", "principal AI workshop"],
});

const MODULES = [
  "What AI really is - and what it is not",
  "How apps and the internet work, with privacy basics",
  "Using ChatGPT-style assistants responsibly for homework help and curiosity",
  "Mental models for learning any new technology",
  "Beginner prompting for explanations and revision",
  "A mini project and showcase",
];

const FORMATS = [
  {
    title: "In-school workshop",
    text: "Our trainer works with students at your school. The length, number of sessions and classes are agreed with your school to fit your timetable.",
  },
  {
    title: "Live online sessions",
    text: "Students join live online classes, which works well for schools that prefer sessions outside school hours or across campuses.",
  },
  {
    title: "Free taster first",
    text: "Before planning anything, students and parents can try the free AI Basics course, and your team can join a free 2-hour live intro session to see how we teach.",
  },
];

const STEPS = [
  "Share your classes, the number of students and what you would like students to learn.",
  "We reply with format options that fit your school, usually within 24–48 hours on weekdays (India time).",
  "Together we agree the modules, schedule and how the mini project showcase will run.",
];

export default function WorkshopOutlinePage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "For Schools", href: "/schools" },
    { label: "Workshop outline" },
  ];
  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbs} currentPath="/schools/workshop-outline" />
      <PageHeader
        breadcrumbs={breadcrumbs}
        eyebrow="For principals and school leaders · Free printable"
        title="AI workshop outline for schools"
        subtitle="A one-page overview of Verlin Labs AI workshops for students in Classes 6–12. In-school workshops start in February 2027."
        compact
        align="center"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center print:hidden">
          <PrintButton label="Print this page / Save as PDF" prominent />
          <Link href="/contact?topic=schools">
            <Button variant="secondary" size="lg">
              Enquire for your school
            </Button>
          </Link>
        </div>
      </PageHeader>

      <section className="pb-16 md:pb-24 print:pb-4">
        <div className="mx-auto max-w-4xl space-y-10 px-4 md:px-8">
          <div>
            <h2 className="text-xl font-semibold text-foreground">Who it is for</h2>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary md:text-base">
              Students in Classes 6–12, their teachers and school leaders. Examples, pace and activities are
              kept age-appropriate, and no technical background or coding experience is needed. We are taking
              enquiries from schools in Pune, Ahmedabad, Jaipur and across India.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-foreground">What students learn</h2>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {MODULES.map((m) => (
                <li key={m} className="flex items-start gap-2 text-sm text-text-secondary">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-teal" aria-hidden />
                  {m}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm leading-relaxed text-text-secondary">
              Every module puts safe, honest and supervised use of AI first: what not to share, and when to
              trust - and not trust - AI answers.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-foreground">Workshop formats</h2>
            <div className="mt-3 grid gap-4 md:grid-cols-3">
              {FORMATS.map((f) => (
                <div key={f.title} className="rounded-xl border border-border bg-muted/20 p-4">
                  <h3 className="font-semibold text-foreground">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">{f.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-foreground">How it works</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-text-secondary">
              {STEPS.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-foreground">For CBSE schools</h2>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              Our modules map to the goals of CBSE&apos;s Computational Thinking and AI (CT&amp;AI) curriculum
              for Classes 6–8. A workshop supports that course but does not replace it. See the{" "}
              <Link href="/schools/cbse-ct-ai-mapping" className="text-teal hover:underline">
                one-page CBSE CT&amp;AI mapping for teachers
              </Link>
              .
            </p>
          </div>

          <div className="rounded-2xl border border-accent-teal/20 bg-accent-teal/5 p-6">
            <h2 className="text-lg font-semibold text-foreground">Enquire for your school</h2>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              Use the{" "}
              <Link href="/contact?topic=schools" className="text-teal hover:underline">
                school enquiry form
              </Link>{" "}
              or email{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-teal hover:underline">
                {CONTACT_EMAIL}
              </a>
              . More details are on the{" "}
              <Link href="/schools" className="text-teal hover:underline">
                AI workshops for schools
              </Link>{" "}
              page.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

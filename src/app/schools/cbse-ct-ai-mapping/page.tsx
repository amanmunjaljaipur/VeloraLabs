import { BreadcrumbJsonLd } from "@/components/layout/BreadcrumbJsonLd";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/Button";
import { PrintButton } from "@/components/ui/PrintButton";
import { CONTACT_EMAIL } from "@/lib/brand-email";
import { createMetadata } from "@/lib/seo";
import Link from "next/link";

/**
 * T11: printable one-page mapping for teachers. The CBSE facts and the module mapping are the
 * same ones already published on /schools (checked against cbseacademic.nic.in). No CBSE
 * approval or endorsement is claimed.
 */
export const metadata = createMetadata({
  title: "CBSE CT&AI Classes 6–8: One-Page Mapping for Teachers",
  absoluteTitle: true,
  description:
    "Free printable one-page mapping of Verlin Labs AI workshop modules to the CBSE Computational Thinking and AI (CT&AI) curricular goals for Classes 6–8.",
  path: "/schools/cbse-ct-ai-mapping",
  keywords: ["CBSE CT AI curriculum", "CBSE AI Classes 6-8", "computational thinking AI teachers", "AI workshop schools"],
});

const CBSE_CIRCULAR_URL = "https://cbseacademic.nic.in/web_material/Circulars/2026/15_Circular_2026.pdf";
const CBSE_CTAI_CURRICULUM_URL =
  "https://cbseacademic.nic.in/web_material/CurriculumMain27/CTAI_Pri_2026-27.pdf";

const ROWS = [
  {
    module: "What AI really is - and what it is not",
    cbse: "CG-3: foundational knowledge of AI, its types and domains (Class 6 starts with \"Introduction to AI & everyday examples\" and AI vs automation)",
    classroom: "Students sort everyday examples, such as YouTube recommendations or a calculator, into \"learns from examples\" and \"follows fixed rules\".",
  },
  {
    module: "Mental models and step-by-step prompting",
    cbse: "CG-1: computational thinking - breaking a problem into parts, spotting patterns and writing clear ordered steps",
    classroom: "Students break a task into small steps, then write a clear prompt and compare it with a vague one.",
  },
  {
    module: "Using AI assistants responsibly for homework help and revision",
    cbse: "C-5: knowledge of AI tools through projects and activities, and CG-5: using computers and apps for learning",
    classroom: "Students use AI to quiz themselves or get a hint, then answer in their own words.",
  },
  {
    module: "When to trust - and not trust - AI answers; privacy basics",
    cbse: "CG-4: AI ethics such as bias and fairness, plus online safety, privacy and digital footprints (Class 6-7 ethics topics)",
    classroom: "Students check AI answers against the textbook and list what personal details should never be shared.",
  },
  {
    module: "Mini project and showcase",
    cbse: "Interdisciplinary projects and project presentations, which CBSE lists for assessment from Class 6",
    classroom: "Students plan a small project, record what worked and what did not, and present it to the class.",
  },
];

export default function CbseMappingPage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "For Schools", href: "/schools" },
    { label: "CBSE CT&AI mapping" },
  ];
  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbs} currentPath="/schools/cbse-ct-ai-mapping" />
      <PageHeader
        breadcrumbs={breadcrumbs}
        eyebrow="For teachers · Free printable"
        title="CBSE CT&AI Classes 6–8: one-page mapping for teachers"
        subtitle="How the modules of a Verlin Labs AI workshop line up with the goals of CBSE's Computational Thinking and AI curriculum for Classes 6–8."
        compact
        align="center"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center print:hidden">
          <PrintButton label="Print this page / Save as PDF" prominent />
          <Link href="/schools">
            <Button variant="secondary" size="lg">
              AI workshops for schools
            </Button>
          </Link>
        </div>
      </PageHeader>

      <section className="pb-16 md:pb-24 print:pb-4">
        <div className="mx-auto max-w-4xl space-y-8 px-4 md:px-8">
          <p className="text-sm leading-relaxed text-text-secondary md:text-base">
            CBSE introduced a Computational Thinking (CT) and Artificial Intelligence (AI) curriculum for
            Classes 3–8 from the 2026–27 session (Circular No. Acad-15/2026, dated 1 April 2026). For Classes
            6–8 it sets 100 hours a year: 40 hours of advanced CT, 20 hours of introductory AI and 40 hours of
            interdisciplinary projects. The table shows where a short, hands-on AI workshop can support what
            teachers already do in that course.
          </p>

          <div className="overflow-x-auto rounded-xl border border-border">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-muted/40 text-left">
                  <th className="border-b border-border px-4 py-3 font-semibold text-foreground">Workshop module</th>
                  <th className="border-b border-border px-4 py-3 font-semibold text-foreground">CBSE CT&amp;AI goal (Classes 6–8)</th>
                  <th className="border-b border-border px-4 py-3 font-semibold text-foreground">Example classroom activity</th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((row) => (
                  <tr key={row.module} className="align-top">
                    <td className="border-b border-border/70 px-4 py-3 font-medium text-foreground">{row.module}</td>
                    <td className="border-b border-border/70 px-4 py-3 text-text-secondary">{row.cbse}</td>
                    <td className="border-b border-border/70 px-4 py-3 text-text-secondary">{row.classroom}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-xs leading-relaxed text-text-secondary">
            A Verlin Labs workshop is a few sessions, so it supports - and does not replace - the CT&amp;AI
            course your teachers deliver. Verlin Labs is independent and not affiliated with or endorsed by
            CBSE. Sources:{" "}
            <a href={CBSE_CIRCULAR_URL} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">
              CBSE Circular Acad-15/2026
            </a>{" "}
            and{" "}
            <a href={CBSE_CTAI_CURRICULUM_URL} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">
              CT&amp;AI Curriculum for Classes 3–8 (2026–27)
            </a>{" "}
            on cbseacademic.nic.in.
          </p>

          <div className="rounded-2xl border border-accent-teal/20 bg-accent-teal/5 p-6 print:border-0 print:p-0">
            <h2 className="text-lg font-semibold text-foreground">Free resources teachers can share</h2>
            <ul className="mt-3 space-y-1.5 text-sm">
              <li>
                <Link href="/free-course" className="text-teal hover:underline">
                  Free AI Basics Course for Classes 6–12 (English and Hindi)
                </Link>
              </li>
              <li>
                <Link href="/resources/ai-safety-checklist-for-parents" className="text-teal hover:underline">
                  AI safety checklist for parents (printable)
                </Link>
              </li>
              <li>
                <Link href="/schools/workshop-outline" className="text-teal hover:underline">
                  AI workshop outline for schools
                </Link>
              </li>
            </ul>
            <p className="mt-4 text-sm leading-relaxed text-text-secondary">
              Planning a workshop for your school? See{" "}
              <Link href="/schools" className="text-teal hover:underline">
                AI workshops for schools
              </Link>{" "}
              or email{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-teal hover:underline">
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

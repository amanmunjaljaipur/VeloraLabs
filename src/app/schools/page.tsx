import { BreadcrumbJsonLd } from "@/components/layout/BreadcrumbJsonLd";
import { PageHeader } from "@/components/layout/PageHeader";
import { SiteExploreLinks } from "@/components/layout/SiteExploreLinks";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FaqPageJsonLd } from "@/components/seo/FaqPageJsonLd";
import { SchoolsServiceJsonLd } from "@/components/seo/SchoolsServiceJsonLd";
import { CONTACT_EMAIL } from "@/lib/brand-email";
import { staticPageMetadata } from "@/lib/page-metadata";
import {
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  MessageSquare,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

export const metadata = staticPageMetadata("schools", "/schools", undefined, true);

/**
 * Content here is deliberately limited to what the public student program
 * (/courses/students) already says. Per-batch pricing, dates and school names are
 * intentionally NOT published until confirmed. The CBSE CT&AI section below only
 * quotes facts checked against cbseacademic.nic.in (Circular Acad-15/2026 dated
 * 01.04.2026 and the CT&AI Curriculum for Classes 3-8, 2026-27) and claims no
 * CBSE approval or endorsement.
 */
const pillars = [
  {
    icon: Sparkles,
    title: "Mental models, not tool lists",
    detail:
      "Students learn how AI works through everyday analogies, so what they learn stays useful when the apps change.",
  },
  {
    icon: ShieldCheck,
    title: "Safe, supervised AI use",
    detail:
      "Clear do's and don'ts for AI assistants, privacy basics, and a focus on when to trust - and not trust - AI answers.",
  },
  {
    icon: BookOpenCheck,
    title: "Hands-on, age-appropriate",
    detail:
      "Beginner prompting, simple exercises, and a mini project that students present in a showcase.",
  },
];

const topics = [
  "What AI really is - and what it is not",
  "How apps and the internet work, with privacy basics",
  "Using ChatGPT-style assistants responsibly for homework help and curiosity",
  "Mental models for learning any new technology",
  "Beginner prompting for explanations and revision",
  "A mini project and showcase, with a certificate and next-steps roadmap",
];

const CBSE_CIRCULAR_URL =
  "https://cbseacademic.nic.in/web_material/Circulars/2026/15_Circular_2026.pdf";
const CBSE_CTAI_CURRICULUM_URL =
  "https://cbseacademic.nic.in/web_material/CurriculumMain27/CTAI_Pri_2026-27.pdf";

/** Verlin workshop module -> CBSE CT&AI (Classes 6-8) curricular goal it supports. */
const cbseAlignment = [
  {
    module: "What AI really is - and what it is not",
    cbse: "CG-3: foundational knowledge of AI, its types and domains (Class 6 starts with \"Introduction to AI & everyday examples\" and AI vs automation)",
  },
  {
    module: "Mental models and step-by-step prompting",
    cbse: "CG-1: computational thinking - breaking a problem into parts, spotting patterns and writing clear ordered steps",
  },
  {
    module: "Using AI assistants responsibly for homework help and revision",
    cbse: "C-5: knowledge of AI tools through projects and activities, and CG-5: using computers and apps for learning",
  },
  {
    module: "When to trust - and not trust - AI answers; privacy basics",
    cbse: "CG-4: AI ethics such as bias and fairness, plus online safety, privacy and digital footprints (Class 6-7 ethics topics)",
  },
  {
    module: "Mini project and showcase",
    cbse: "Interdisciplinary projects and project presentations, which CBSE lists for assessment from Class 6",
  },
];

/** Plain-text answers: rendered on the page and reused verbatim in FAQPage JSON-LD. */
const schoolFaqs = [
  {
    question: "Which classes are the school AI workshops for?",
    answer:
      "Students in Classes 6-12. Examples, pace and activities are kept age-appropriate, and no technical background or coding experience is needed.",
  },
  {
    question: "Are these online live classes or in-school workshops?",
    answer:
      "Both. Students can already join our live online AI Explorers program (8 days, ₹2,999). In-school workshops start in February 2027, with schools in Pune first, and we are taking enquiries from schools in Pune, Ahmedabad, Jaipur and across India now.",
  },
  {
    question: "How do you keep students safe and protect their privacy?",
    answer:
      "Safe use is part of what we teach: clear do's and don'ts for AI assistants, privacy basics, and when to trust - and not trust - AI answers. Tool use during sessions is supervised.",
  },
  {
    question: "How does this relate to the school curriculum?",
    answer:
      "The workshop builds AI literacy alongside what students learn in school: what AI is and is not, how apps and the internet work, and using AI responsibly for homework help and revision. For CBSE schools, our modules map to the goals of CBSE's Computational Thinking and AI (CT&AI) curriculum for Classes 6-8, introduced from session 2026-27 - a workshop can support that course but does not replace it. Workshop length and depth are agreed with each school to fit its classes and timetable.",
  },
  {
    question: "Do students get a certificate?",
    answer:
      "Our 8-day AI Explorers program for Classes 6-12 ends with a mini project showcase, a certificate and a next-steps roadmap. For school workshops, the format is agreed with your school.",
  },
  {
    question: "How are teachers involved?",
    answer:
      "We plan each workshop with the school, and teachers are welcome to join the sessions and the students' mini project showcase.",
  },
  {
    question: "What does a school workshop cost?",
    answer:
      "School workshop pricing is being finalised and is shared on request. Tell us your classes and number of students and we will reply with format options and indicative pricing.",
  },
  {
    question: "How do we book a free session or contact Verlin Labs?",
    answer: `Schools can use the school enquiry form or email ${CONTACT_EMAIL}; we usually reply within 24-48 hours on weekdays (India time). Students and parents can book a free 2-hour live intro session at verlinlabs.com/free-session or start the free AI Basics course at verlinlabs.com/free-course.`,
  },
];

export default function SchoolsPage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Programs", href: "/programs" },
    { label: "For Schools" },
  ];

  return (
    <>
      <SchoolsServiceJsonLd />
      <BreadcrumbJsonLd items={breadcrumbs} currentPath="/schools" />
      <FaqPageJsonLd items={schoolFaqs} path="/schools" />
      <PageHeader
        breadcrumbs={breadcrumbs}
        eyebrow="For schools"
        title="AI Workshops for Schools"
        subtitle="Clarity-first, safety-first AI learning for students in Classes 6-12 - taught live by Verlin Labs"
        image="/images/audience-students-hero-v3.jpg"
        imageAlt="Three Indian school students in uniform learning AI together on a laptop, surrounded by friendly AI icons"
        compact
      />

      <section className="section-y">
        <div className="container-verlin !max-w-5xl space-y-16">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-lg leading-relaxed text-text-secondary">
              Verlin Labs teaches school students how AI works - using everyday analogies, safe
              tool use, and hands-on practice - so they become confident, thoughtful users
              rather than passive consumers. We are now taking enquiries from schools in Pune
              and across India.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link href="/contact?topic=schools">
                <Button size="lg">Enquire for your school</Button>
              </Link>
              <Link href="/courses/students">
                <Button variant="secondary" size="lg">
                  See the student program
                </Button>
              </Link>
              <Link href="/free-course">
                <Button variant="secondary" size="lg">
                  Free AI course for students
                </Button>
              </Link>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            {pillars.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.title} className="p-6 text-center">
                  <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-accent-teal/10 text-accent-teal">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="mt-4 font-semibold text-foreground">{item.title}</h2>
                  <p className="mt-1 text-sm leading-relaxed text-text-secondary">
                    {item.detail}
                  </p>
                </Card>
              );
            })}
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-foreground">How a school can get started</h2>
            <p className="mt-2 text-sm text-text-secondary">
              Three simple steps, with no commitment until your school decides.
            </p>
            <ol className="mt-6 grid gap-4 sm:grid-cols-3">
              {[
                {
                  title: "See the teaching first",
                  detail:
                    "Share our free AI Basics course with students and parents, or join a free 2-hour live intro session to see how we teach.",
                },
                {
                  title: "Tell us about your school",
                  detail:
                    "Send the classes, the number of students and what you would like students to learn. We reply with format options, usually within 24-48 hours on weekdays.",
                },
                {
                  title: "Plan the workshop together",
                  detail:
                    "Workshop length and depth are agreed with your school to fit its classes and timetable. Teachers are welcome to join the sessions and the mini project showcase.",
                },
              ].map((step, i) => (
                <li key={step.title} className="rounded-xl border border-border bg-muted/30 p-5">
                  <p className="text-sm font-semibold text-accent-teal">Step {i + 1}</p>
                  <h3 className="mt-1 font-semibold text-foreground">{step.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-text-secondary">{step.detail}</p>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-foreground">What students cover</h2>
            <p className="mt-2 text-sm text-text-secondary">
              Based on our public 8-day AI Explorers program for Classes 6-12. Workshop length
              and depth for your school are agreed with you.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {topics.map((topic) => (
                <li
                  key={topic}
                  className="flex items-start gap-2.5 rounded-xl border border-border bg-muted/30 px-4 py-3 text-sm text-text-secondary"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-teal" />
                  {topic}
                </li>
              ))}
            </ul>
          </div>

          <div id="cbse-ct-ai">
            <h2 className="text-2xl font-semibold text-foreground">
              CBSE Computational Thinking &amp; AI alignment (Classes 6-8)
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              CBSE introduced a Computational Thinking (CT) and Artificial Intelligence (AI)
              curriculum for Classes 3-8 from the 2026-27 session (Circular No. Acad-15/2026,
              dated 1 April 2026). For Classes 6-8 it sets 100 hours a year: 40 hours of advanced
              CT, 20 hours of introductory AI and 40 hours of interdisciplinary projects. Here is
              how our workshop modules map to its curricular goals for Classes 6-8.
            </p>
            <ul className="mt-6 space-y-3">
              {cbseAlignment.map((row) => (
                <li
                  key={row.module}
                  className="grid gap-2 rounded-xl border border-border bg-muted/30 px-4 py-3 text-sm sm:grid-cols-[minmax(0,2fr)_auto_minmax(0,3fr)] sm:items-start sm:gap-4"
                >
                  <span className="font-medium text-foreground">{row.module}</span>
                  <ArrowRight
                    className="hidden h-4 w-4 shrink-0 text-accent-teal sm:mt-0.5 sm:block"
                    aria-hidden="true"
                  />
                  <span className="text-text-secondary">{row.cbse}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-text-secondary">
              A Verlin Labs workshop is a few sessions, so it supports - and does not replace -
              the CT&amp;AI course your teachers deliver. Verlin Labs is independent and not
              affiliated with or endorsed by CBSE. Sources:{" "}
              <a
                href={CBSE_CIRCULAR_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal hover:underline"
              >
                CBSE Circular Acad-15/2026
              </a>{" "}
              and{" "}
              <a
                href={CBSE_CTAI_CURRICULUM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal hover:underline"
              >
                CT&amp;AI Curriculum for Classes 3-8 (2026-27)
              </a>{" "}
              on cbseacademic.nic.in.
            </p>
          </div>

          <div data-vl40="t11-t12-school-links" className="grid gap-4 sm:grid-cols-2">
            <Link href="/schools/cbse-ct-ai-mapping" className="rounded-xl border border-border p-5 hover:border-accent-teal">
              <span className="font-semibold text-foreground">For teachers: CBSE CT&amp;AI Classes 6–8 mapping</span>
              <span className="mt-1 block text-sm text-text-secondary">A free, printable one-page mapping of workshop modules to CBSE CT&amp;AI goals.</span>
            </Link>
            <Link href="/schools/workshop-outline" className="rounded-xl border border-border p-5 hover:border-accent-teal">
              <span className="font-semibold text-foreground">For principals: AI workshop outline</span>
              <span className="mt-1 block text-sm text-text-secondary">A free, printable one-page outline of workshop modules and formats.</span>
            </Link>
          </div>

          <p data-vl41="schools-safeguarding" className="text-sm text-text-secondary">
            Student safety and privacy: read how we handle{" "}
            <Link href="/safeguarding" className="text-teal hover:underline">
              safeguarding and children&apos;s data
            </Link>
            .
          </p>

          <Card className="border-accent-teal/20 bg-accent-teal/5 p-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="max-w-xl">
                <div className="flex items-center gap-2 text-accent-teal">
                  <MessageSquare className="h-5 w-5" />
                  <span className="text-sm font-semibold uppercase tracking-wider">
                    Next step
                  </span>
                </div>
                <h2 className="mt-2 text-xl font-semibold text-foreground">
                  Tell us about your school
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  Share your school, the classes and number of students, and what you would like
                  students to learn. We will reply with format options and indicative pricing -
                  usually within 24-48 hours on weekdays (India time). You can also email us at{" "}
                  <a href={`mailto:${CONTACT_EMAIL}`} className="text-teal hover:underline">
                    {CONTACT_EMAIL}
                  </a>
                  .
                </p>
              </div>
              <Link href="/contact?topic=schools" className="shrink-0">
                <Button size="lg">Enquire for your school</Button>
              </Link>
            </div>
          </Card>


          <div id="cities">
            <h2 className="text-2xl font-semibold text-foreground">
              AI classes in Pune, Ahmedabad and Jaipur
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              Parents of Classes 6-12 students can read our city guides, try the free AI Basics
              course, or book a free live online session (weekday mornings, 7-10 AM IST). Schools in
              these cities can enquire about in-school AI literacy workshops from February 2027.
              Parents: see our <Link href="/for-parents" className="text-teal hover:underline">guide for parents</Link>.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link href="/ai-classes-pune">
                <Button variant="secondary">AI classes in Pune</Button>
              </Link>
              <Link href="/ai-classes-ahmedabad">
                <Button variant="secondary">AI classes in Ahmedabad</Button>
              </Link>
              <Link href="/ai-classes-jaipur">
                <Button variant="secondary">AI classes in Jaipur</Button>
              </Link>
              <Link href="/for-parents">
                <Button variant="secondary">For Parents</Button>
              </Link>
            </div>
          </div>

          <div id="faq">
            <h2 className="text-2xl font-semibold text-foreground">
              Questions schools ask us
            </h2>
            <div className="mt-6 space-y-3">
              {schoolFaqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-xl border border-border bg-muted/30 px-5 py-4"
                >
                  <summary className="cursor-pointer list-none font-medium text-foreground">
                    {faq.question}
                  </summary>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">{faq.answer}</p>
                </details>
              ))}
            </div>
            <p className="mt-4 text-sm text-text-secondary">
              Next steps:{" "}
              <Link href="/contact?topic=schools" className="text-teal hover:underline">
                school enquiry form
              </Link>
              {" · "}
              <Link href="/free-session" className="text-teal hover:underline">
                free 2-hour intro session
              </Link>
              {" · "}
              <Link href="/free-course" className="text-teal hover:underline">
                free AI Basics course
              </Link>
              {" · "}
              <Link
                href="/resources/ai-safety-checklist-for-parents"
                className="text-teal hover:underline"
              >
                AI safety checklist for parents (printable)
              </Link>
            </p>
          </div>

          <p className="text-center text-sm text-text-secondary">
            Want students to try it first? Share our{" "}
            <Link href="/free-course" className="text-teal hover:underline">
              free AI Basics course for Classes 6-12
            </Link>
            , eight short lessons with activities. Or prefer to experience the teaching live? Students and parents can join a{" "}
            <Link href="/free-session" className="text-teal hover:underline">
              free 2-hour intro session
            </Link>
            . See our{" "}
            <Link href="/refund-policy" className="text-teal hover:underline">
              Refund &amp; Cancellation Policy
            </Link>{" "}
            for terms.
          </p>
        </div>
      </section>
      <SiteExploreLinks section="programs" excludeHref="/schools" />
    </>
  );
}

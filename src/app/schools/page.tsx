import { BreadcrumbJsonLd } from "@/components/layout/BreadcrumbJsonLd";
import { PageHeader } from "@/components/layout/PageHeader";
import { SiteExploreLinks } from "@/components/layout/SiteExploreLinks";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FaqPageJsonLd } from "@/components/seo/FaqPageJsonLd";
import { CONTACT_EMAIL } from "@/lib/brand-email";
import { staticPageMetadata } from "@/lib/page-metadata";
import { SITE_ORIGIN } from "@/lib/seo";
import { BookOpenCheck, CheckCircle2, MessageSquare, ShieldCheck, Sparkles } from "lucide-react";
import Link from "next/link";

export const metadata = staticPageMetadata("schools", "/schools");

/**
 * Content here is deliberately limited to what the public student programme
 * (/courses/students) already says. Per-batch pricing, dates, school names and
 * board-alignment claims are intentionally NOT published until confirmed.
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
      "Both. Students can already join our live online AI Explorers programme (8 days, ₹2,999). In-school workshops start in February 2027, with schools in Pune first, and we are taking enquiries from schools across India now.",
  },
  {
    question: "How do you keep students safe and protect their privacy?",
    answer:
      "Safe use is part of what we teach: clear do's and don'ts for AI assistants, privacy basics, and when to trust - and not trust - AI answers. Tool use during sessions is supervised.",
  },
  {
    question: "How does this relate to the school curriculum?",
    answer:
      "The workshop builds AI literacy alongside what students learn in school: what AI is and is not, how apps and the internet work, and using AI responsibly for homework help and revision. Workshop length and depth are agreed with each school to fit its classes and timetable.",
  },
  {
    question: "Do students get a certificate?",
    answer:
      "Our 8-day AI Explorers programme for Classes 6-12 ends with a mini project showcase, a certificate and a next-steps roadmap. For school workshops, the format is agreed with your school.",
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
    answer: `Schools can use the school enquiry form or email ${CONTACT_EMAIL}; we usually reply within 24-48 hours on weekdays (India time). Students and parents can book a free 2-hour live intro session at /free-session or start the free AI Basics course at /free-course.`,
  },
];

export default function SchoolsPage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Programs", href: "/programs" },
    { label: "For Schools" },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "AI Workshops for Schools",
    description:
      "Live, safety-first AI workshops for school students in Classes 6-12, built on mental models and supervised, hands-on practice.",
    provider: {
      "@type": "EducationalOrganization",
      name: "Verlin Labs",
      url: SITE_ORIGIN,
      email: CONTACT_EMAIL,
    },
    areaServed: { "@type": "Country", name: "India" },
    serviceType: "AI literacy workshops for school students",
    audience: { "@type": "Audience", audienceType: "School students, Classes 6-12" },
    url: `${SITE_ORIGIN}/schools`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BreadcrumbJsonLd items={breadcrumbs} currentPath="/schools" />
      <FaqPageJsonLd items={schoolFaqs} path="/schools" />
      <PageHeader
        breadcrumbs={breadcrumbs}
        eyebrow="For schools"
        title="AI Workshops for Schools"
        subtitle="Clarity-first, safety-first AI learning for students in Classes 6-12 - taught live by Verlin Labs"
        image="/images/audience-students-premium.jpg"
        imageAlt="School students learning AI concepts together"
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
                  See the student programme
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
            <h2 className="text-2xl font-semibold text-foreground">What students cover</h2>
            <p className="mt-2 text-sm text-text-secondary">
              Based on our public 8-day AI Explorers programme for Classes 6-12. Workshop length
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
            </p>
          </div>

          <p className="text-center text-sm text-text-secondary">
            Want students to try it first? Share our{" "}
            <Link href="/free-course" className="text-teal hover:underline">
              free AI Basics course for Classes 6-10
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

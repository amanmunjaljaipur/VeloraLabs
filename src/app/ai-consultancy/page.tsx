import { BreadcrumbJsonLd } from "@/components/layout/BreadcrumbJsonLd";
import { PageHeader } from "@/components/layout/PageHeader";
import { SectionShell } from "@/components/layout/SectionShell";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Card } from "@/components/ui/Card";
import { createMetadata, SITE_ORIGIN } from "@/lib/seo";
import {
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  CheckCircle2,
  GraduationCap,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import { ConsultancyForm, TrackLink } from "./ConsultancyForm";

const title = "AI Consultancy for Schools India | AI Consulting for Businesses Pune";
const seoDescription =
  "Looking for AI consultancy for schools in India or AI consulting for businesses in Pune? Plan practical AI projects with Verlin Labs. Book a free call.";

export const metadata = createMetadata({
  title,
  absoluteTitle: true,
  description: seoDescription,
  path: "/ai-consultancy",
  keywords: [
    "AI consultancy for schools India",
    "AI consulting for businesses Pune",
    "AI consultancy for schools",
    "teacher AI training",
    "GenAI consulting",
    "agentic AI product design",
    "Verlin Labs",
  ],
});

const schoolServices = [
  {
    title: "AI curriculum setup for Classes 6–12",
    detail:
      "A clear, age-appropriate AI learning plan, from first concepts in Class 6 to hands-on projects in Classes 11 and 12, fitted to your school's timetable.",
  },
  {
    title: "Teacher AI training workshops",
    detail:
      "Practical sessions that help teachers plan lessons, prepare learning material with care, and guide students on when and how to use AI.",
  },
  {
    title: "School AI policy and safe-use guide",
    detail:
      "Simple rules for students and staff covering homework, privacy, age-appropriate tools, and what to do when something goes wrong.",
  },
  {
    title: "AI lab and tools setup",
    detail:
      "Help choosing suitable AI tools and setting them up on the computers your school already has, with teacher supervision in mind.",
  },
  {
    title: "Parent awareness session",
    detail:
      "A friendly session for parents on how their children use AI, what to watch out for, and how to support safe habits at home.",
  },
];

const businessServices = [
  {
    title: "AI strategy and use-case discovery",
    detail:
      "Review your current work, find where AI can genuinely help, and decide which ideas to try first based on value, effort and risk.",
  },
  {
    title: "GenAI and agentic AI product design",
    detail:
      "Design knowledge search, document automation and AI copilots, including how people review and approve the work that AI assistants do.",
  },
  {
    title: "AI in customer operations",
    detail:
      "Plan AI support for customer queries and back-office tasks, so your team can respond faster while customers can still reach a person.",
  },
  {
    title: "Fraud and risk AI",
    detail:
      "Design AI workflows that help investigators review alerts, prepare case summaries and focus on the risks that need their attention.",
  },
  {
    title: "Team AI upskilling workshop",
    detail:
      "A live, hands-on workshop where your team learns to use AI tools on everyday tasks and builds good habits for checking AI output.",
  },
];

const steps = [
  {
    title: "Discovery call",
    detail: "In a free 30-minute conversation, tell us about your school or business, your goals and your questions.",
  },
  {
    title: "Assessment",
    detail: "We look at your current setup, people, tools and needs to understand where to begin.",
  },
  {
    title: "Roadmap",
    detail: "You receive a clear plan with priorities, responsibilities and a way to measure progress.",
  },
  {
    title: "Implementation and training",
    detail: "We help you put the plan into practice and train the people who will use it every day.",
  },
];

const provider = {
  "@type": "Organization",
  name: "Verlin Labs",
  url: SITE_ORIGIN,
  email: "contact@verlinlabs.com",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE_ORIGIN}/ai-consultancy#service`,
  name: "AI Consultancy for Schools and Businesses",
  serviceType: "AI consultancy",
  description:
    "AI consultancy for schools in India and AI consulting for businesses in Pune and across India, covering AI curriculum, AI strategy, GenAI product design and team training.",
  url: `${SITE_ORIGIN}/ai-consultancy`,
  provider,
  areaServed: [
    { "@type": "Country", name: "India" },
    { "@type": "City", name: "Pune" },
  ],
  audience: [
    { "@type": "Audience", audienceType: "Schools, teachers and school leaders" },
    { "@type": "Audience", audienceType: "Businesses and business teams" },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Verlin Labs AI Consultancy",
    itemListElement: [
      {
        "@type": "OfferCatalog",
        name: "For Schools",
        itemListElement: schoolServices.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.title, description: s.detail },
        })),
      },
      {
        "@type": "OfferCatalog",
        name: "For Businesses",
        itemListElement: businessServices.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.title, description: s.detail },
        })),
      },
    ],
  },
};

function ServiceList({ items }: { items: { title: string; detail: string }[] }) {
  return (
    <ul className="mt-6 flex-1 divide-y divide-border">
      {items.map((item) => (
        <li key={item.title} className="flex gap-3 py-4">
          <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-accent-teal" aria-hidden />
          <div>
            <h3 className="font-semibold text-foreground">{item.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-text-secondary">{item.detail}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function AiConsultancyPage() {
  const breadcrumbs = [{ label: "Home", href: "/" }, { label: "AI Consultancy" }];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <BreadcrumbJsonLd items={breadcrumbs} currentPath="/ai-consultancy" />
      <PageHeader
        breadcrumbs={breadcrumbs}
        eyebrow="AI Consultancy"
        title="Practical AI consultancy for schools and businesses"
        subtitle="Not sure where to start with AI? We help you work out what will be useful, make a simple plan, and bring your people along with you."
        compact
      >
        <ButtonLink href="#discovery-call" variant="cta" size="lg">
          Book a free 30-minute call
        </ButtonLink>
        <ButtonLink href="#schools" variant="secondary" size="lg">
          For Schools
        </ButtonLink>
        <ButtonLink href="#businesses" variant="secondary" size="lg">
          For Businesses
        </ButtonLink>
      </PageHeader>

      <SectionShell divider={false}>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-semibold text-foreground md:text-3xl">
            Choose the support you need
          </h2>
          <p className="mt-4 leading-relaxed text-text-secondary">
            Verlin Labs offers AI consultancy for schools across India, and AI consulting for
            businesses in Pune and the rest of the country. Start with one workshop or work with
            us on a wider plan.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div id="schools" className="min-w-0 scroll-mt-24" aria-labelledby="schools-heading" role="region">
            <Card className="flex h-full flex-col p-5 md:p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-teal/10 text-accent-teal">
                  <GraduationCap className="h-5 w-5" aria-hidden />
                </div>
                <h2 id="schools-heading" className="text-2xl font-semibold text-foreground">
                  For Schools
                </h2>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-text-secondary">
                For principals, coordinators and teachers who want students in Classes 6–12 to
                learn about AI and use it safely.
              </p>
              <ServiceList items={schoolServices} />
              <div className="mt-4 border-t border-border pt-4">
                <TrackLink track="school">Talk to us about your school</TrackLink>
              </div>
            </Card>
          </div>

          <div id="businesses" className="min-w-0 scroll-mt-24" aria-labelledby="businesses-heading" role="region">
            <Card className="flex h-full flex-col p-5 md:p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-teal/10 text-accent-teal">
                  <BriefcaseBusiness className="h-5 w-5" aria-hidden />
                </div>
                <h2 id="businesses-heading" className="text-2xl font-semibold text-foreground">
                  For Businesses
                </h2>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-text-secondary">
                For founders, business leaders and teams who want to use AI to improve their
                products and everyday work.
              </p>
              <ServiceList items={businessServices} />
              <div className="mt-4 border-t border-border pt-4">
                <TrackLink track="business">Talk to us about your business</TrackLink>
              </div>
            </Card>
          </div>
        </div>
      </SectionShell>

      <SectionShell id="school-workshops" tinted>
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
          <div>
            <p className="section-eyebrow mb-4">Start with your students</p>
            <h2 className="text-2xl font-semibold text-foreground md:text-3xl">
              Bring together school workshops and a school-wide AI plan
            </h2>
            <p className="mt-4 leading-relaxed text-text-secondary">
              Your school can begin with a live Verlin Labs AI workshop for students, then build
              on it with teacher training, a curriculum and a safe-use policy. Consultancy helps
              connect these pieces so that what students learn continues in the classroom.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/schools">Explore school AI workshops</ButtonLink>
              <ButtonLink href="/schools/workshop-outline" variant="secondary">
                See the workshop outline
              </ButtonLink>
            </div>
          </div>
          <Card className="p-6 md:p-8">
            <div className="flex items-center gap-3 text-accent-teal">
              <BookOpen className="h-5 w-5 shrink-0" aria-hidden />
              <span className="text-sm font-semibold uppercase tracking-wider">Bonus for schools</span>
            </div>
            <h3 className="mt-4 text-xl font-semibold text-foreground">Class 6 NCERT video library</h3>
            <p className="mt-3 leading-relaxed text-text-secondary">
              Schools that book a Verlin Labs school AI workshop or our school AI consultancy
              receive our Class 6 NCERT video library as a bonus. It includes chapter summaries,
              explained lessons and worked questions to support everyday classroom learning.
            </p>
            <Link
              href="/schools/ncert-class-6"
              className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-foreground underline underline-offset-4"
            >
              Explore the Class 6 NCERT library
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
            </Link>
          </Card>
        </div>
      </SectionShell>

      <SectionShell id="how-it-works">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-semibold text-foreground md:text-3xl">How it works</h2>
          <p className="mt-4 leading-relaxed text-text-secondary">
            Four simple steps, for both schools and businesses.
          </p>
        </div>
        <ol className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li key={step.title} className="min-w-0">
              <Card className="h-full p-6">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent-teal/10 text-sm font-semibold text-foreground">
                  {index + 1}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-foreground">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">{step.detail}</p>
              </Card>
            </li>
          ))}
        </ol>
      </SectionShell>

      <SectionShell id="founder" tinted>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div>
            <p className="section-eyebrow mb-4">Who you will work with</p>
            <h2 className="text-2xl font-semibold text-foreground md:text-3xl">Aman Munjal</h2>
            <p className="mt-2 font-medium text-foreground">Founder and Lead Trainer, Verlin Labs</p>
            <p className="mt-4 leading-relaxed text-text-secondary">
              Aman has 11+ years of experience in product management, including AI and GenAI
              product leadership in banking and enterprise.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-2">
            <Card className="p-6">
              <ShieldCheck className="h-5 w-5 text-accent-teal" aria-hidden />
              <h3 className="mt-3 font-semibold text-foreground">Fraud prevention</h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                Led the launch of an AI fraud-prevention solution that cut fraud by about 75%, by
                reducing false positives for investigators.
              </p>
            </Card>
            <Card className="p-6">
              <BookOpen className="h-5 w-5 text-accent-teal" aria-hidden />
              <h3 className="mt-3 font-semibold text-foreground">Document automation</h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                Used GenAI to process back-office documents, cutting average handle time by 18%.
              </p>
            </Card>
            <Card className="p-6">
              <BriefcaseBusiness className="h-5 w-5 text-accent-teal" aria-hidden />
              <h3 className="mt-3 font-semibold text-foreground">Knowledge search</h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                Currently works on multi-agent GenAI knowledge-search products.
              </p>
            </Card>
          </div>
        </div>
      </SectionShell>

      <SectionShell id="discovery-call">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-5 lg:gap-12">
          <div className="lg:col-span-2">
            <p className="section-eyebrow mb-4">Let&apos;s talk</p>
            <h2 className="text-2xl font-semibold text-foreground md:text-3xl">
              Book a free 30-minute discovery call
            </h2>
            <p className="mt-4 leading-relaxed text-text-secondary">
              Tell us a little about your school or business. We will get back to you to find a
              time that works, listen to your needs and suggest sensible next steps.
            </p>
            <p className="mt-4 leading-relaxed text-text-secondary">
              You don&apos;t need to have a plan ready. Your questions are a good place to start.
            </p>
          </div>
          <div className="min-w-0 lg:col-span-3">
            <ConsultancyForm />
          </div>
        </div>
      </SectionShell>
    </>
  );
}

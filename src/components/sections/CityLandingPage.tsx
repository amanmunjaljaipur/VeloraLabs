import { BreadcrumbJsonLd } from "@/components/layout/BreadcrumbJsonLd";
import { PageHeader } from "@/components/layout/PageHeader";
import { FaqPageJsonLd } from "@/components/seo/FaqPageJsonLd";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { CITY_CURRICULUM, STUDENT_COURSE_PRICE, type CityPageData } from "@/lib/city-pages";
import {
  CITY_PAGE_LINKS,
  FREE_COURSE_ENGLISH_PLAYLIST,
  FREE_COURSE_HINDI_PLAYLIST,
} from "@/lib/free-course/playlists";
import { SITE_ORIGIN } from "@/lib/seo";
import { CheckCircle2, MapPin } from "lucide-react";
import Link from "next/link";

const linkClass = "text-teal hover:underline";

/** Shared parent-first city landing page (Pune, Ahmedabad, Jaipur). Server component only. */
export function CityLandingPage({ data }: { data: CityPageData }) {
  const path = `/${data.slug}`;
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "For Schools", href: "/schools" },
    { label: `AI Classes in ${data.city}` },
  ];
  const areaServed = [
    { "@type": "City", name: data.city },
    { "@type": "State", name: data.state },
  ];
  const provider = {
    "@type": "EducationalOrganization",
    name: "Verlin Labs",
    url: SITE_ORIGIN,
    areaServed,
  };
  const courseJsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: `AI Explorers: Live Online AI Course for Classes 6–12 (${data.city})`,
    description: data.metaDescription,
    url: `${SITE_ORIGIN}${path}`,
    inLanguage: ["en-IN", "hi-IN"],
    educationalLevel: "Classes 6-12",
    provider,
    offers: {
      "@type": "Offer",
      price: "2999",
      priceCurrency: "INR",
      category: "Paid",
      url: `${SITE_ORIGIN}/courses/students`,
    },
    hasCourseInstance: { "@type": "CourseInstance", courseMode: "Online" },
  };
  const orgJsonLd = {
    "@context": "https://schema.org",
    ...provider,
    description: `Live online AI classes for school students in Classes 6–12 and their parents in ${data.city}, and AI literacy workshops for schools from February 2027.`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      <FaqPageJsonLd items={data.faqs} path={path} />
      <BreadcrumbJsonLd items={breadcrumbs} currentPath={path} />
      <PageHeader
        breadcrumbs={breadcrumbs}
        eyebrow={`For parents in ${data.city}`}
        title={data.heading}
        subtitle={data.subtitle}
        image="/images/audience-students-hero-v3.jpg"
        imageAlt="Three Indian school students in uniform learning AI together on a laptop, surrounded by friendly AI icons"
        compact
      />

      <section className="section-y">
        <div className="container-verlin !max-w-5xl space-y-14">
          <div className="mx-auto max-w-3xl space-y-4 text-center">
            {data.intro.map((p) => (
              <p key={p} className="text-lg leading-relaxed text-text-secondary">
                {p}
              </p>
            ))}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
              <Link href="/free-session#book">
                <Button variant="cta" size="lg">Book a free live session</Button>
              </Link>
              <Link href="/free-course">
                <Button variant="secondary" size="lg">Start the free AI course</Button>
              </Link>
            </div>
            <p className="text-sm text-text-secondary">
              Free live sessions run on weekday mornings, 7–10 AM IST.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-foreground">What your child learns</h2>
            <p className="mt-2 text-sm text-text-secondary">
              Mental models for how AI works, safe and honest use, and hands-on practice - matched to
              the student&apos;s class. Suitable for CBSE, ICSE and State Board students.
            </p>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {CITY_CURRICULUM.map((band) => (
                <Card key={band.band} className="p-6">
                  <h3 className="font-semibold text-foreground">{band.band}</h3>
                  <ul className="mt-3 space-y-2 text-sm text-text-secondary">
                    {band.points.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-teal" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </Card>
              ))}
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            <Card className="p-6">
              <h2 className="text-lg font-semibold text-foreground">Free AI Basics course</h2>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                Eight short lessons with activities, in English and Hindi. Start any time on the{" "}
                <Link href="/free-course" className={linkClass}>free course page</Link>.
              </p>
              <p className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-sm">
                <a href={FREE_COURSE_ENGLISH_PLAYLIST} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  English playlist
                </a>
                <a href={FREE_COURSE_HINDI_PLAYLIST} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  Hindi playlist
                </a>
              </p>
            </Card>
            <Card className="p-6">
              <h2 className="text-lg font-semibold text-foreground">Live student course</h2>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                Our 8-day live online AI Explorers program for Classes 6–12, ending with a mini
                project showcase and certificate. Fee: <strong>{STUDENT_COURSE_PRICE}</strong>.{" "}
                <Link href="/courses/students" className={linkClass}>See the program</Link>.
              </p>
            </Card>
            <Card className="p-6">
              <h2 className="text-lg font-semibold text-foreground">Parents&apos; safety guide</h2>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                Answers to common parent questions on our{" "}
                <Link href="/for-parents" className={linkClass}>For Parents</Link> page, plus a free
                printable{" "}
                <Link href="/resources/ai-safety-checklist-for-parents" className={linkClass}>
                  AI safety checklist for parents
                </Link>
                .
              </p>
            </Card>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-foreground">{data.localHeading}</h2>
            <p className="mt-2 leading-relaxed text-text-secondary">{data.localText}</p>
            <p className="mt-2 leading-relaxed text-text-secondary">{data.languageNote}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {data.areas.map((area) => (
                <li
                  key={area}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/30 px-3 py-1 text-sm text-text-secondary"
                >
                  <MapPin className="h-3.5 w-3.5 text-accent-teal" aria-hidden />
                  {area}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <Link href="/contact?topic=schools">
                <Button variant="secondary">Enquire about a school workshop</Button>
              </Link>
              <span className="ml-3 text-sm text-text-secondary">
                More on our <Link href="/schools" className={linkClass}>AI workshops for schools</Link> page.
              </span>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-foreground">Questions parents ask</h2>
            <div className="mt-6 space-y-3">
              {data.faqs.map((faq) => (
                <details key={faq.question} className="rounded-xl border border-border bg-muted/20 px-5 py-4">
                  <summary className="cursor-pointer list-none font-medium text-foreground">
                    {faq.question}
                  </summary>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>

          <p className="text-center text-sm text-text-secondary">
            AI classes in other cities:{" "}
            {CITY_PAGE_LINKS.filter((c) => c.href !== path).map((c, i) => (
              <span key={c.href}>
                {i > 0 && " · "}
                <Link href={c.href} className={linkClass}>{c.city}</Link>
              </span>
            ))}
            {" · "}
            <Link href="/for-parents" className={linkClass}>For Parents</Link>
            {" · "}
            <Link href="/free-session#book" className={linkClass}>Free live session</Link>
          </p>
        </div>
      </section>
    </>
  );
}

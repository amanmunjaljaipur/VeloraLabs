import { BreadcrumbJsonLd } from "@/components/layout/BreadcrumbJsonLd";
import { PageHeader } from "@/components/layout/PageHeader";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SiteExploreLinks } from "@/components/layout/SiteExploreLinks";
import { ConversionJourney } from "@/components/sections/ConversionJourney";
import { staticPageMetadata } from "@/lib/page-metadata";
import { getIntroPricing } from "@/lib/pricing";
import { getActiveCourseTracks } from "@/lib/content";
import { Check } from "lucide-react";
import Link from "next/link";
import { SCHOOLS_ONLY } from "@/lib/tracks";

export const metadata = staticPageMetadata("pricing", "/pricing");

const breadcrumbs = [{ label: "Home", href: "/" }, { label: "Pricing" }];

interface TierFeature {
  text: string;
}

function Feature({ text }: TierFeature) {
  return (
    <li className="flex items-start gap-2.5 text-sm text-text-secondary">
      <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
      <span>{text}</span>
    </li>
  );
}

export default function PricingPage() {
  const tracks = getActiveCourseTracks();
  const studentTrack = tracks.find((t) => t.slug === "students")!;

  const studentPricing = getIntroPricing(studentTrack.course.price);

  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbs} currentPath="/pricing" />
      <PageHeader
        breadcrumbs={breadcrumbs}
        eyebrow="Pricing"
        title="Simple, transparent pricing"
        subtitle={
          "Start free. Then the AI Explorers course for school students. No hidden fees, no recurring subscription."
        }
        compact
        align="center"
      />

      <section className="section-y pt-0">
        <div className="container-verlin">
          <div className={`grid gap-6 ${SCHOOLS_ONLY ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
            {/* Free trial tier */}
            <Card className="flex flex-col p-6 md:p-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
                Trial
              </p>
              <h3 className="mt-2 text-xl font-semibold text-foreground">Free Session</h3>
              <p className="mt-3 flex items-baseline gap-1">
                <span className="text-4xl font-bold tabular-nums tracking-tight text-teal">₹0</span>
              </p>
              <p className="mt-1 text-xs text-text-secondary">No card required</p>
              <ul className="mt-6 flex-1 space-y-3">
                <Feature text="Live 2-hour session with the founder" />
                <Feature text="Hands-on mental-model walkthrough" />
                <Feature text="Personalized track recommendation" />
                <Feature text="No commitment - decide after the session" />
              </ul>
              <ButtonLink href="/free-session" size="md" className="mt-6 w-full" variant="secondary">
                Book Free Session
              </ButtonLink>
            </Card>

            {/* Student tier */}
            <Card variant="glass" className="flex flex-col p-6 md:p-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-teal">Student</p>
              <h3 className="mt-2 text-xl font-semibold text-foreground">School Students</h3>
              <p className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                <span className="text-4xl font-bold tabular-nums tracking-tight text-teal">
                  {studentPricing.current}
                </span>
              </p>
              <ul className="mt-6 flex-1 space-y-3">
                <Feature text={`${studentTrack.course.duration} live program`} />
                <Feature text="Classes 6-12, taught with age-appropriate analogies" />
                <Feature text="Safe, supervised AI tool use" />
                <Feature text="Hands-on mini projects + showcase" />
              </ul>
              <ButtonLink href="/courses/students" size="md" className="mt-6 w-full" variant="cta">
                View the student course
              </ButtonLink>
            </Card>

            {/* Schools tier - shown while schools-only; no price is published for school workshops yet */}
            {SCHOOLS_ONLY && (
              <Card className="flex flex-col p-6 md:p-7">
                <p className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
                  Schools
                </p>
                <h3 className="mt-2 text-xl font-semibold text-foreground">AI Workshops for Schools</h3>
                <p className="mt-3 text-3xl font-bold tracking-tight text-foreground">Enquire</p>
                <p className="mt-1 text-xs text-text-secondary">Tell us about your school and we will reply</p>
                <ul className="mt-6 flex-1 space-y-3">
                  <Feature text="Live, safety-first workshops for Classes 6-12" />
                  <Feature text="Mental models and supervised, hands-on practice" />
                  <Feature text="Tell us your school and class range - we reply with details" />
                </ul>
                <ButtonLink href="/schools" size="md" className="mt-6 w-full" variant="secondary">
                  Enquire for your school
                </ButtonLink>
              </Card>
            )}

          </div>

          <p className="mt-8 text-center text-xs text-text-secondary">
            Prices are one-time, with no recurring subscription.{" "}
            <Link href="/faq" className="font-medium text-teal hover:underline">
              See pricing FAQ
            </Link>
          </p>
        </div>
      </section>

      <ConversionJourney />

      <section className="section-y bg-muted/30">
        <div className="container-verlin">
          <SectionHeader
            eyebrow="Not sure which plan?"
            title="Start with the free session"
            subtitle={
              SCHOOLS_ONLY
                ? "Students and parents start here - meet your instructor, then decide on the course."
                : "Every learner starts here - we help you pick the right paid track after you have met your instructor."
            }
            className="mb-8"
          />
          <div className="text-center">
            <ButtonLink href="/free-session" size="lg" variant="cta" className="shadow-glow-amber">
              Book Free 2-Hour Session
            </ButtonLink>
          </div>
        </div>
      </section>

      <SiteExploreLinks section="programs" title="Related programs" limit={4} />
    </>
  );
}

import dynamic from "next/dynamic";
import { AudienceCard } from "@/components/sections/AudienceCard";
import { ContentCard } from "@/components/sections/ContentCard";
import { CinematicCta } from "@/components/sections/CinematicCta";
import { HeroSection } from "@/components/sections/HeroSection";
import { LearningSplit } from "@/components/sections/LearningSplit";
import { StatsBar } from "@/components/sections/StatsBar";
import { TrustSignals } from "@/components/sections/TrustSignals";
import { WhatWeCover } from "@/components/sections/WhatWeCover";
import { BRAND_MEDIA } from "@/lib/brand-media";

const HowItWorks = dynamic(() =>
  import("@/components/sections/HowItWorks").then((m) => m.HowItWorks)
);
const HomeFreeSessionForm = dynamic(() =>
  import("@/components/sections/HomeFreeSessionForm").then((m) => m.HomeFreeSessionForm)
);
const TestimonialCarousel = dynamic(() =>
  import("@/components/sections/TestimonialCarousel").then((m) => m.TestimonialCarousel)
);
const Newsletter = dynamic(() =>
  import("@/components/sections/Newsletter").then((m) => m.Newsletter)
);
const HomeFaq = dynamic(() =>
  import("@/components/sections/HomeFaq").then((m) => m.HomeFaq)
);
import { SectionShell } from "@/components/layout/SectionShell";
import {
  getSiteConfig,
  getActiveAudiences,
  getFeaturedLibraryItems,
  getActiveTestimonials,
} from "@/lib/content";
import { SCHOOLS_ONLY, TESTIMONIALS_ENABLED } from "@/lib/tracks";
import { getHomeContentData } from "@/lib/cms/home-content-data";
import { MotionStagger, MotionStaggerItem } from "@/components/ui/MotionReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SeoRichTextSection } from "@/components/seo/SeoRichTextSection";
import { HOME_SEO_BLOCK } from "@/lib/seo-content";

export function MarketingHome() {
  const site = getSiteConfig();
  const audiences = getActiveAudiences();
  const featured = getFeaturedLibraryItems();
  const testimonials = getActiveTestimonials();
  const home = getHomeContentData();

  return (
    <>
      <HeroSection hero={home.hero} />
      <WhatWeCover topics={home.whatWeCover} />
      <StatsBar />

      <SectionShell id="audiences" divider={false}>
        {SCHOOLS_ONLY ? (
          <>
            <div className="stack-header">
              <SectionHeader
                eyebrow="Who it is for"
                title="Built for students, parents and schools"
                subtitle="Live AI learning for Classes 6-12, with the parents and schools who support them."
              />
            </div>
            <MotionStagger className="grid-editorial md:grid-cols-3">
              <MotionStaggerItem className="h-full min-w-0">
                <AudienceCard
                  title="Students (Classes 6-12)"
                  description="An 8-day live course with everyday analogies, safe supervised tool use and a mini project students can show their parents and teachers."
                  icon="graduation-cap"
                  image={audiences[0]?.image}
                  href="/courses"
                />
              </MotionStaggerItem>
              <MotionStaggerItem className="h-full min-w-0">
                <AudienceCard
                  title="Parents"
                  description="Join the free 2-hour session to see how we teach and how AI is used safely, before deciding anything."
                  icon="users"
                  href="/free-session"
                />
              </MotionStaggerItem>
              <MotionStaggerItem className="h-full min-w-0">
                <AudienceCard
                  title="Schools, teachers and principals"
                  description="Live, safety-first AI workshops for your students. Tell us about your school and we will reply with options."
                  icon="school"
                  href="/schools"
                />
              </MotionStaggerItem>
            </MotionStagger>
          </>
        ) : (
          <>
        <div className="stack-header">
          <SectionHeader
            eyebrow="Learning paths"
            title="Who is this for?"
            subtitle="Three tracks, each built for a different starting point - students, engineers, and product managers."
          />
        </div>
        <MotionStagger className="grid-editorial md:grid-cols-3">
          {audiences.map((a) => (
            <MotionStaggerItem key={a.slug} className="h-full min-w-0">
              <AudienceCard
                title={a.title}
                description={a.heroSubtitle}
                icon={a.icon}
                image={a.image}
                href={
                  a.slug === "students"
                    ? "/ai-for-students"
                    : a.slug === "engineers"
                      ? "/ai-for-engineers"
                      : a.slug === "professionals"
                        ? "/ai-for-pms"
                        : `/courses/${a.slug}`
                }
              />
            </MotionStaggerItem>
          ))}
        </MotionStagger>
          </>
        )}
      </SectionShell>

      <SectionShell id="approach" tinted>
        <div className="flex flex-col gap-16 md:gap-24">
          <LearningSplit
            title="We teach mental models, not tool lists"
            description="Most courses teach you what to click. We focus on why it works, so you can adapt when the tools change - and they will."
            image={home.learningIllustrations.mentalModels.src}
            imageAlt={home.learningIllustrations.mentalModels.alt}
            video={
              ("video" in home.learningIllustrations.mentalModels
                ? (home.learningIllustrations.mentalModels as { video?: string }).video
                : undefined) ?? BRAND_MEDIA.homeMentalModels.video
            }
            fit="contain"
            illustration
            items={[
              "Visual frameworks for complex AI concepts",
              "Live sessions - not passive video dumps",
              SCHOOLS_ONLY ? "Examples paced for the student's class" : "Examples paced for your background",
            ]}
          />
          <LearningSplit
            title="Hands-on from day one"
            description={
              SCHOOLS_ONLY
                ? "This is not magic - it is practice. The course ends with something real: a mini project students present to their teachers and parents."
                : "This is not magic - it is practice. Every program ends with something real: a project, portfolio piece, or working MVP."
            }
            image={home.learningIllustrations.handsOn.src}
            imageAlt={home.learningIllustrations.handsOn.alt}
            video={
              ("video" in home.learningIllustrations.handsOn
                ? (home.learningIllustrations.handsOn as { video?: string }).video
                : undefined) ?? BRAND_MEDIA.homeHandsOn.video
            }
            illustration
            reverse
            items={
              SCHOOLS_ONLY
                ? [
                    "Free 2-hour session with live exercises",
                    "Safe, supervised use of AI assistants",
                    "A mini project and showcase at the end",
                  ]
                : [
                    "Free 2-hour session with live exercises",
                    "Capstone demo day on every track",
                    "Real tools: ChatGPT, Claude, Lovable, Replit",
                  ]
            }
          />
        </div>
      </SectionShell>

      <CinematicCta />

      {SCHOOLS_ONLY && (
        <SectionShell id="free-course" divider={false}>
          <div className="stack-header">
            <SectionHeader
              eyebrow="Try it at home"
              title="Free AI Basics course for Classes 6-10"
              subtitle="Eight short lessons with activities on how AI works, free to read any time. A good first step before the live session."
            />
          </div>
          <p className="text-center">
            <ButtonLink href="/free-course" variant="cta" size="lg">
              Start the free course
            </ButtonLink>
          </p>
        </SectionShell>
      )}

      <HomeFreeSessionForm />

      <HowItWorks
        steps={home.howItWorks}
        illustration={home.howItWorksIllustration}
      />

      <SectionShell id="library">
        <div className="stack-header">
          <SectionHeader
            eyebrow="Content library"
            title="Featured content"
            subtitle={
              SCHOOLS_ONLY
                ? "Start with our most popular articles and guides for students and curious parents - then explore the full library."
                : "Start with our most popular articles, guides, and workshops - then explore the full library."
            }
          />
        </div>
        <MotionStagger className="grid-editorial sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((item) => (
            <MotionStaggerItem key={item.id} className="h-full min-w-0">
              <ContentCard {...item} />
            </MotionStaggerItem>
          ))}
        </MotionStagger>
        <p className="mt-10 text-center">
          <Link href="/library" className="link-hover text-sm font-medium">
            View all content →
          </Link>
        </p>
      </SectionShell>

      <TrustSignals compact />

      <HomeFaq items={home.homeFaqs} />

      {TESTIMONIALS_ENABLED && (
      <SectionShell id="testimonials" tinted>
        <div className="stack-header">
          <SectionHeader
            eyebrow="Testimonials"
            title={SCHOOLS_ONLY ? "What students and parents say" : "What learners are saying"}
            subtitle={
              SCHOOLS_ONLY
                ? "Feedback from students and parents who tried Verlin Labs."
                : "Real feedback from learners who went from confused to confident."
            }
          />
        </div>
        <TestimonialCarousel testimonials={testimonials} />
        <p className="mt-10 text-center">
          <Link
            href="/testimonials"
            className="link-hover text-sm font-medium"
          >
            Read all testimonials →
          </Link>
        </p>
      </SectionShell>
      )}

      <Newsletter
        title={site.newsletter.title}
        description={site.newsletter.description}
        cta={site.newsletter.cta}
        linkToPage
      />

      <SeoRichTextSection block={HOME_SEO_BLOCK} />
    </>
  );
}
import { ClassGuideLinks } from "@/components/sections/ClassGuidePage";

import { BreadcrumbJsonLd } from "@/components/layout/BreadcrumbJsonLd";
import { PageHeader } from "@/components/layout/PageHeader";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Card } from "@/components/ui/Card";
import { CoursePrice } from "@/components/ui/CoursePrice";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getActiveCourseTracks } from "@/lib/content";
import { SCHOOLS_ONLY } from "@/lib/tracks";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import Link from "next/link";
import { ArrowRight, Briefcase, Code, GraduationCap } from "lucide-react";
import { SiteExploreLinks } from "@/components/layout/SiteExploreLinks";
import { CoursesGraphJsonLd } from "@/components/seo/CoursesGraphJsonLd";
import { audienceTrackImageAlt } from "@/lib/image-alt";
import { staticPageMetadata } from "@/lib/page-metadata";
import { BRAND_MEDIA } from "@/lib/brand-media";
import type { AudienceSlug } from "@/lib/content";

export const metadata = staticPageMetadata("courses", "/courses");

const icons = {
  students: GraduationCap,
  engineers: Code,
  professionals: Briefcase,
};

const labels = {
  students: "School Students (Classes 6–12)",
  engineers: "College Engineers",
  professionals: "Product Managers",
};

const trackImages = {
  students: "/images/audience-students-illustration-v2.jpg",
  engineers: "/images/audience-engineers-illustration-v2.jpg",
  professionals: "/images/audience-professionals-illustration-v2.jpg",
};

export default function CoursesPage() {
  const tracks = getActiveCourseTracks();

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Programs", href: "/programs" },
    { label: "Courses" },
  ];

  return (
    <>
      <CoursesGraphJsonLd />
      <BreadcrumbJsonLd items={breadcrumbs} currentPath="/courses" />
      <PageHeader
        breadcrumbs={breadcrumbs}
        eyebrow={SCHOOLS_ONLY ? "Student course" : "Learning tracks"}
        title={SCHOOLS_ONLY ? "AI Course for School Students" : "Courses"}
        subtitle={
          SCHOOLS_ONLY
            ? "AI Explorers - a live online course for Classes 6-12. See the full syllabus and session structure."
            : "Choose the course that fits your stage - each track includes the full syllabus and session structure."
        }
        image={BRAND_MEDIA.courses.image}
        imageAlt={BRAND_MEDIA.courses.alt}
        video={BRAND_MEDIA.courses.video}
      />

      <section className="section-y">
        <div className="container-verlin">
          <div className={SCHOOLS_ONLY ? "mx-auto grid max-w-xl gap-6" : "grid gap-6 md:grid-cols-3"}>
            {tracks.map(({ slug, course }) => {
              const Icon = icons[slug];
              const dayCount = course.phases.reduce((sum, p) => sum + p.days.length, 0);
              return (
                <Link key={slug} href={`/courses/${slug}`} className="block h-full group">
                  <Card hover className="flex h-full flex-col overflow-hidden p-0">
                    <div className="relative h-40 overflow-hidden bg-gradient-to-br from-accent-teal/5 via-background to-bg-light/40">
                      <OptimizedImage
                        src={trackImages[slug]}
                        alt={audienceTrackImageAlt(slug as AudienceSlug, labels[slug])}
                        fill
                        className="object-contain p-3 transition-transform duration-500 group-hover:scale-[1.03]"
                        sizes="400px"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                      <div className="absolute bottom-3 left-4 flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-card/90 text-accent-teal shadow-sm backdrop-blur-sm">
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>
                    <div className="flex flex-1 flex-col p-6 md:p-8">
                    <p className="text-xs font-medium text-teal uppercase tracking-wider">
                      {labels[slug]}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold text-foreground">{course.title}</h3>
                    <p className="mt-2 text-sm text-text-secondary leading-relaxed flex-1">
                      {course.description}
                    </p>
                    <div className="mt-6 space-y-3 border-t border-border pt-4">
                      <CoursePrice price={course.price} size="compact" className="w-full" />
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-xs text-text-secondary">
                          {course.duration} · {dayCount} days
                        </p>
                        <span className="flex shrink-0 items-center gap-1 text-sm font-medium text-teal transition-all group-hover:gap-2">
                          View course{" "}
                          <ArrowRight className="h-4 w-4" />
                        </span>
                      </div>
                    </div>
                    </div>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="pb-12 md:pb-16" data-t19="courses-class-guides">
        <div className="container-verlin">
          <h2 className="text-2xl font-semibold text-foreground">AI learning for Classes 8, 9 and 10</h2>
          <p className="mt-2 mb-6 text-text-secondary">Parent guides to what your child can practise at each stage.</p>
          <ClassGuideLinks />
          <p className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm">
            <Link href="/free-course" className="text-teal hover:underline">Free AI Basics course</Link>
            <Link href="/blog/ai-course-for-class-8-students-parents-guide" className="text-teal hover:underline">Class 8 parent guide</Link>
            <Link href="/blog/free-ai-lessons-for-kids-this-week" className="text-teal hover:underline">Free AI lessons for this week</Link>
            <Link href="/blog/ai-activities-for-class-6-at-home" className="text-teal hover:underline">AI activities for Class 6 at home</Link>
          </p>
        </div>
      </section>

      <section className="section-y bg-muted/30">
        <div className="container-verlin">
          <SectionHeader
            eyebrow="Get started"
            title={SCHOOLS_ONLY ? "Not sure yet?" : "Not sure which course fits?"}
            subtitle={
              SCHOOLS_ONLY
                ? "Start with a free 2-hour session - students and parents can see how we teach first."
                : "Start with a free 2-hour session - we will help you pick the right path."
            }
            className="mb-8"
          />
          <div className="text-center">
            <ButtonLink href="/free-session" size="lg" variant="cta" className="shadow-glow-amber">
              Book Free 2-Hour Session
            </ButtonLink>
            <p className="mt-2 text-xs text-text-muted">
              {SCHOOLS_ONLY ? (
                <>
                  No commitment · Are you a school?{" "}
                  <Link href="/schools" className="text-teal hover:underline">
                    Enquire about workshops
                  </Link>
                </>
              ) : (
                "No commitment · We'll help you choose"
              )}
            </p>
          </div>
        </div>
      </section>

      <SiteExploreLinks section="learn" title="Supporting resources" limit={4} />
    </>
  );
}
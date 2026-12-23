import { BreadcrumbJsonLd } from "@/components/layout/BreadcrumbJsonLd";
import { PageHeader } from "@/components/layout/PageHeader";
import { SiteExploreLinks } from "@/components/layout/SiteExploreLinks";
import { FreeCourseCta } from "@/components/free-course/FreeCourseCta";
import { FaqPageJsonLd } from "@/components/seo/FaqPageJsonLd";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import {
  FREE_COURSE,
  FREE_COURSE_LESSONS,
  FREE_COURSE_PATH,
  getLessonPath,
} from "@/lib/free-course/data";
import {
  CITY_PAGE_LINKS,
  FREE_COURSE_ENGLISH_PLAYLIST,
  FREE_COURSE_HINDI_PLAYLIST,
  FREE_COURSE_LESSON_1_VIDEO_ID,
} from "@/lib/free-course/playlists";
import { LazyYouTube } from "@/components/free-course/LazyYouTube";
import { createMetadata, SITE_ORIGIN } from "@/lib/seo";
import { ArrowRight, BookOpenCheck, CheckCircle2, Clock, ListChecks } from "lucide-react";
import Link from "next/link";
import { RecentParentGuides } from "@/components/sections/RecentParentGuides";

export const metadata = createMetadata({
  title: FREE_COURSE.metaTitle,
  description: FREE_COURSE.metaDescription,
  keywords: FREE_COURSE.keywords,
  path: FREE_COURSE_PATH,
  generatedOgImage: true,
});

export default function FreeCoursePage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Learn", href: "/resources" },
    { label: "Free AI Course" },
  ];

  const courseJsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: FREE_COURSE.title,
    description: FREE_COURSE.metaDescription,
    url: `${SITE_ORIGIN}${FREE_COURSE_PATH}`,
    inLanguage: "en-IN",
    isAccessibleForFree: true,
    educationalLevel: "Classes 6-12",
    provider: {
      "@type": "EducationalOrganization",
      name: "Verlin Labs",
      url: SITE_ORIGIN,
    },
    offers: { "@type": "Offer", price: "0", priceCurrency: "INR", category: "Free" },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "Online",
      courseWorkload: "PT2H30M",
    },
    hasPart: FREE_COURSE_LESSONS.map((lesson) => ({
      "@type": "LearningResource",
      name: lesson.title,
      url: `${SITE_ORIGIN}${getLessonPath(lesson.slug)}`,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd) }} />
      <FaqPageJsonLd items={FREE_COURSE.faqs} path={FREE_COURSE_PATH} />
      <BreadcrumbJsonLd items={breadcrumbs} currentPath={FREE_COURSE_PATH} />
      <PageHeader
        breadcrumbs={breadcrumbs}
        eyebrow="Free course"
        title="Free AI Course for School Students: AI Basics for Classes 6–12"
        subtitle={FREE_COURSE.subtitle}
        image="/images/audience-students-hero-v3.jpg"
        imageAlt="Three Indian school students in uniform learning AI together on a laptop, surrounded by friendly AI icons"
        compact
      />

      <section className="section-y">
        <div className="container-verlin !max-w-5xl space-y-14">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-lg leading-relaxed text-text-secondary">
              Most AI lessons for kids are lists of apps that are out of date in a few months. This
              free course teaches something that lasts: simple mental models for how AI actually
              works, so students can understand and question any AI tool they meet.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link href={getLessonPath(FREE_COURSE_LESSONS[0]!.slug)}>
                <Button size="lg">Start Lesson 1</Button>
              </Link>
              <Link href="/free-session#book" data-free-course-cta="book-free-session">
                <Button variant="cta" size="lg">
                  Book the free 2-hour live session
                </Button>
              </Link>
            </div>
          </div>

          <div>
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-2xl font-semibold text-foreground">Watch the free course on YouTube</h2>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                Parents: this free course is a simple way to see how we teach before booking a live
                session. All lessons are available in English, and there is also a Hindi playlist.
                Live sessions can be in English or Hindi/Hinglish.
              </p>
            </div>
            <div className="mt-6 grid items-start gap-5 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
              <LazyYouTube youtubeId={FREE_COURSE_LESSON_1_VIDEO_ID} title="Lesson 1: What Is AI? (Free AI Basics Course)" />
              <div className="grid gap-4">
                <Card className="p-5">
                  <h3 className="font-semibold text-foreground">English playlist</h3>
                  <p className="mt-1 text-sm text-text-secondary">All 8 lessons, in English.</p>
                  <a
                    href={FREE_COURSE_ENGLISH_PLAYLIST}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex text-sm font-medium text-teal hover:underline"
                  >
                    Watch the complete English playlist →
                  </a>
                </Card>
                <Card className="p-5">
                  <h3 className="font-semibold text-foreground">Hindi playlist · हिन्दी में भी</h3>
                  <p className="mt-1 text-sm text-text-secondary">Also in Hindi, for families who prefer Hindi.</p>
                  <a
                    href={FREE_COURSE_HINDI_PLAYLIST}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex text-sm font-medium text-teal hover:underline"
                  >
                    Watch the Hindi playlist →
                  </a>
                </Card>
              </div>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            {[
              { icon: Clock, title: "Short lessons", detail: FREE_COURSE.lessonMinutes },
              { icon: ListChecks, title: "Learn by doing", detail: "A hands-on activity, a worksheet and 3 quick-check questions in every lesson." },
              { icon: BookOpenCheck, title: "For school life", detail: "Examples from cricket, tiffin time and exam revision - safe and age-appropriate." },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.title} className="p-6 text-center">
                  <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-accent-teal/10 text-accent-teal">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="mt-4 font-semibold text-foreground">{item.title}</h2>
                  <p className="mt-1 text-sm leading-relaxed text-text-secondary">{item.detail}</p>
                </Card>
              );
            })}
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-foreground">The eight lessons</h2>
            <p className="mt-2 text-sm text-text-secondary">
              Best taken in order, one lesson a day or one a week. Who it is for: {FREE_COURSE.audience}.
            </p>
            <ol className="mt-6 grid gap-4">
              {FREE_COURSE_LESSONS.map((lesson) => (
                <li key={lesson.slug}>
                  <Link href={getLessonPath(lesson.slug)} className="block">
                    <Card hover className="p-6">
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div className="max-w-2xl">
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge variant="outline">Lesson {lesson.number}</Badge>
                            <span className="text-xs text-text-secondary">{lesson.minutes} min read</span>
                          </div>
                          <h3 className="mt-2 text-lg font-semibold text-foreground">{lesson.title}</h3>
                          <p className="mt-1 text-sm leading-relaxed text-text-secondary">{lesson.summary}</p>
                          <p className="mt-2 text-xs font-medium uppercase tracking-wide text-accent-teal">
                            Mental model: {lesson.model}
                          </p>
                        </div>
                        <ArrowRight className="hidden h-5 w-5 shrink-0 text-text-secondary sm:block" aria-hidden />
                      </div>
                    </Card>
                  </Link>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-foreground">What students will be able to do</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                "Explain AI as a pattern-finding machine in their own words",
                "Understand how machines learn from examples",
                "Describe how chatbots like ChatGPT predict words",
                "Write clearer prompts using a simple four-question method",
                "Spot hallucinations and bias, and fact-check with the 3S habit",
                "Use AI safely and honestly for school work",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl border border-border bg-muted/30 px-4 py-3 text-sm text-text-secondary"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-teal" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <FreeCourseCta />

          <p className="text-center text-sm text-text-secondary">
            AI classes for families in{" "}
            {CITY_PAGE_LINKS.map((c, i) => (
              <span key={c.href}>
                {i > 0 && " · "}
                <Link href={c.href} className="text-teal hover:underline">{c.city}</Link>
              </span>
            ))}
            {" · "}
            <Link href="/for-parents" className="text-teal hover:underline">For Parents</Link>
          </p>

          <RecentParentGuides marker="t30-free-course" heading="Guides for parents and students" />

          <div>
            <h2 className="text-2xl font-semibold text-foreground">Frequently asked questions</h2>
            <div className="mt-6 space-y-3">
              {FREE_COURSE.faqs.map((faq) => (
                <details key={faq.question} className="group rounded-xl border border-border bg-muted/20 px-5 py-4">
                  <summary className="cursor-pointer list-none font-medium text-foreground">
                    {faq.question}
                  </summary>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
      <SiteExploreLinks section="programs" />
    </>
  );
}

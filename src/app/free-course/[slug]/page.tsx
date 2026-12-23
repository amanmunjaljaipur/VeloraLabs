import { BreadcrumbJsonLd } from "@/components/layout/BreadcrumbJsonLd";
import { PageHeader } from "@/components/layout/PageHeader";
import { FreeCourseCta } from "@/components/free-course/FreeCourseCta";
import { LessonVideo } from "@/components/free-course/LessonVideo";
import {
  FREE_COURSE_ENGLISH_PLAYLIST,
  FREE_COURSE_HINDI_PLAYLIST,
} from "@/lib/free-course/playlists";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PrintButton } from "@/components/ui/PrintButton";
import { ShareButtons } from "@/components/sections/ShareButtons";
import { buildFaqPageJsonLd } from "@/lib/faq-schema";
import {
  FREE_COURSE,
  FREE_COURSE_LESSONS,
  FREE_COURSE_PATH,
  getAdjacentLessons,
  getFreeCourseLesson,
  getLessonPath,
  getLessonYouTubeId,
  FREE_SESSION_BOOKING_HREF,
} from "@/lib/free-course/data";
import { createMetadata, SITE_ORIGIN } from "@/lib/seo";
import { ArrowLeft, ArrowRight, Lightbulb, Pencil, Users } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamicParams = false;

/** T28: parent-facing FAQ for the study-smarter lesson only. Shown on the page and as FAQPage JSON-LD. */
const STUDY_SMARTER_FAQ = [
  {
    question: "Can students use AI to study without cheating?",
    answer:
      "Yes. It depends on how the AI is used. Asking AI to quiz you, explain a topic step by step or give a hint, and then doing the work yourself, is studying. Copying an AI-written answer and handing it in as your own is cheating. Always follow your school's rules on AI first.",
  },
  {
    question: "Is AI safe for homework?",
    answer:
      "AI can be a helpful homework partner when students follow a few habits: never share personal details such as full name, school, phone number or address; check facts against the textbook or class notes; and keep a parent or teacher involved, especially for younger students. Our parent guide and safety checklist explain this in more detail.",
  },
  {
    question: "How can my child use AI to revise for exams?",
    answer:
      "Ask the AI to quiz them one question at a time, explain tricky ideas in simple words, or give hints instead of answers. Afterwards, they close the screen and try a similar question on their own. If they can explain the topic to a parent or sibling, they have really understood it.",
  },
  {
    question: "How can parents help their child study with AI?",
    answer:
      "Sit with your child for a short session now and then, ask what the AI told them, and ask them to explain it back in their own words. Agree on simple rules together, such as using AI to learn and not to copy. A free live session with a Verlin Labs trainer is a good way to see these habits in action.",
  },
];

export function generateStaticParams() {
  return FREE_COURSE_LESSONS.map((lesson) => ({ slug: lesson.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const lesson = getFreeCourseLesson(slug);
  if (!lesson) return {};
  return createMetadata({
    title: lesson.metaTitle,
    // T1 CTR fix: keep the study-smarter title within ~60 chars (no brand suffix).
    absoluteTitle: lesson.slug === "study-smarter-with-ai",
    description: lesson.metaDescription,
    keywords: [...lesson.keywords, ...FREE_COURSE.keywords.slice(0, 2)],
    path: getLessonPath(lesson.slug),
    image: "/images/audience-students-hero-v3.jpg",
  });
}

export default async function FreeCourseLessonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lesson = getFreeCourseLesson(slug);
  if (!lesson) notFound();

  const { previous, next } = getAdjacentLessons(lesson.slug);
  const youtubeId = getLessonYouTubeId(lesson.slug);
  const path = getLessonPath(lesson.slug);
  const total = FREE_COURSE_LESSONS.length;

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Free AI Course", href: FREE_COURSE_PATH },
    { label: `Lesson ${lesson.number}` },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: lesson.title,
    description: lesson.metaDescription,
    url: `${SITE_ORIGIN}${path}`,
    inLanguage: "en-IN",
    isAccessibleForFree: true,
    learningResourceType: "Lesson",
    educationalLevel: "Classes 6-12",
    teaches: lesson.objectives,
    timeRequired: `PT${lesson.minutes + lesson.activity.minutes}M`,
    position: lesson.number,
    isPartOf: { "@type": "Course", name: FREE_COURSE.title, url: `${SITE_ORIGIN}${FREE_COURSE_PATH}` },
    provider: { "@type": "EducationalOrganization", name: "Verlin Labs", url: SITE_ORIGIN },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <BreadcrumbJsonLd items={breadcrumbs} currentPath={path} />
      <PageHeader
        breadcrumbs={breadcrumbs}
        eyebrow={`Free AI course · Lesson ${lesson.number} of ${total}`}
        title={lesson.title}
        subtitle={lesson.summary}
        compact
      />

      <section className="section-y">
        <div className="container-verlin !max-w-3xl space-y-12">
          <div data-vl40="t17-lesson-share-top" className="print:hidden">
            <ShareButtons url={path} title={`Lesson ${lesson.number}: ${lesson.title} | Verlin Labs Free AI Course`} />
          </div>

          <div className="flex flex-wrap items-center gap-2 text-sm text-text-secondary">
            <Badge variant="outline">{lesson.minutes} min read</Badge>
            <Badge variant="outline">{lesson.activity.minutes} min activity</Badge>
            <Badge variant="outline">3 quick checks</Badge>
          </div>

          <LessonVideo youtubeId={youtubeId} title={lesson.title} />

          <p className="-mt-8 flex flex-wrap gap-x-4 gap-y-1 text-sm text-text-secondary">
            <span>Full course on YouTube:</span>
            <a href={FREE_COURSE_ENGLISH_PLAYLIST} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">
              English playlist
            </a>
            <a href={FREE_COURSE_HINDI_PLAYLIST} target="_blank" rel="noopener noreferrer" className="text-teal hover:underline">
              Hindi playlist
            </a>
          </p>

          {lesson.slug === "study-smarter-with-ai" ? (
            <aside
              aria-labelledby="parent-tip-heading"
              data-t28="parent-tip"
              className="rounded-xl border border-accent-teal/30 bg-accent-teal/5 p-5 sm:p-6"
            >
              <div className="flex items-center gap-2 text-accent-teal">
                <Users className="h-5 w-5" aria-hidden />
                <h2 id="parent-tip-heading" className="text-sm font-semibold uppercase tracking-wider">
                  Parent tip
                </h2>
              </div>
              <p className="mt-2 leading-relaxed text-foreground">
                Worried your child might use AI to copy homework? This lesson shows students how to use AI as a
                tutor: to quiz themselves, get simple explanations and take hints, while doing the thinking
                themselves. In our free 2-hour live session, a trainer shows these habits step by step, and
                parents are welcome to see how it works.
              </p>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link href={FREE_SESSION_BOOKING_HREF} data-t28="parent-tip-cta" className="w-full sm:w-auto">
                  <Button size="lg" variant="cta" className="w-full sm:w-auto">
                    Book the free 2-hour session
                  </Button>
                </Link>
                <Link href={FREE_COURSE_PATH} className="text-sm font-medium text-teal hover:underline">
                  See all 8 free AI lessons
                </Link>
              </div>
            </aside>
          ) : null}

          <Card className="p-6">
            <h2 className="text-lg font-semibold text-foreground">By the end of this lesson you can</h2>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-text-secondary">
              {lesson.objectives.map((objective) => (
                <li key={objective}>{objective}</li>
              ))}
            </ul>
          </Card>

          <article className="space-y-10">
            {lesson.sections.map((section) => (
              <div key={section.heading}>
                <h2 className="text-2xl font-semibold text-foreground">{section.heading}</h2>
                <div className="mt-3 space-y-4 leading-relaxed text-text-secondary">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {section.bullets ? (
                    <ul className="list-disc space-y-2 pl-5">
                      {section.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
                {section.callout ? (
                  <div className="mt-5 rounded-xl border border-accent-teal/30 bg-accent-teal/5 p-5">
                    <div className="flex items-center gap-2 text-accent-teal">
                      <Lightbulb className="h-5 w-5" aria-hidden />
                      <span className="text-sm font-semibold">{section.callout.title}</span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-foreground">{section.callout.text}</p>
                  </div>
                ) : null}
              </div>
            ))}
          </article>

          <Card className="p-6">
            <h2 className="text-lg font-semibold text-foreground">Key takeaway</h2>
            <p className="mt-2 leading-relaxed text-text-secondary">{lesson.takeaway}</p>
          </Card>

          <div>
            <div className="flex items-center gap-2 text-accent-teal">
              <Pencil className="h-5 w-5" aria-hidden />
              <span className="text-sm font-semibold uppercase tracking-wider">Hands-on activity</span>
            </div>
            <h2 className="mt-2 text-2xl font-semibold text-foreground">{lesson.activity.title}</h2>
            <p className="mt-1 text-sm text-text-secondary">About {lesson.activity.minutes} minutes</p>
            <p className="mt-4 text-sm font-semibold text-foreground">You will need</p>
            <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-text-secondary">
              {lesson.activity.materials.map((material) => (
                <li key={material}>{material}</li>
              ))}
            </ul>
            <p className="mt-4 text-sm font-semibold text-foreground">Steps</p>
            <ol className="mt-1 list-decimal space-y-2 pl-5 text-text-secondary">
              {lesson.activity.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <p className="mt-4 rounded-xl bg-muted/40 p-4 text-sm text-text-secondary">
              <span className="font-semibold text-foreground">Think about it: </span>
              {lesson.activity.reflect}
            </p>
          </div>

          <Card className="p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-semibold text-foreground">{lesson.worksheet.title}</h2>
              <PrintButton label="Print worksheet" />
            </div>
            <p className="mt-1 text-sm text-text-secondary">
              Copy these into your notebook, or print this page and write on it.
            </p>
            <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm leading-relaxed text-text-secondary">
              {lesson.worksheet.prompts.map((prompt) => (
                <li key={prompt}>{prompt}</li>
              ))}
            </ol>
          </Card>

          <div>
            <h2 className="text-2xl font-semibold text-foreground">Quick check: 3 questions</h2>
            <p className="mt-1 text-sm text-text-secondary">
              Think of your answer first, then open each question to see the answer.
            </p>
            <div className="mt-5 space-y-4">
              {lesson.quickCheck.map((item, index) => (
                <details key={item.question} className="rounded-xl border border-border bg-muted/20 px-5 py-4">
                  <summary className="cursor-pointer list-none font-medium text-foreground">
                    {index + 1}. {item.question}
                  </summary>
                  <ul className="mt-3 space-y-1.5 text-sm text-text-secondary">
                    {item.options.map((option, optionIndex) => (
                      <li key={option}>
                        {String.fromCharCode(65 + optionIndex)}. {option}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 text-sm">
                    <span className="font-semibold text-accent-teal">
                      Answer: {String.fromCharCode(65 + item.answer)}.
                    </span>{" "}
                    <span className="text-text-secondary">{item.explanation}</span>
                  </p>
                </details>
              ))}
            </div>
          </div>

          {lesson.slug === "study-smarter-with-ai" ? (
            <div data-t28="faq">
              <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                  __html: JSON.stringify(buildFaqPageJsonLd(STUDY_SMARTER_FAQ, path, SITE_ORIGIN)),
                }}
              />
              <h2 className="text-2xl font-semibold text-foreground">Questions parents and students ask</h2>
              <div className="mt-5 space-y-4">
                {STUDY_SMARTER_FAQ.map((item) => (
                  <div key={item.question} className="rounded-xl border border-border bg-muted/20 px-5 py-4">
                    <h3 className="font-medium text-foreground">{item.question}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-text-secondary">{item.answer}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 rounded-xl border border-border p-5">
                <p className="text-sm font-semibold text-foreground">More for parents</p>
                <ul className="mt-2 space-y-1.5 text-sm">
                  <li>
                    <Link href="/blog/is-chatgpt-safe-for-students" className="text-teal hover:underline">
                      Is ChatGPT safe for students? A parent&apos;s guide
                    </Link>
                  </li>
                  <li>
                    <Link href="/resources/ai-safety-checklist-for-parents" className="text-teal hover:underline">
                      AI safety checklist for parents
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          ) : null}

          <div data-vl40="t17-lesson-share-bottom" className="border-t border-border pt-8 print:hidden">
            <p className="text-sm text-text-secondary">Found this lesson useful? Share it with parents or students.</p>
            <ShareButtons
              url={path}
              title={`Lesson ${lesson.number}: ${lesson.title} | Verlin Labs Free AI Course`}
              className="mt-3"
            />
          </div>

          <nav aria-label="Lesson navigation" className="flex flex-col gap-3 sm:flex-row sm:justify-between">
            {previous ? (
              <Link href={getLessonPath(previous.slug)}>
                <Button variant="secondary">
                  <ArrowLeft className="h-4 w-4" /> Lesson {previous.number}: {previous.shortTitle}
                </Button>
              </Link>
            ) : (
              <Link href={FREE_COURSE_PATH}>
                <Button variant="secondary">
                  <ArrowLeft className="h-4 w-4" /> Course overview
                </Button>
              </Link>
            )}
            {next ? (
              <Link href={getLessonPath(next.slug)}>
                <Button>
                  Lesson {next.number}: {next.shortTitle} <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            ) : (
              <Link href={FREE_COURSE_PATH}>
                <Button>
                  Back to course overview <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            )}
          </nav>

          <FreeCourseCta
            title={
              next
                ? "Want to try this live with a trainer?"
                : "You finished the course. What next?"
            }
          />
        </div>
      </section>
    </>
  );
}

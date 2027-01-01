import { ClassGuideLinks } from "@/components/sections/ClassGuidePage";
import { BreadcrumbJsonLd } from "@/components/layout/BreadcrumbJsonLd";
import { PageHeader } from "@/components/layout/PageHeader";
import { LazyYouTube } from "@/components/free-course/LazyYouTube";
import { FaqPageJsonLd } from "@/components/seo/FaqPageJsonLd";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { CITY_CURRICULUM, STUDENT_COURSE_PRICE } from "@/lib/city-pages";
import {
  CITY_PAGE_LINKS,
  FREE_COURSE_ENGLISH_PLAYLIST,
  FREE_COURSE_HINDI_PLAYLIST,
  FREE_COURSE_LESSON_1_VIDEO_ID,
} from "@/lib/free-course/playlists";
import { createMetadata, SITE_ORIGIN } from "@/lib/seo";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { RecentParentGuides } from "@/components/sections/RecentParentGuides";
import { WeeklyParentProgressUpdates } from "@/components/sections/WeeklyParentProgressUpdates";

const PATH = "/for-parents";
const linkClass = "text-teal hover:underline";

export const metadata = createMetadata({
  title: "AI for Kids: A Parent's Guide for Classes 6–12",
  description:
    "Is AI safe for my child? A parent's guide to AI for Classes 6–12: safety, homework honesty, school readiness, English & Hindi sessions, ₹2,999 fee, free demo.",
  keywords: [
    "AI for kids parents guide",
    "is AI safe for my child",
    "AI classes for students parents",
    "ChatGPT safety for kids",
    "AI course for Class 6 to 12",
  ],
  path: PATH,
  generatedOgImage: true,
  absoluteTitle: true,
});

const concerns = [
  {
    title: "Is AI safe for my child?",
    text: "It can be, when a child understands what the tool is and the family has a few clear rules. We teach privacy basics, what never to share, and when to trust - and not trust - AI answers.",
    href: "/blog/is-chatgpt-safe-for-students",
    linkLabel: "Read: Is ChatGPT safe for students?",
  },
  {
    title: "Will AI do my child's homework?",
    text: "Our lessons show AI as a tutor, not an answer machine: asking for hints, explanations and practice quizzes, then checking the work yourself. Honesty is part of every lesson.",
    href: "/free-course/study-smarter-with-ai",
    linkLabel: "See the Study Smarter lesson",
  },
  {
    title: "Is my child ready for school AI topics?",
    text: "CBSE introduced a Computational Thinking and AI curriculum for Classes 3–8 from 2026–27. Our lessons build the same foundations - patterns, clear steps, and responsible tool use - alongside school.",
    href: "/schools#cbse-ct-ai",
    linkLabel: "See how we map to CBSE CT & AI",
  },
  {
    title: "Can we learn in Hindi?",
    text: "Yes. The free AI Basics course has video playlists in English and Hindi, and live sessions can be in English or Hindi/Hinglish.",
    href: FREE_COURSE_HINDI_PLAYLIST,
    linkLabel: "Watch the Hindi playlist",
  },
  {
    title: "What does it cost?",
    text: `The free live session and the free AI Basics course cost nothing. The 8-day live online AI Explorers program for Classes 6–12 is ${STUDENT_COURSE_PRICE}, with no hidden fees.`,
    href: "/courses/students",
    linkLabel: "See the student program",
  },
  {
    title: "Can we try before paying?",
    text: "Yes. Book a free 2-hour live online session on a weekday morning, 7–10 AM IST. Parents are welcome to join, watch how we teach and ask questions.",
    href: "/free-session#book",
    linkLabel: "Book the free live session",
  },
];

const faqs = [
  {
    question: "What age is Verlin Labs for?",
    answer:
      "School students in Classes 6–12, from CBSE, ICSE and State Board schools, and their parents. The free AI Basics course is written for Classes 6–12.",
  },
  {
    question: "Does my child need coding experience?",
    answer:
      "No. Lessons start from everyday examples like YouTube recommendations and phone autocorrect, and any project work is done by describing ideas in plain English.",
  },
  {
    question: "Are classes online?",
    answer:
      "Yes, classes are live and online, so families in Pune, Ahmedabad, Jaipur and anywhere in India can join from home. In-school AI literacy workshops start from February 2027.",
  },
  {
    question: "How much does the live course cost?",
    answer: `The 8-day live online AI Explorers program for Classes 6–12 costs ${STUDENT_COURSE_PRICE}. You can join a free live session first.`,
  },
  {
    question: "How do I keep my child safe with AI at home?",
    answer:
      "Set a few simple house rules: no personal details shared with AI tools, AI helps but does not do the homework, and check important facts. Our free printable AI safety checklist for parents has more.",
  },
];

export default function ForParentsPage() {
  const breadcrumbs = [{ label: "Home", href: "/" }, { label: "For Parents" }];
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "Verlin Labs",
    url: SITE_ORIGIN,
    description:
      "Live online AI classes for school students in Classes 6–12 and guidance for their parents.",
    areaServed: [
      { "@type": "City", name: "Pune" },
      { "@type": "City", name: "Ahmedabad" },
      { "@type": "City", name: "Jaipur" },
      { "@type": "Country", name: "India" },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      <FaqPageJsonLd items={faqs} path={PATH} />
      <BreadcrumbJsonLd items={breadcrumbs} currentPath={PATH} />
      <PageHeader
        breadcrumbs={breadcrumbs}
        eyebrow="For parents"
        title="AI for Your Child: A Parent's Guide"
        subtitle="Clear, safety-first answers for parents of Classes 6–12 students - and a free live session to try before you decide"
        image="/images/audience-students-hero-v3.jpg"
        imageAlt="Three Indian school students in uniform learning AI together on a laptop, surrounded by friendly AI icons"
        compact
      />

      <section className="section-y">
        <div className="container-verlin !max-w-5xl space-y-14">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div className="space-y-4">
              <p className="text-lg leading-relaxed text-text-secondary">
                Your child already meets AI every day - in search results, video recommendations and
                chatbots. Verlin Labs helps students in Classes 6–12 understand how AI works, question
                it, and use it safely and honestly, through live online classes and a free course.
              </p>
              <p className="leading-relaxed text-text-secondary">
                Watch Lesson 1 with your child to see how we explain AI in simple, everyday examples.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link href="/free-session#book">
                  <Button variant="cta" size="lg">Book a free live session</Button>
                </Link>
                <Link href="/free-course">
                  <Button variant="secondary" size="lg">Free AI course</Button>
                </Link>
              </div>
            </div>
            <LazyYouTube youtubeId={FREE_COURSE_LESSON_1_VIDEO_ID} title="Lesson 1: What Is AI? (Free AI Basics Course)" />
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-foreground">Questions parents ask us first</h2>
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {concerns.map((c) => {
                const external = c.href.startsWith("http");
                return (
                  <Card key={c.title} className="p-6">
                    <h3 className="font-semibold text-foreground">{c.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-text-secondary">{c.text}</p>
                    <p className="mt-3 text-sm">
                      {external ? (
                        <a href={c.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                          {c.linkLabel}
                        </a>
                      ) : (
                        <Link href={c.href} className={linkClass}>{c.linkLabel}</Link>
                      )}
                    </p>
                  </Card>
                );
              })}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-foreground">What students learn, by class</h2>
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

          <div className="grid gap-5 md:grid-cols-2">
            <Card className="p-6">
              <h2 className="text-lg font-semibold text-foreground">Free AI Basics course</h2>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                Eight short lessons with activities and quick checks. Watch on the{" "}
                <Link href="/free-course" className={linkClass}>free course page</Link> or on YouTube:
              </p>
              <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                <a href={FREE_COURSE_ENGLISH_PLAYLIST} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  English playlist
                </a>
                <a href={FREE_COURSE_HINDI_PLAYLIST} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  Hindi playlist
                </a>
              </p>
            </Card>
            <Card className="p-6">
              <h2 className="text-lg font-semibold text-foreground">Printable safety checklist</h2>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                A free, printable{" "}
                <Link href="/resources/ai-safety-checklist-for-parents" className={linkClass}>
                  AI safety checklist for parents
                </Link>{" "}
                to go through with your child at home.
              </p>
            </Card>
          </div>

          <WeeklyParentProgressUpdates />

          <div data-vl41="parent-resources">
            <h2 className="text-2xl font-semibold text-foreground">More guides for parents</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <Link href="/for-parents/how-to-choose-an-ai-class" className="rounded-xl border border-border p-5 hover:border-accent-teal">
                <span className="font-semibold text-foreground">How to choose an AI class for your child</span>
                <span className="mt-1 block text-sm text-text-secondary">
                  A simple checklist to compare any AI class: age fit, live or recorded, safety, projects and trying a free session first.
                </span>
              </Link>
              <Link href="/resources/ai-house-rules-for-parents" data-t33="for-parents-link" className="rounded-xl border border-border p-5 hover:border-accent-teal">
                <span className="font-semibold text-foreground">5 AI house rules for parents</span>
                <span className="mt-1 block text-sm text-text-secondary">
                  A short, mobile-friendly list of AI house rules for Classes 6–12, with a ready message you can forward to other parents on WhatsApp.
                </span>
              </Link>
              <Link href="/safeguarding" className="rounded-xl border border-border p-5 hover:border-accent-teal">
                <span className="font-semibold text-foreground">Safeguarding and children&apos;s data</span>
                <span className="mt-1 block text-sm text-text-secondary">
                  How we keep students safe in live online classes and look after their personal information.
                </span>
              </Link>
            </div>
          </div>

          <div data-t19="class-guides">
            <h2 className="mb-5 text-2xl font-semibold text-foreground">AI courses for Classes 8, 9 and 10</h2>
            <ClassGuideLinks />
            <h3 className="mt-8 text-lg font-semibold text-foreground">Latest free lessons and activities</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-text-secondary">
              <li><Link href="/free-course" className={linkClass}>Free AI Basics course for Classes 6–12</Link></li>
              <li><Link href="/blog/ai-activities-for-class-6-at-home" className={linkClass}>AI activities for Class 6 at home</Link></li>
              <li><Link href="/blog/free-ai-lessons-for-kids-this-week" className={linkClass}>Free AI lessons for kids this week</Link></li>
              <li><Link href="/blog/ai-course-for-class-8-students-parents-guide" className={linkClass}>AI course for Class 8 students: a parent&apos;s guide</Link></li>
            </ul>
          </div>

          <RecentParentGuides marker="t30-for-parents" />

          <div>
            <h2 className="text-2xl font-semibold text-foreground">AI classes near you</h2>
            <p className="mt-2 text-sm text-text-secondary">
              Parent guides for our three focus cities, plus{" "}
              <Link href="/schools" className={linkClass}>AI workshops for schools</Link> from February 2027.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              {CITY_PAGE_LINKS.map((c) => (
                <Link key={c.href} href={c.href}>
                  <Button variant="secondary">AI classes in {c.city}</Button>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-foreground">Parent FAQ</h2>
            <div className="mt-6 space-y-3">
              {faqs.map((faq) => (
                <details key={faq.question} className="rounded-xl border border-border bg-muted/20 px-5 py-4">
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
    </>
  );
}

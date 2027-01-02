import type { AudienceSlug } from "@/lib/content";
import { createMetadata } from "@/lib/seo";
import { SCHOOLS_ONLY, isTrackActive } from "@/lib/tracks";

/** Keyword-rich SERP titles & descriptions - unique per route; descriptions target 150–160 chars. */
const BASE_PAGE_SEO = {
  home: {
    title: "Verlin Labs - Live AI Classes for School Students (Classes 6-12)",
    description:
      "Live online AI classes for school students in Classes 6-12 in India. Start with a free 2-hour session. Mental models, safe supervised practice, and AI workshops for schools.",
    keywords: [
      "AI classes for school students",
      "AI course for school students India",
      "AI for Classes 6-12",
      "AI classes for kids India",
      "AI workshops for schools",
      "AI literacy for schools",
      "free AI session for students",
      "mental models AI",
      "learn AI safely students",
      "Verlin Labs",
    ],
  },
  courses: {
    title: "AI Course for School Students (Classes 6-12) - AI Explorers",
    description:
      "AI Explorers is Verlin Labs' live online AI course for school students in Classes 6-12: 8 days, mental models, safe supervised practice and a final project. ₹2,999.",
    keywords: [
      "AI course for school students",
      "AI course for Class 8",
      "AI course for Class 10",
      "AI classes for kids India",
      "live AI classes for students",
      "AI Explorers",
      "Verlin Labs courses",
    ],
  },
  programs: {
    title: "AI Programs for School Students & Schools",
    description:
      "Verlin Labs programs for school students (Classes 6-12), their parents and schools: a free 2-hour session, the AI Explorers course and AI workshops for schools.",
    keywords: [
      "AI programs for school students",
      "AI workshops for schools India",
      "student AI program",
      "AI literacy school program",
      "Verlin Labs programs",
    ],
  },
  freeSession: {
    title: "Free 2-Hour AI Session for School Students & Parents",
    description:
      "Book a free 2-hour live AI session for students in Classes 6-12 and their parents. Mental models, hands-on exercises, safe supervised practice and Q&A. No credit card.",
    keywords: [
      "free AI session for students",
      "free AI class for school students",
      "free AI workshop India",
      "AI demo class for kids",
      "Verlin Labs free session",
    ],
  },
  students: {
    title: "AI Training for School Students (Classes 6–12)",
    description:
      "AI training for school students at Verlin Labs India - safe tool use, mental models, live sessions, showcase projects, and parent-friendly clarity for Classes 6–12.",
    keywords: [
      "AI training for students",
      "AI course for school students",
      "AI classes for kids India",
      "AI for Classes 6-12",
      "learn AI safely students",
      "student AI program India",
    ],
  },
  engineers: {
    title: "AI Course for School Students (Classes 6-12) - AI Explorers",
    description:
      "AI Explorers is Verlin Labs' live online AI course for school students in Classes 6-12: 8 days, mental models, safe supervised practice and a final project. ₹2,999.",
    keywords: [
      "AI course for school students",
      "AI course for Class 8",
      "AI course for Class 10",
      "AI classes for kids India",
      "live AI classes for students",
      "AI Explorers",
      "Verlin Labs courses",
    ],
  },
  professionals: {
    title: "AI Consultancy for Schools and Businesses",
    description: "AI consultancy from Verlin Labs to help schools and businesses plan how to use AI thoughtfully.",
    keywords: ["AI consultancy", "Verlin Labs"],
  },
  demo: {
    title: "Try It - Interactive Mental Model Demo",
    description:
      "Try Verlin Labs' mental-model approach live - pick a topic and see the clarity-first breakdown we teach in every course, powered by our public API.",
    keywords: [
      "AI mental model demo",
      "try Verlin Labs",
      "interactive AI learning demo",
      "mental model example",
    ],
  },
  docs: {
    title: "Developer Docs - Public API & Integration Guide",
    description:
      "Verlin Labs developer documentation - public read-only API for mental-model content, sample dataset, and integration guide for partners and enterprises.",
    keywords: [
      "Verlin Labs API",
      "AI education API",
      "mental models API",
      "developer documentation",
      "integration guide",
    ],
  },
  caseStudies: {
    title: "Learner Stories - Students & Parents",
    description:
      "Stories from students and parents who learned AI the mental-models way with Verlin Labs.",
    keywords: ["AI learner stories", "student AI course reviews", "Verlin Labs"],
  },
  pricing: {
    title: "Pricing - AI Explorers for School Students",
    description:
      "Verlin Labs pricing: a free 2-hour intro session, the AI Explorers course for school students at ₹2,999, and enquiries for AI workshops for schools.",
    keywords: [
      "AI course price for school students",
      "AI classes fees India",
      "AI course for kids price",
      "Verlin Labs pricing",
    ],
  },
  products: {
    title: "Student Course & School Workshops",
    description:
      "What Verlin Labs offers: a free 2-hour session, the AI Explorers course for school students in Classes 6-12, and AI workshops for schools.",
    keywords: [
      "AI course for school students",
      "AI workshops for schools",
      "student AI program",
      "Verlin Labs",
    ],
  },
  corporate: {
    title: "AI Consultancy for Schools and Businesses",
    description: "AI consultancy from Verlin Labs to help schools and businesses plan how to use AI thoughtfully.",
    keywords: ["AI consultancy", "Verlin Labs"],
  },
  schools: {
    title: "School AI Workshops: Pune, Ahmedabad & Jaipur",
    description:
      "Live, safety-first AI workshops for school students in Classes 6-12 from Verlin Labs - mental models, supervised tool use, and a showcase. Enquire for your school.",
    keywords: [
      "AI workshop for schools India",
      "AI workshop for school students",
      "AI classes for schools Pune",
      "AI literacy for Classes 6-12",
      "school AI training India",
      "Verlin Labs schools",
    ],
  },
  appBuilder: {
    title: "App Builder Lab - Prompt to Production for Students",
    description:
      "Verlin Labs App Builder Lab: turn one product idea into a brief, opinionated stack, and deploy checklist. Student training first - not magic codegen.",
    keywords: [
      "AI app builder for students",
      "AI app building for school students",
      "prompt to product brief",
      "learn to ship software India",
      "AI app builder lab for students",
      "Verlin Labs App Builder",
    ],
  },
  mentalModels: {
    title: "AI Mental Models - Simple Frameworks for Students",
    description:
      "Free AI mental models from Verlin Labs: simple, visual ways to understand how AI works, written for school students, parents and teachers.",
    keywords: ["AI mental models", "mental models for students", "Verlin Labs"],
  },
  library: {
    title: "AI Learning Library for School Students",
    description:
      "Free long-form guides from Verlin Labs that explain how AI works in plain language, for school students, parents and teachers.",
    keywords: ["AI guides for students", "learn AI basics", "Verlin Labs library"],
  },
  blog: {
    title: "AI Blog for School Students, Parents and Teachers",
    description:
      "Plain-language articles from Verlin Labs on how AI works, using AI safely at school, and helping students in Classes 6-12 learn with AI.",
    keywords: ["AI blog for students", "AI for parents", "safe AI for kids", "AI literacy schools", "Verlin Labs blog"],
  },
  testimonials: {
    title: "Student & Parent Testimonials",
    description:
      "What students and parents say about learning AI with Verlin Labs, the live online AI program for school students in Classes 6-12.",
    keywords: ["AI course reviews students", "Verlin Labs testimonials"],
  },
  about: {
    title: "About Verlin Labs - AI Education for School Students",
    description:
      "Verlin Labs is an India-based live online AI education company founded by Aman Munjal. We teach school students how AI works through mental models and supervised practice.",
    keywords: ["about Verlin Labs", "Aman Munjal", "AI education India", "AI for school students"],
  },
  contact: {
    title: "Contact Verlin Labs - Students, Parents & Schools",
    description:
      "Contact Verlin Labs about the free 2-hour session, the student AI course or AI workshops for your school.",
    keywords: ["contact Verlin Labs", "AI workshop for schools enquiry", "AI course enquiry"],
  },
  faq: {
    title: "AI Classes for School Students FAQ - Sessions & Course",
    description:
      "Answers for students and parents: the free 2-hour session, the AI Explorers course for Classes 6-12, safety, schedule and AI workshops for schools.",
    keywords: ["AI classes for students FAQ", "AI course for kids questions", "Verlin Labs FAQ"],
  },
  newsletter: {
    title: "AI Newsletter for Students and Parents",
    description:
      "Subscribe to the Verlin Labs newsletter: weekly mental models and plain-language AI notes for school students, parents and teachers.",
    keywords: ["AI newsletter for parents", "AI newsletter students", "Verlin Labs newsletter"],
  },
  resources: {
    title: "Free AI Resources - Downloads & Toolkits",
    description:
      "Free AI resources from Verlin Labs - session workbooks, mental model cheat sheets, glossaries, and curated tool lists for clarity-first learners in India.",
    keywords: [
      "free AI resources",
      "AI downloads India",
      "AI learning toolkit",
      "mental model cheat sheet",
      "AI glossary PDF",
    ],
  },
  terms: {
    title: "Terms of Service - Verlin Labs Programs",
    description:
      "Verlin Labs terms of service for website use, free AI sessions, and paid AI programs for school students (Classes 6–12), parents and guardians, and school workshops in India.",
    keywords: ["Verlin Labs terms", "AI course terms India"],
  },
  privacy: {
    title: "Privacy Policy - How We Protect Your Data",
    description:
      "Verlin Labs privacy policy - how we collect, use, and protect data when you book sessions, enroll in AI courses, or contact us. Aligned with India DPDP practices.",
    keywords: ["Verlin Labs privacy", "AI course data protection", "DPDP India"],
  },
  refundPolicy: {
    title: "Refund & Cancellation Policy",
    description:
      "Refund and cancellation terms for Verlin Labs free sessions and paid AI programs in INR - rescheduling rules and enrollment policies before you sign up.",
    keywords: ["Verlin Labs refund", "AI course cancellation India"],
  },
  sitemap: {
    title: "Site Map - Browse All Verlin Labs Pages",
    description:
      "Browse every Verlin Labs page: the free session, the student course, AI workshops for schools, the free AI course, guides, legal pages and company info.",
    keywords: ["Verlin Labs sitemap"],
  },
  newsletterWeekly: {
    title: "Weekly AI Roundup - Latest Newsletter Edition",
    description:
      "Read the latest Verlin Labs weekly newsletter: AI news, mental models and plain-language notes for school students, parents and teachers.",
    keywords: ["AI weekly roundup", "Verlin Labs newsletter edition"],
  },
  newsletterArchive: {
    title: "Newsletter Archive - Weekly AI Editions",
    description:
      "Browse every Verlin Labs weekly newsletter edition - clarity-first AI roundups organized by Sunday week in India Standard Time (IST).",
    keywords: ["AI newsletter archive", "weekly AI editions", "Verlin Labs newsletter history"],
  },
  aiForStudents: {
    title: "AI for Students - Classes 6–12 AI Training India",
    description:
      "AI for school students at Verlin Labs India - mental models, safe AI tool use, live sessions, showcase projects, and an 8-day program. Start with a free session.",
    keywords: [
      "AI for students India",
      "AI classes for kids",
      "school student AI training",
      "Classes 6-12 AI course",
      "safe AI learning students",
    ],
  },
  aiForPms: {
    title: "AI Consultancy for Schools and Businesses",
    description: "AI consultancy from Verlin Labs to help schools and businesses plan how to use AI thoughtfully.",
    keywords: ["AI consultancy", "Verlin Labs"],
  },
  aiForEngineers: {
    title: "AI Course for School Students (Classes 6-12) - AI Explorers",
    description:
      "AI Explorers is Verlin Labs' live online AI course for school students in Classes 6-12: 8 days, mental models, safe supervised practice and a final project. ₹2,999.",
    keywords: [
      "AI course for school students",
      "AI course for Class 8",
      "AI course for Class 10",
      "AI classes for kids India",
      "live AI classes for students",
      "AI Explorers",
      "Verlin Labs courses",
    ],
  },
  hubLlmsProductDiscovery: {
    title: "AI Consultancy for Schools and Businesses",
    description: "AI consultancy from Verlin Labs to help schools and businesses plan how to use AI thoughtfully.",
    keywords: ["AI consultancy", "Verlin Labs"],
  },
  hubAiRoadmapPms: {
    title: "AI Consultancy for Schools and Businesses",
    description: "AI consultancy from Verlin Labs to help schools and businesses plan how to use AI thoughtfully.",
    keywords: ["AI consultancy", "Verlin Labs"],
  },
  hubAiSchoolStudents: {
    title: "AI Learning Roadmap for School Students (Classes 6–12)",
    description:
      "How school students learn AI safely in India - mental models, age-appropriate tools, showcase projects, free session, and 8-day Verlin Labs student program.",
    keywords: [
      "AI for school students",
      "AI classes kids India",
      "learn AI safely students",
      "student AI roadmap",
    ],
  },
} as const;


type SeoEntry = { title: string; description: string; keywords: readonly string[] };

/**
 * Schools-only overrides (see src/lib/tracks.ts). Applied on top of BASE_PAGE_SEO while only the
 * student track is active; the original engineer/PM/corporate copy above is untouched.
 */
const SCHOOLS_ONLY_SEO: Partial<Record<keyof typeof BASE_PAGE_SEO, SeoEntry>> = {
  home: {
    title: "Verlin Labs - Live AI Classes for School Students (Classes 6-12)",
    description:
      "Live online AI classes for school students in Classes 6-12 in India. Start with a free 2-hour session. Mental models, safe supervised practice, and AI workshops for schools.",
    keywords: [
      "AI classes for school students",
      "AI course for school students India",
      "AI for Classes 6-12",
      "AI classes for kids India",
      "AI workshops for schools",
      "AI literacy for schools",
      "free AI session for students",
      "mental models AI",
      "learn AI safely students",
      "Verlin Labs",
    ],
  },
  courses: {
    title: "AI Course for School Students (Classes 6-12) - AI Explorers",
    description:
      "AI Explorers is Verlin Labs' live online AI course for school students in Classes 6-12: 8 days, mental models, safe supervised practice and a final project. ₹2,999.",
    keywords: [
      "AI course for school students",
      "AI course for Class 8",
      "AI course for Class 10",
      "AI classes for kids India",
      "live AI classes for students",
      "AI Explorers",
      "Verlin Labs courses",
    ],
  },
  programs: {
    title: "AI Programs for School Students & Schools",
    description:
      "Verlin Labs programs for school students (Classes 6-12), their parents and schools: a free 2-hour session, the AI Explorers course and AI workshops for schools.",
    keywords: [
      "AI programs for school students",
      "AI workshops for schools India",
      "student AI program",
      "AI literacy school program",
      "Verlin Labs programs",
    ],
  },
  freeSession: {
    title: "Free 2-Hour AI Session for School Students & Parents",
    description:
      "Book a free 2-hour live AI session for students in Classes 6-12 and their parents. Mental models, hands-on exercises, safe supervised practice and Q&A. No credit card.",
    keywords: [
      "free AI session for students",
      "free AI class for school students",
      "free AI workshop India",
      "AI demo class for kids",
      "Verlin Labs free session",
    ],
  },
  pricing: {
    title: "Pricing - AI Explorers for School Students",
    description:
      "Verlin Labs pricing: a free 2-hour intro session, the AI Explorers course for school students at ₹2,999, and enquiries for AI workshops for schools.",
    keywords: [
      "AI course price for school students",
      "AI classes fees India",
      "AI course for kids price",
      "Verlin Labs pricing",
    ],
  },
  products: {
    title: "Student Course & School Workshops",
    description:
      "What Verlin Labs offers: a free 2-hour session, the AI Explorers course for school students in Classes 6-12, and AI workshops for schools.",
    keywords: [
      "AI course for school students",
      "AI workshops for schools",
      "student AI program",
      "Verlin Labs",
    ],
  },
  caseStudies: {
    title: "Learner Stories - Students & Parents",
    description:
      "Stories from students and parents who learned AI the mental-models way with Verlin Labs.",
    keywords: ["AI learner stories", "student AI course reviews", "Verlin Labs"],
  },
  testimonials: {
    title: "Student & Parent Testimonials",
    description:
      "What students and parents say about learning AI with Verlin Labs, the live online AI program for school students in Classes 6-12.",
    keywords: ["AI course reviews students", "Verlin Labs testimonials"],
  },
  about: {
    title: "About Verlin Labs - AI Education for School Students",
    description:
      "Verlin Labs is an India-based live online AI education company founded by Aman Munjal. We teach school students how AI works through mental models and supervised practice.",
    keywords: ["about Verlin Labs", "Aman Munjal", "AI education India", "AI for school students"],
  },
  contact: {
    title: "Contact Verlin Labs - Students, Parents & Schools",
    description:
      "Contact Verlin Labs about the free 2-hour session, the student AI course or AI workshops for your school.",
    keywords: ["contact Verlin Labs", "AI workshop for schools enquiry", "AI course enquiry"],
  },
  faq: {
    title: "AI Classes for School Students FAQ - Sessions & Course",
    description:
      "Answers for students and parents: the free 2-hour session, the AI Explorers course for Classes 6-12, safety, schedule and AI workshops for schools.",
    keywords: ["AI classes for students FAQ", "AI course for kids questions", "Verlin Labs FAQ"],
  },
  blog: {
    title: "AI Blog for School Students, Parents and Teachers",
    description:
      "Plain-language articles from Verlin Labs on how AI works, using AI safely at school, and helping students in Classes 6-12 learn with AI.",
    keywords: ["AI blog for students", "AI for parents", "safe AI for kids", "AI literacy schools", "Verlin Labs blog"],
  },
  library: {
    title: "AI Learning Library for School Students",
    description:
      "Free long-form guides from Verlin Labs that explain how AI works in plain language, for school students, parents and teachers.",
    keywords: ["AI guides for students", "learn AI basics", "Verlin Labs library"],
  },
  mentalModels: {
    title: "AI Mental Models - Simple Frameworks for Students",
    description:
      "Free AI mental models from Verlin Labs: simple, visual ways to understand how AI works, written for school students, parents and teachers.",
    keywords: ["AI mental models", "mental models for students", "Verlin Labs"],
  },
  newsletter: {
    title: "AI Newsletter for Students and Parents",
    description:
      "Subscribe to the Verlin Labs newsletter: weekly mental models and plain-language AI notes for school students, parents and teachers.",
    keywords: ["AI newsletter for parents", "AI newsletter students", "Verlin Labs newsletter"],
  },
  newsletterWeekly: {
    title: "Weekly AI Roundup - Latest Newsletter Edition",
    description:
      "Read the latest Verlin Labs weekly newsletter: AI news, mental models and plain-language notes for school students, parents and teachers.",
    keywords: ["AI weekly roundup", "Verlin Labs newsletter edition"],
  },
  sitemap: {
    title: "Site Map - Browse All Verlin Labs Pages",
    description:
      "Browse every Verlin Labs page: the free session, the student course, AI workshops for schools, the free AI course, guides, legal pages and company info.",
    keywords: ["Verlin Labs sitemap"],
  },
};

/** Keys whose pages belong to a switched-off track: these get noindex (and redirect, see next.config.ts). */
const TRACK_OF_KEY: Partial<Record<keyof typeof BASE_PAGE_SEO, "engineers" | "professionals" | "corporate">> = {
  engineers: "engineers",
  aiForEngineers: "engineers",
  professionals: "professionals",
  aiForPms: "professionals",
  hubLlmsProductDiscovery: "professionals",
  hubAiRoadmapPms: "professionals",
  corporate: "corporate",
};

export const PAGE_SEO: typeof BASE_PAGE_SEO = SCHOOLS_ONLY
  ? ({ ...BASE_PAGE_SEO, ...SCHOOLS_ONLY_SEO } as unknown as typeof BASE_PAGE_SEO)
  : BASE_PAGE_SEO;

export function isKeyHidden(key: keyof typeof BASE_PAGE_SEO): boolean {
  const track = TRACK_OF_KEY[key];
  return track ? !isTrackActive(track) : false;
}

const COURSE_SEO: Record<AudienceSlug, (typeof PAGE_SEO)[keyof typeof PAGE_SEO]> = {
  students: PAGE_SEO.students,
  engineers: PAGE_SEO.engineers,
  professionals: PAGE_SEO.professionals,
};

export function homeMetadata() {
  return createMetadata({
    title: PAGE_SEO.home.title,
    description: PAGE_SEO.home.description,
    keywords: PAGE_SEO.home.keywords,
    path: "/",
    image: "/images/brand-hero-clarity.jpg",
    absoluteTitle: true,
  });
}

export function courseTrackMetadata(slug: AudienceSlug, image: string) {
  const seo = COURSE_SEO[slug];
  return createMetadata({
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    path: `/courses/${slug}`,
    image,
    noIndex: !isTrackActive(slug),
  });
}

export function staticPageMetadata(
  key: keyof typeof PAGE_SEO,
  path: string,
  image?: string,
  generatedOgImage = false
) {
  const seo = PAGE_SEO[key];
  return createMetadata({
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    path,
    image,
    generatedOgImage,
    noIndex: isKeyHidden(key),
  });
}

export function noIndexMetadata(title: string, description: string, path: string) {
  return createMetadata({
    title,
    description,
    path,
    noIndex: true,
  });
}
import type { AudienceSlug } from "@/lib/content";
import { createMetadata } from "@/lib/seo";
import { SCHOOLS_ONLY, isTrackActive } from "@/lib/tracks";

/** Keyword-rich SERP titles & descriptions - unique per route; descriptions target 150–160 chars. */
const BASE_PAGE_SEO = {
  home: {
    title: "Verlin Labs - AI Training & Mental Models for Students, Engineers & PMs",
    description:
      "Verlin Labs - live AI training in India with free 2-hour sessions, mental models, LLM courses, and hands-on programs for school students, college engineers, and product managers.",
    keywords: [
      "AI training India",
      "AI course India",
      "AI classes for students",
      "AI training for engineers",
      "AI training for product managers",
      "mental models AI",
      "learn AI online India",
      "LLM course India",
      "free AI workshop",
      "Verlin Labs",
      "AI education platform India",
      "hands-on AI programs",
    ],
  },
  courses: {
    title: "AI Courses for Students, Engineers & Product Managers",
    description:
      "Compare Verlin Labs AI courses - live sessions, mental models, capstone demo day, and INR pricing for school students, college engineers, and product managers in India.",
    keywords: [
      "AI courses India",
      "AI learning tracks",
      "AI course for students",
      "AI course for engineers",
      "AI course for PMs",
      "live AI classes",
      "Verlin Labs courses",
    ],
  },
  programs: {
    title: "AI Programs & Live Learning Tracks",
    description:
      "Explore Verlin Labs AI programs - free intro session, student/engineer/PM tracks, corporate workshops, mental models, and demo-day capstones across India.",
    keywords: [
      "AI programs India",
      "AI workshops India",
      "live AI training",
      "corporate AI literacy",
      "student AI program",
      "engineer AI bootcamp",
      "PM AI program",
      "Verlin Labs programs",
    ],
  },
  freeSession: {
    title: "Free 2-Hour AI Intro Session - Book Live",
    description:
      "Book a free 2-hour live AI intro session at Verlin Labs India - mental models, hands-on exercises, mentor Q&A, and a personalized learning path. No credit card.",
    keywords: [
      "free AI session",
      "free AI workshop India",
      "free AI class online",
      "AI intro session",
      "book AI demo class",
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
    title: "AI Training for College Engineers & CS Students",
    description:
      "AI training for college engineers at Verlin Labs - LLM fundamentals, RAG, portfolio projects, interview prep, and live mental-model sessions for CS students in India.",
    keywords: [
      "AI training for engineers",
      "AI course for CS students",
      "LLM course India",
      "RAG course students",
      "AI portfolio projects",
      "engineer AI bootcamp India",
    ],
  },
  professionals: {
    title: "AI Training for Product Managers",
    description:
      "AI training for product managers at Verlin Labs - evaluate vendors, run AI-assisted discovery, ship MVPs, and lead teams in a 16-day live program with demo day.",
    keywords: [
      "AI training for product managers",
      "AI course for PMs",
      "AI product management training",
      "LLM for product discovery",
      "non-technical PM AI",
      "AI MVP for PMs",
    ],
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
    title: "Case Studies - Learner Stories",
    description:
      "Real Verlin Labs learner stories - how mental-model training changed the way students, engineers, and product managers think about AI.",
    keywords: [
      "Verlin Labs case studies",
      "AI training success stories",
      "learner outcomes",
      "AI education results",
    ],
  },
  pricing: {
    title: "Pricing - Plans for Students, Professionals & Enterprises",
    description:
      "Verlin Labs pricing - a free 2-hour trial session, transparent INR pricing for student, engineer, and product manager tracks, and custom enterprise plans for teams.",
    keywords: [
      "Verlin Labs pricing",
      "AI course pricing India",
      "AI training cost",
      "student AI course price",
      "enterprise AI training pricing",
      "free AI trial session",
    ],
  },
  products: {
    title: "Product Catalog - Courses, Toolkits & Bundles",
    description:
      "Explore Verlin Labs packaged offerings - AI literacy courses, PM and engineer toolkits, and student bundles, each built on our clarity-first mental-model framework.",
    keywords: [
      "AI literacy course",
      "PM AI toolkit",
      "engineer AI toolkit",
      "student AI bundle",
      "Verlin Labs products",
      "AI training packages India",
    ],
  },
  corporate: {
    title: "Corporate AI Literacy Workshops for Teams",
    description:
      "Corporate AI literacy workshops from Verlin Labs India - tailored team training, responsible AI frameworks, live Q&A, hands-on exercises, and manager follow-up resources.",
    keywords: [
      "corporate AI training India",
      "AI workshop for teams",
      "enterprise AI literacy",
      "company AI enablement",
      "leadership AI workshop",
      "Verlin Labs corporate",
    ],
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
    title: "App Builder Lab - Prompt to Production for Students & PMs",
    description:
      "Verlin Labs App Builder Lab: turn one product idea into a brief, opinionated stack, and deploy checklist. Student training first - not magic codegen.",
    keywords: [
      "AI app builder for students",
      "product management AI training",
      "prompt to product brief",
      "learn to ship software India",
      "PM app builder lab",
      "Verlin Labs App Builder",
    ],
  },
  mentalModels: {
    title: "AI Mental Models - Frameworks That Stick",
    description:
      "Free AI mental models from Verlin Labs - visual frameworks for LLMs, transformers, RAG, and complex tech. In-depth guides for students, engineers, and PMs in India.",
    keywords: [
      "AI mental models",
      "learn AI frameworks",
      "understand LLMs",
      "transformer mental model",
      "RAG explained",
      "AI frameworks for beginners",
      "how LLMs work guide",
    ],
  },
  library: {
    title: "AI Learning Library - Long-Form Guides & Articles",
    description:
      "Free AI library from Verlin Labs - long-form guides on product management, LLM fundamentals, RAG, prompt design, and mental models for learners in India.",
    keywords: [
      "how to learn AI for product management",
      "AI guides India",
      "AI articles students",
      "learn AI online",
      "LLM tutorials",
      "AI learning resources",
      "Verlin Labs library",
    ],
  },
  blog: {
    title: "AI Blog - Clarity-First Insights & Updates",
    description:
      "Verlin Labs AI blog - practical mental models, product thinking, engineering explainers, and technology updates for students, engineers, and PMs in India.",
    keywords: [
      "AI blog India",
      "AI insights",
      "technology blog India",
      "mental models blog",
      "AI product thinking",
    ],
  },
  testimonials: {
    title: "Learner Reviews & Testimonials",
    description:
      "Reviews from Verlin Labs learners - students, engineers, PMs, and parents on mental models, live AI sessions, and training programs across India.",
    keywords: [
      "Verlin Labs reviews",
      "AI course testimonials",
      "learner feedback India",
      "AI training reviews",
    ],
  },
  about: {
    title: "About Verlin Labs - Clarity-First AI Education",
    description:
      "About Verlin Labs - clarity-first AI education in India founded by Aman Munjal. Mental models, live sessions, and programs for students, engineers, and PMs.",
    keywords: [
      "about Verlin Labs",
      "Aman Munjal AI educator",
      "AI educator India",
      "clarity-first learning",
      "Verlin Labs founder",
    ],
  },
  contact: {
    title: "Contact Verlin Labs - Sessions & Corporate Programs",
    description:
      "Contact Verlin Labs India for free AI sessions, enrollments, and corporate workshops. Email contact@verlinlabs.com - replies within 24–48 hours on weekdays.",
    keywords: [
      "contact Verlin Labs",
      "book AI session India",
      "corporate AI inquiry",
      "Verlin Labs email",
      "AI training contact",
    ],
  },
  faq: {
    title: "AI Training FAQ - Sessions, Programs & Pricing",
    description:
      "FAQ about Verlin Labs AI training - free sessions, course tracks, INR pricing, enrollment, rescheduling, IST scheduling, and our mental-model teaching approach.",
    keywords: [
      "AI training FAQ",
      "Verlin Labs FAQ",
      "free AI session questions",
      "AI course pricing India",
      "how to enroll Verlin Labs",
    ],
  },
  newsletter: {
    title: "AI Newsletter - Weekly Mental Models & Clarity",
    description:
      "Subscribe to the Verlin Labs newsletter - weekly mental models, AI news roundups, and clarity-first insights for students, engineers, and PMs in India.",
    keywords: [
      "AI newsletter India",
      "weekly AI insights",
      "Verlin Labs newsletter",
      "AI mental models weekly",
    ],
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
      "Browse every Verlin Labs page - AI courses, mental models, library guides, free sessions, corporate workshops, testimonials, legal pages, and company info.",
    keywords: ["Verlin Labs sitemap", "AI training site map"],
  },
  newsletterWeekly: {
    title: "Weekly AI Roundup - Latest Newsletter Edition",
    description:
      "Read the latest Verlin Labs weekly newsletter - curated AI news, mental models, and clarity-first analysis for students, engineers, and PMs in India.",
    keywords: ["AI weekly roundup", "Verlin Labs newsletter edition", "AI news India"],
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
    title: "AI for Product Managers - Training & MVP Building",
    description:
      "AI for product managers at Verlin Labs - evaluate tools, run discovery, ship AI MVPs, and lead teams in a 16-day live program with capstone demo day in India.",
    keywords: [
      "AI for product managers",
      "AI training for PMs India",
      "AI product management course",
      "PM AI MVP",
      "non-technical PM AI roadmap",
    ],
  },
  aiForEngineers: {
    title: "AI for Engineers - LLM Training & Portfolio Projects",
    description:
      "AI for college engineers at Verlin Labs - LLM fundamentals, RAG, portfolio projects, interview prep, and a 10-day live program with mental models in India.",
    keywords: [
      "AI for engineers India",
      "LLM course for students",
      "CS student AI training",
      "RAG projects portfolio",
      "AI interview prep engineers",
    ],
  },
  hubLlmsProductDiscovery: {
    title: "How to Use LLMs for Product Discovery - PM Hub",
    description:
      "How PMs use LLMs for product discovery - interview synthesis, theme clustering, PRDs, and verification habits. Verlin Labs hub with live program links for India.",
    keywords: [
      "LLMs for product discovery",
      "AI product discovery",
      "PM AI workflow",
      "ChatGPT for PMs",
      "AI user research synthesis",
    ],
  },
  hubAiRoadmapPms: {
    title: "AI Roadmap for Non-Technical Product Managers",
    description:
      "AI learning roadmap for non-technical PMs - literacy, vendor evaluation, and MVP shipping without a CS degree. Links to Verlin Labs 16-day PM program in India.",
    keywords: [
      "AI roadmap for PMs",
      "non-technical PM AI",
      "AI training product managers",
      "PM AI literacy path",
    ],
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
import {
  getActiveCourseTracks,
  getActiveLibraryItems,
  getMentalModels,
  getResourceDownloadSlugs,
} from "@/lib/content";
import { listCustomCmsPages } from "@/lib/cms/dynamic-pages";
import { getLiveBuilderSections, readBuilderPageContent } from "@/lib/cms/page-builder-content";
import { isBuilderPageContent } from "@/lib/cms/page-builder-types";
import { readRichPageContent } from "@/lib/cms/rich-content";
import type { MetadataRoute } from "next";
import { FREE_COURSE_LESSONS, getLessonPath } from "@/lib/free-course/data";
import { SITE_ORIGIN } from "@/lib/seo";
import { SCHOOLS_ONLY, TESTIMONIALS_ENABLED, TESTIMONIAL_PAGES, isHiddenTrackPath } from "@/lib/tracks";

export { SITE_ORIGIN };

export type SitemapSectionId = "programs" | "learn" | "company" | "legal" | "account";

export interface SitemapPage {
  href: string;
  label: string;
  title: string;
  description: string;
  section: SitemapSectionId;
  inHeader?: boolean;
  inFooter?: boolean;
  priority?: number;
  changeFrequency?: MetadataRoute.Sitemap[number]["changeFrequency"];
  /**
   * Groups an inHeader page under a header dropdown ("Products" or "Learn")
   * instead of rendering it as a flat top-level link - keeps Product
   * Offerings visually separated from Learning Content in the nav.
   */
  navGroup?: "products" | "learn";
  /**
   * Set to false to keep a page out of the on-page "Explore ..." link cards
   * (SiteExploreLinks). The page stays live and in sitemap.xml.
   */
  inExploreLinks?: boolean;
  /** Optional YYYY-MM-DD date this page's content last changed. */
  lastModified?: string;
  /** Set to false to keep a page out of sitemap.xml. */
  inSitemap?: boolean;
}

export interface SitemapSection {
  id: SitemapSectionId;
  title: string;
  links: SitemapPage[];
}

export interface FooterLinkGroup {
  title: string;
  links: { label: string; href: string }[];
}

const COURSE_TRACK_LABELS: Record<string, string> = {
  students: "School Students Program",
  engineers: "College Engineers Program",
  professionals: "Product Managers Program",
};

/** Canonical site map - single source of truth for nav, footer, HTML sitemap, and XML sitemap. */
const STATIC_PAGES: SitemapPage[] = [
  {
    href: "/",
    label: "Home",
    title: "Verlin Labs",
    description: "Clarity-first AI learning through mental models, live sessions, and hands-on programs.",
    section: "programs",
    priority: 1,
    changeFrequency: "weekly",
  },
  {
    href: "/free-session",
    lastModified: "2026-12-08",
    label: "Free Session",
    title: "Free 2-Hour Session",
    description: "Book a free introductory session and experience clarity-first AI learning live.",
    section: "programs",
    inHeader: true,
    inFooter: true,
    navGroup: "products",
    priority: 0.9,
    changeFrequency: "weekly",
  },
  {
    href: "/docs",
    label: "Docs",
    title: "Developer Docs",
    description: "Public API, sample dataset, and integration guide for developers and enterprises.",
    section: "programs",
    // Developer docs are not part of the learner/parent/school buying journey, so they are
    // kept out of the main navigation and footer. The page stays live and in sitemap.xml.
    inHeader: false,
    inFooter: false,
    inExploreLinks: false,
    priority: 0.6,
    changeFrequency: "monthly",
  },
  {
    href: "/demo",
    label: "Try It",
    title: "Try It - Interactive Demo",
    description: "Pick a topic and see a live mental-model breakdown - no signup required.",
    section: "programs",
    inHeader: true,
    inFooter: true,
    navGroup: "products",
    priority: 0.7,
    changeFrequency: "monthly",
  },
  {
    href: "/pricing",
    label: "Pricing",
    title: "Pricing",
    description:
      "Transparent pricing - a free trial session, per-track pricing for students, engineers, and PMs, and custom enterprise plans.",
    section: "programs",
    inHeader: true,
    inFooter: true,
    navGroup: "products",
    priority: 0.85,
    changeFrequency: "weekly",
  },
  {
    href: "/products",
    label: "Products",
    title: "Product Catalog",
    description:
      "Packaged offerings - AI literacy courses, PM and engineer toolkits, student bundles, and corporate workshops.",
    section: "programs",
    inHeader: true,
    inFooter: true,
    navGroup: "products",
    priority: 0.85,
    changeFrequency: "weekly",
  },
  {
    href: "/programs",
    label: "Programs",
    title: "Programs & Offerings",
    description:
      "Explore Verlin Labs programs - free session, paid learning tracks for students, engineers, and product managers, plus corporate workshops.",
    section: "programs",
    inFooter: true,
    priority: 0.85,
    changeFrequency: "monthly",
  },
  {
    href: "/courses",
    label: "Courses",
    title: "Courses",
    description:
      "Clarity-first learning courses for school students, college engineers, and product managers.",
    section: "programs",
    inHeader: true,
    inFooter: true,
    navGroup: "products",
    priority: 0.85,
    changeFrequency: "weekly",
  },
  {
    href: "/ai-for-students",
    label: "AI for Students",
    title: "AI for School Students",
    description:
      "Dedicated landing page for Classes 6–12 - mental models, safe AI tool use, and live sessions at Verlin Labs.",
    section: "programs",
    inFooter: true,
    priority: 0.82,
    changeFrequency: "monthly",
  },
  {
    href: "/courses/students",
    label: "School Students",
    title: "AI Program for School Students",
    description: "Hands-on AI learning for Classes 6–12 with mental models and live sessions.",
    section: "programs",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  {
    href: "/courses/ai-builders",
    label: "AI Builders (Level 2)",
    title: "AI Builders: Create Real Projects with AI",
    description:
      "Level-2 follow-on course after AI Explorers for Classes 6–12 — 8 project sessions in AI Kid Coding Studio and Teachable Machine.",
    section: "programs",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  {
    href: "/ai-for-engineers",
    label: "AI for Engineers",
    title: "AI for College Engineers",
    description:
      "Dedicated landing page for college engineers - LLM fundamentals, portfolio projects, and interview prep.",
    section: "programs",
    inFooter: true,
    priority: 0.82,
    changeFrequency: "monthly",
  },
  {
    href: "/courses/engineers",
    label: "College Engineers",
    title: "AI Program for College Engineers",
    description: "Build intuition for modern AI systems - from theory to responsible practice.",
    section: "programs",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  {
    href: "/ai-for-pms",
    label: "AI for PMs",
    title: "AI for Product Managers",
    description:
      "Dedicated landing page for product managers - evaluate AI tools, ship MVPs, and lead teams with clarity.",
    section: "programs",
    inFooter: true,
    priority: 0.82,
    changeFrequency: "monthly",
  },
  {
    href: "/courses/professionals",
    label: "Product Managers",
    title: "AI Training for Product Managers",
    description:
      "AI training for product managers - evaluate tools, ship AI-powered MVPs, and lead teams with clarity at Verlin Labs.",
    section: "programs",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  {
    href: "/corporate",
    label: "Corporate Workshops",
    title: "Corporate & Team Workshops",
    description: "Clarity-first AI literacy workshops tailored for teams and organizations.",
    section: "programs",
    inHeader: true,
    inFooter: true,
    navGroup: "products",
    priority: 0.75,
    changeFrequency: "monthly",
  },
  {
    href: "/schools",
    label: "For Schools",
    title: "AI Workshops for Schools",
    description:
      "Live, safety-first AI workshops for school students in Classes 6-12 - enquire for your school.",
    section: "programs",
    inHeader: true,
    inFooter: true,
    navGroup: "products",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  {
    href: "/ai-consultancy",
    lastModified: "2027-01-02",
    label: "AI Consultancy",
    title: "AI Consultancy for Schools and Businesses",
    description:
      "AI consultancy for schools in India and AI consulting for businesses in Pune - book a free 30-minute discovery call.",
    section: "programs",
    inHeader: true,
    inFooter: true,
    navGroup: "products",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  {
    href: "/ai-classes-pune",
    lastModified: "2026-12-19",
    label: "AI Classes in Pune",
    title: "AI Classes in Pune for Class 6–12 Students",
    description:
      "Live online AI classes for Pune school students in Classes 6–12, for parents - free course, free live demo, school workshops from Feb 2027.",
    section: "programs",
    inFooter: true,
    priority: 0.8,
    changeFrequency: "monthly",
  },
  {
    href: "/ai-classes-ahmedabad",
    lastModified: "2026-12-19",
    label: "AI Classes in Ahmedabad",
    title: "AI Classes in Ahmedabad for Class 6–12 Students",
    description:
      "Live online AI classes for Ahmedabad school students in Classes 6–12, for parents - free course in Hindi and English, free live demo.",
    section: "programs",
    inFooter: true,
    priority: 0.8,
    changeFrequency: "monthly",
  },
  {
    href: "/ai-classes-jaipur",
    lastModified: "2026-12-19",
    label: "AI Classes in Jaipur",
    title: "AI Classes in Jaipur for Class 6–12 Students",
    description:
      "Live online AI classes for Jaipur school students in Classes 6–12, for parents - free course in Hindi and English, free live demo.",
    section: "programs",
    inFooter: true,
    priority: 0.8,
    changeFrequency: "monthly",
  },
  {
    href: "/schools/cbse-ct-ai-mapping",
    lastModified: "2026-12-23",
    label: "CBSE CT&AI Mapping",
    title: "CBSE CT&AI Classes 6–8: One-Page Mapping for Teachers",
    description: "Printable mapping of AI workshop modules to CBSE CT&AI curricular goals for Classes 6–8.",
    section: "programs",
    priority: 0.6,
    changeFrequency: "monthly",
  },
  {
    href: "/schools/ncert-class-6",
    lastModified: "2027-01-01",
    label: "Class 6 NCERT Stack",
    title: "Class 6 NCERT Visual Learning & Kid Coding Studio Stack for Schools",
    description:
      "Chapter-by-chapter NCERT Class 6 explainer videos with original diagrams, worked exam questions, and Kid Coding Studio activities for schools.",
    section: "programs",
    priority: 0.7,
    changeFrequency: "weekly",
  },
  {
    href: "/schools/workshop-outline",
    lastModified: "2026-12-23",
    label: "Workshop Outline",
    title: "AI Workshop Outline for Schools",
    description: "Printable one-page outline of AI workshops for Classes 6–12.",
    section: "programs",
    priority: 0.6,
    changeFrequency: "monthly",
  },
  {
    href: "/for-parents",
    lastModified: "2026-12-19",
    label: "For Parents",
    title: "AI for Your Child: A Parent's Guide",
    description:
      "A parent's guide to AI for Classes 6–12: safety, homework honesty, school readiness, fees and a free live demo session.",
    section: "learn",
    inFooter: true,
    priority: 0.8,
    changeFrequency: "monthly",
  },
  {
    href: "/for-parents/how-to-choose-an-ai-class",
    lastModified: "2026-12-23",
    label: "How to Choose an AI Class",
    title: "How to Choose an AI Class for Your Child",
    description: "A neutral checklist for parents of Classes 6-12 students choosing an AI class.",
    section: "learn",
    priority: 0.7,
    changeFrequency: "monthly",
  },
  {
    href: "/ai-course-for-class-8",
    lastModified: "2027-01-01",
    label: "AI Course for Class 8",
    title: "AI Course for Class 8 Students: A Parent's Guide",
    description: "A parent's guide to live online AI learning for Class 8 students, with activities to try at home.",
    section: "programs",
    priority: 0.7,
    changeFrequency: "monthly",
  },
  {
    href: "/ai-course-for-class-9",
    lastModified: "2027-01-01",
    label: "AI Course for Class 9",
    title: "AI Course for Class 9 Students: A Parent's Guide",
    description: "A parent's guide to live online AI learning for Class 9 students, with activities to try at home.",
    section: "programs",
    priority: 0.7,
    changeFrequency: "monthly",
  },
  {
    href: "/ai-course-for-class-10",
    lastModified: "2027-01-01",
    label: "AI Course for Class 10",
    title: "AI Course for Class 10 Students: A Parent's Guide",
    description: "A parent's guide to live online AI learning for Class 10 students, with activities to try at home.",
    section: "programs",
    priority: 0.7,
    changeFrequency: "monthly",
  },
  {
    href: "/resources/ai-house-rules-for-parents",
    lastModified: "2026-12-25",
    label: "5 AI House Rules for Parents",
    title: "5 AI House Rules for Parents: Share on WhatsApp",
    description:
      "Five simple AI house rules for parents of Classes 6-12 students, on one page you can forward on WhatsApp.",
    section: "learn",
    priority: 0.6,
    changeFrequency: "monthly",
  },
  {
    href: "/free-course",
    lastModified: "2026-12-13",
    label: "Free AI Course",
    title: "Free AI Course for School Students (Classes 6-12)",
    description:
      "Eight short, free lessons on how AI works - mental models, activities and quick checks for school students in India.",
    section: "learn",
    inHeader: true,
    inFooter: true,
    navGroup: "learn",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  {
    href: "/library",
    label: "Library",
    title: "Library",
    description: "Articles, guides, and workshops on AI and technology - organized for clarity.",
    section: "learn",
    inHeader: true,
    inFooter: true,
    navGroup: "learn",
    priority: 0.7,
    changeFrequency: "weekly",
  },
  {
    href: "/blog",
    label: "Blog",
    title: "Blog",
    description: "Practical notes and updates from the Verlin Labs team.",
    section: "learn",
    inHeader: true,
    inFooter: true,
    navGroup: "learn",
    priority: 0.65,
    changeFrequency: "weekly",
  },
  {
    href: "/learn/llms-for-product-discovery",
    label: "LLMs for PM Discovery",
    title: "How to Use LLMs for Product Discovery",
    description:
      "Long-tail hub for PMs - LLM workflows for discovery, synthesis, and PRDs linked to Verlin Labs courses.",
    section: "learn",
    priority: 0.7,
    changeFrequency: "monthly",
  },
  {
    href: "/learn/ai-roadmap-for-non-technical-pms",
    label: "AI Roadmap for PMs",
    title: "AI Roadmap for Non-Technical PMs",
    description:
      "Question-based hub - AI literacy and MVP roadmap for product managers without a CS background.",
    section: "learn",
    priority: 0.7,
    changeFrequency: "monthly",
  },
  {
    href: "/learn/ai-for-school-students",
    label: "AI for School Students",
    title: "AI Learning Roadmap for Students",
    description:
      "Hub for Classes 6–12 - safe AI learning, mental models, and links to the Verlin Labs student program.",
    section: "learn",
    priority: 0.7,
    changeFrequency: "monthly",
  },
  {
    href: "/mental-models",
    label: "Mental Models",
    title: "Mental Models",
    description: "Core frameworks for understanding AI and complex technology without jargon.",
    section: "learn",
    inHeader: true,
    inFooter: true,
    navGroup: "learn",
    priority: 0.75,
    changeFrequency: "monthly",
  },
  {
    href: "/resources",
    label: "Resources Hub",
    title: "Resources Hub",
    description: "Library, blog, mental models, downloads, and curated tools for clarity-first learners.",
    section: "learn",
    inHeader: true,
    inFooter: true,
    navGroup: "learn",
    priority: 0.65,
    changeFrequency: "monthly",
  },
  {
    href: "/newsletter",
    label: "Newsletter",
    title: "Newsletter",
    description: "Weekly mental models, frameworks, and clarity-first insights - no noise.",
    section: "learn",
    inFooter: true,
    priority: 0.6,
    changeFrequency: "weekly",
  },
  {
    href: "/newsletter/weekly",
    label: "Weekly Newsletter",
    title: "Weekly Newsletter",
    description: "Verlin Labs weekly clarity-first AI and technology roundup.",
    section: "learn",
    priority: 0.55,
    changeFrequency: "weekly",
  },
  {
    href: "/newsletter/archive",
    label: "Newsletter Archive",
    title: "Newsletter Archive",
    description: "Browse every published Verlin Labs weekly newsletter edition.",
    section: "learn",
    priority: 0.5,
    changeFrequency: "weekly",
  },
  {
    href: "/about",
    lastModified: "2026-12-09",
    label: "About",
    title: "About Verlin Labs",
    description:
      "Founded by Aman Munjal - clarity-first AI education through mental models and live learning.",
    section: "company",
    inHeader: true,
    inFooter: true,
    priority: 0.7,
    changeFrequency: "monthly",
  },
  {
    href: "/faq",
    label: "FAQ",
    title: "FAQ",
    description: "Answers about free sessions, programs, learning experience, teams, and logistics.",
    section: "company",
    inHeader: true,
    inFooter: true,
    priority: 0.65,
    changeFrequency: "monthly",
  },
  {
    href: "/contact",
    label: "Contact",
    title: "Contact",
    description: "Reach Verlin Labs for sessions, corporate programs, partnerships, and questions.",
    section: "company",
    inHeader: true,
    inFooter: true,
    priority: 0.65,
    changeFrequency: "monthly",
  },
  {
    href: "/testimonials",
    label: "Testimonials",
    title: "Testimonials",
    description:
      "What students, engineers, product managers, and parents say about learning with Verlin Labs.",
    section: "company",
    inFooter: true,
    priority: 0.6,
    changeFrequency: "monthly",
  },
  {
    href: "/case-studies",
    label: "Case Studies",
    title: "Case Studies",
    description:
      "Real learner stories - how mental-model training changed the way students, engineers, and PMs think about AI.",
    section: "company",
    inHeader: true,
    inFooter: true,
    navGroup: "learn",
    priority: 0.65,
    changeFrequency: "monthly",
  },
  {
    href: "/terms",
    label: "Terms of Service",
    title: "Terms of Service",
    description: "Terms governing use of Verlin Labs website, sessions, and paid programs.",
    section: "legal",
    inFooter: true,
    priority: 0.3,
    changeFrequency: "yearly",
  },
  {
    href: "/privacy",
    label: "Privacy Policy",
    title: "Privacy Policy",
    description: "How Verlin Labs collects, uses, and protects your personal information.",
    section: "legal",
    inFooter: true,
    priority: 0.3,
    changeFrequency: "yearly",
  },
  {
    href: "/safeguarding",
    lastModified: "2026-12-23",
    label: "Safeguarding",
    title: "Safeguarding and Children's Data",
    description: "How Verlin Labs keeps students safe and handles children's personal data.",
    section: "legal",
    inFooter: true,
    priority: 0.3,
    changeFrequency: "yearly",
  },
  {
    href: "/refund-policy",
    label: "Refund Policy",
    title: "Refund & Cancellation Policy",
    description: "Refund, cancellation, and rescheduling terms for sessions and paid programs.",
    section: "legal",
    inFooter: true,
    priority: 0.3,
    changeFrequency: "yearly",
  },
  {
    href: "/sitemap",
    label: "Sitemap",
    title: "Sitemap",
    description: "Browse all main pages on Verlin Labs.",
    section: "legal",
    inFooter: true,
    priority: 0.2,
    changeFrequency: "monthly",
  },
  {
    href: "/login",
    label: "Sign in",
    title: "Sign in",
    description: "Sign in to your Verlin Labs account.",
    section: "account",
    priority: 0.2,
  },
  {
    href: "/signup",
    label: "Create account",
    title: "Create account",
    description: "Create your Verlin Labs learner account.",
    section: "account",
    priority: 0.2,
  },
];

const FOOTER_SECTION_ORDER: { id: SitemapSectionId; title: string }[] = [
  { id: "programs", title: "Programs" },
  { id: "learn", title: "Learn" },
  { id: "company", title: "Company" },
  { id: "legal", title: "Legal" },
];

const HTML_SITEMAP_SECTIONS: SitemapSectionId[] = [
  "programs",
  "learn",
  "company",
  "account",
  "legal",
];

const HTML_SITEMAP_SECTION_TITLES: Record<SitemapSectionId, string> = {
  programs: "Programs",
  learn: "Learn",
  company: "Company",
  legal: "Legal",
  account: "Account",
};

/**
 * Schools-only tweaks (see src/lib/tracks.ts). Applied on top of STATIC_PAGES while only the student
 * track is active: copy for school visitors, and nav items that do not serve parents/students/schools
 * leave the header and footer (the pages themselves stay live).
 */
const SCHOOLS_ONLY_OVERRIDES: Record<string, Partial<SitemapPage>> = {
  "/": { description: "Live online AI classes for school students in Classes 6-12, with a free 2-hour session and AI workshops for schools." },
  "/pricing": {
    description: "Pricing - a free 2-hour session, the AI Explorers course for school students, and enquiries for school workshops.",
  },
  "/products": {
    inHeader: false,
    inFooter: false,
    inExploreLinks: false,
    description: "What Verlin Labs offers - the free session, the student course and school workshops.",
  },
  // "Programs" repeats the group heading in the footer, so it is left out there.
  "/programs": {
    inFooter: false,
    description: "Verlin Labs programs for school students, their parents and schools.",
  },
  // Same course as "Student Course" (/courses); keep one link per destination in the footer.
  "/ai-for-students": { inFooter: false },
  "/courses": {
    title: "AI Course for School Students",
    label: "Student Course",
    description: "AI Explorers - a live online AI course for school students in Classes 6-12.",
  },
  "/demo": { inHeader: false, inFooter: false, inExploreLinks: false },
  // Developer/enterprise docs are not part of the school-facing site: keep them out of sitemap.xml.
  "/docs": { inSitemap: false },
  "/case-studies": {
    inHeader: false,
    inFooter: false,
    title: "Learner Stories",
    description: "What students and parents say about learning AI with Verlin Labs.",
  },
  "/testimonials": { description: "What students and parents say about learning with Verlin Labs." },
  "/faq": { description: "Answers about the free session, the student course, safety and school workshops." },
  "/contact": { description: "Reach Verlin Labs about the free session, the student course or school workshops." },
};

function courseTrackPages(): SitemapPage[] {
  return getActiveCourseTracks().map(({ slug, course }) => ({
    href: `/courses/${slug}`,
    label: COURSE_TRACK_LABELS[slug] ?? course.title,
    title: course.title,
    description: course.description,
    section: "programs" as const,
    // Schools-only: duplicates "Student Course" (/courses), so it stays out of the footer.
    inFooter: !SCHOOLS_ONLY,
    priority: 0.8,
    changeFrequency: "monthly" as const,
  }));
}

function freeCourseLessonPages(): SitemapPage[] {
  return FREE_COURSE_LESSONS.map((lesson) => ({
    href: getLessonPath(lesson.slug),
    label: `Lesson ${lesson.number}: ${lesson.shortTitle}`,
    title: lesson.title,
    description: lesson.metaDescription,
    section: "learn" as const,
    // Lessons 6-8 changed on 13 Dec (Lessons 7 and 8 added, Lesson 6 no longer the last lesson).
    lastModified: lesson.number >= 6 ? "2026-12-13" : "2026-12-08",
    priority: 0.7,
    changeFrequency: "monthly" as const,
  }));
}

function libraryPages(): SitemapPage[] {
  return getActiveLibraryItems().map((item) => ({
    href: `/library/${item.slug}`,
    label: item.title,
    title: item.title,
    description: item.description ?? item.summary,
    section: "learn" as const,
    priority: 0.55,
    changeFrequency: "monthly" as const,
  }));
}

function mentalModelPages(): SitemapPage[] {
  return getMentalModels().map((model) => ({
    href: `/mental-models/${model.slug}`,
    label: model.name,
    title: model.name,
    description: model.shortDescription,
    section: "learn" as const,
    priority: 0.55,
    changeFrequency: "monthly" as const,
  }));
}

function resourceDownloadPages(): SitemapPage[] {
  return getResourceDownloadSlugs().map((slug) => ({
    href: `/resources/${slug}`,
    label: slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
    title: slug,
    description: "Verlin Labs learner download and reference.",
    section: "learn" as const,
    priority: 0.5,
    changeFrequency: "yearly" as const,
  }));
}

/** Published design-studio / custom CMS pages for XML + HTML sitemaps */
function customCmsPublicPages(): SitemapPage[] {
  return listCustomCmsPages()
    .filter((page) => Boolean(page.publicPath))
    .flatMap((page) => {
      try {
        if (page.editorLayout === "builder") {
          const content = readBuilderPageContent(page.filename);
          if (content.status !== "published" || getLiveBuilderSections(content).length === 0) {
            return [];
          }
          return [
            {
              href: page.publicPath!,
              label: content.title || page.label,
              title: content.title || page.label,
              description: content.seoDescription || content.subtitle || page.description,
              section: "company" as const,
              priority: 0.55,
              changeFrequency: "weekly" as const,
            },
          ];
        }

        const stored = readRichPageContent(page.filename);
        if (isBuilderPageContent(stored)) {
          if (stored.status !== "published" || getLiveBuilderSections(stored).length === 0) {
            return [];
          }
        }

        return [
          {
            href: page.publicPath!,
            label: page.label,
            title: ("title" in stored && stored.title) || page.label,
            description:
              ("seoDescription" in stored && stored.seoDescription) ||
              page.description,
            section: "company" as const,
            priority: 0.55,
            changeFrequency: "weekly" as const,
          },
        ];
      } catch {
        return [];
      }
    });
}

let cachedPages: SitemapPage[] | null = null;

/** Drops pages of switched-off tracks and applies schools-only copy/nav overrides. */
function applyTrackVisibility(pages: SitemapPage[]): SitemapPage[] {
  return pages
    .filter((page) => !isHiddenTrackPath(page.href))
    .filter((page) => TESTIMONIALS_ENABLED || !TESTIMONIAL_PAGES.includes(page.href))
    .map((page) => (SCHOOLS_ONLY && SCHOOLS_ONLY_OVERRIDES[page.href] ? { ...page, ...SCHOOLS_ONLY_OVERRIDES[page.href] } : page));
}

export function getAllSitemapPages(): SitemapPage[] {
  return applyTrackVisibility(getAllSitemapPagesUnfiltered());
}

function getAllSitemapPagesUnfiltered(): SitemapPage[] {
  const pageMap = new Map<string, SitemapPage>();

  if (cachedPages) {
    for (const page of cachedPages) {
      pageMap.set(page.href, page);
    }
  } else {
    for (const page of STATIC_PAGES) {
      pageMap.set(page.href, page);
    }
    for (const page of courseTrackPages()) {
      pageMap.set(page.href, page);
    }
    for (const page of [
      ...freeCourseLessonPages(),
      ...libraryPages(),
      ...mentalModelPages(),
      ...resourceDownloadPages(),
    ]) {
      if (!pageMap.has(page.href)) {
        pageMap.set(page.href, page);
      }
    }
    cachedPages = [...pageMap.values()];
  }

  for (const page of customCmsPublicPages()) {
    if (!pageMap.has(page.href)) {
      pageMap.set(page.href, page);
    }
  }

  return [...pageMap.values()];
}

export function getSitemapPage(href: string): SitemapPage | undefined {
  return getAllSitemapPages().find((page) => page.href === href);
}

export interface HeaderNavLink {
  label: string;
  href: string;
  navGroup?: "products" | "learn";
}

export function getHeaderNavLinks(): HeaderNavLink[] {
  return getAllSitemapPages()
    .filter((page) => page.inHeader)
    .map(({ label, href, navGroup }) => ({ label, href, navGroup }));
}

export function buildFooterLinkGroups(): FooterLinkGroup[] {
  const pages = getAllSitemapPages().filter((page) => page.inFooter);
  const pageMap = new Map(pages.map((page) => [page.href, page]));

  const programsOrder = [
    "/free-session",
    "/programs",
    "/courses",
    "/schools",
    "/ai-consultancy",
    "/ai-classes-pune",
    "/ai-classes-ahmedabad",
    "/ai-classes-jaipur",
    "/ai-for-students",
    "/ai-for-engineers",
    "/ai-for-pms",
    "/courses/students",
    "/courses/ai-builders",
    "/courses/engineers",
    "/courses/professionals",
    "/corporate",
  ];
  const learnOrder = [
    "/free-course",
    "/for-parents",
    "/library",
    "/blog",
    "/mental-models",
    "/resources",
    "/newsletter",
    "/newsletter/archive",
  ];
  const companyOrder = ["/about", "/testimonials", "/faq", "/contact"];
  const legalOrder = ["/terms", "/privacy", "/safeguarding", "/refund-policy", "/sitemap"];

  const orderBySection: Record<SitemapSectionId, string[]> = {
    programs: programsOrder,
    learn: learnOrder,
    company: companyOrder,
    legal: legalOrder,
    account: [],
  };

  return FOOTER_SECTION_ORDER.map(({ id, title }) => ({
    title,
    links: orderBySection[id]
      .map((href) => pageMap.get(href))
      .filter((page): page is SitemapPage => Boolean(page))
      .map(({ label, href }) => ({ label, href })),
  })).filter((group) => group.links.length > 0);
}

export function buildSitemapSections(): SitemapSection[] {
  const pages = getAllSitemapPages().filter((page) => page.inSitemap !== false);
  const accountPages = pages.filter((page) => page.section === "account");

  return HTML_SITEMAP_SECTIONS.map((id) => {
    const sectionPages =
      id === "account"
        ? accountPages
        : pages.filter((page) => page.section === id && page.href !== "/");

    const order =
      id === "programs"
        ? ["/free-session", "/programs", "/courses", "/schools", "/ai-for-students", "/ai-for-engineers", "/ai-for-pms", "/courses/students", "/courses/ai-builders", "/courses/engineers", "/courses/professionals", "/corporate"]
        : id === "learn"
          ? ["/free-course", "/library", "/blog", "/mental-models", "/resources", "/newsletter", "/newsletter/archive"]
          : id === "company"
            ? ["/about", "/testimonials", "/faq", "/contact"]
            : id === "legal"
              ? ["/terms", "/privacy", "/safeguarding", "/refund-policy"]
              : [];

    const pageMap = new Map(sectionPages.map((page) => [page.href, page]));
    const ordered = order
      .map((href) => pageMap.get(href))
      .filter((page): page is SitemapPage => Boolean(page));
    const remainder = sectionPages.filter((page) => !order.includes(page.href));

    return {
      id,
      title: HTML_SITEMAP_SECTION_TITLES[id],
      links: [...ordered, ...remainder],
    };
  }).filter((section) => section.links.length > 0);
}

export function getSitemapSectionLinks(
  section: SitemapSectionId,
  excludeHref?: string
): SitemapPage[] {
  return getAllSitemapPages().filter(
    (page) =>
      page.section === section &&
      page.href !== excludeHref &&
      page.href !== "/" &&
      page.inExploreLinks !== false
  );
}

/** Fixed sitemap date. Update when content changes, never use new Date(). */
export const SITEMAP_CONTENT_REVIEWED = "2026-12-13";

const EXCLUDED_XML_PREFIXES = ["/admin", "/api", "/sessions", "/my-course", "/login", "/signup"];

export function getXmlSitemapEntries(): MetadataRoute.Sitemap {
  return getAllSitemapPages()
    .filter((page) => !EXCLUDED_XML_PREFIXES.some((prefix) => page.href.startsWith(prefix)))
    .filter((page) => page.inSitemap !== false)
    .map((page) => ({
      url: `${SITE_ORIGIN}${page.href === "/" ? "/" : page.href}`,
      lastModified: new Date(page.lastModified ?? SITEMAP_CONTENT_REVIEWED),
      changeFrequency: page.changeFrequency ?? "monthly",
      priority: page.priority ?? 0.5,
    }));
}
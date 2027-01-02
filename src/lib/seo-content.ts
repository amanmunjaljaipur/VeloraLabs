
export interface SeoRichLink {
  href: string;
  label: string;
}

export interface SeoRichBlock {
  title: string;
  paragraphs: string[];
  links?: SeoRichLink[];
}

const HOME_SEO_BLOCK_ALL: SeoRichBlock = {
  title: "AI classes for school students in India - live, safe and mental-model first",
  paragraphs: [
    "Verlin Labs is a live online AI education company in India. We teach school students in Classes 6-12 how AI actually works - using everyday analogies, safe and supervised tool use, and hands-on practice - so they become confident, thoughtful users rather than passive consumers.",
    "Start with a free 2-hour live session for students and parents - no credit card required. If it feels right, the AI Explorers course is an 8-day live program for Classes 6-12 with mini projects and a showcase, priced at ₹2,999. Schools can also enquire about live AI workshops for their students.",
    "We also publish free mental-model guides and blog posts. Whether you are a parent looking for safe ways for your child to learn AI, a teacher or principal exploring AI literacy for your school, or a student who is simply curious, our content aims to be practical and honest about what AI can and cannot do.",
  ],
  links: [
    { href: "/free-session", label: "Book the free 2-hour session" },
    { href: "/courses", label: "AI course for school students" },
    { href: "/schools", label: "AI workshops for schools" },
    { href: "/mental-models", label: "Browse mental models" },
    { href: "/blog", label: "Read the blog" },
    { href: "/faq", label: "FAQ for students and parents" },
  ],
};

const PROGRAMS_SEO_BLOCK_ALL: SeoRichBlock = {
  title: "Verlin Labs AI programs for school students and schools",
  paragraphs: [
    "Verlin Labs runs live AI programs in India for school students in Classes 6-12: a free 2-hour introductory session, the 8-day AI Explorers course, and AI workshops that schools can arrange for their own students.",
    "Every program follows the same clarity-first method - Discover with a free session, Understand through mental models, Build with hands-on mini projects, and Showcase what you made. We cover how AI and apps work, privacy basics, using AI assistants responsibly, and beginner prompting.",
    "Browse the syllabus, price in INR and session format before you commit, or tell us about your school and we will reply with options.",
  ],
  links: [
    { href: "/courses", label: "AI course for school students" },
    { href: "/ai-for-students", label: "AI for school students" },
    { href: "/schools", label: "AI workshops for schools" },
    { href: "/free-session", label: "Free 2-hour session" },
  ],
};

export const MENTAL_MODELS_SEO_BLOCK: SeoRichBlock = {
  title: "Free AI mental models - frameworks for LLMs, transformers, and complex tech",
  paragraphs: [
    "Mental models are reusable frameworks that turn overwhelming AI topics into structured understanding. Verlin Labs publishes free, in-depth guides covering how large language models work, transformer pipelines, attention mechanisms, embeddings, RAG architectures, evaluation habits, and product decision-making with AI tools.",
    "Each guide includes an overview, key principles, step-by-step application, real-world examples, common mistakes, and a concise takeaway - written for school students (Classes 6–12), parents, and teachers who prefer clarity over jargon. Use these articles to prepare for our live sessions, school projects, or classroom discussions.",
    "New models are added as the field evolves. Bookmark this hub or subscribe to our newsletter for weekly mental model updates relevant to learners in India and globally.",
  ],
  links: [
    { href: "/library", label: "AI learning library" },
    { href: "/resources", label: "Free downloads & toolkits" },
    { href: "/free-session", label: "Experience models live" },
  ],
};

const LIBRARY_SEO_BLOCK_ALL: SeoRichBlock = {
  title: "AI learning library - guides for students, parents and teachers",
  paragraphs: [
    "The Verlin Labs library is a searchable collection of clarity-first AI articles, workshops and explainers. Topics include how large language models work, safe AI tool use for school students, prompt basics, and practical ideas you can try the same week you read them.",
    "Every article is written to stand alone - useful for homework curiosity, classroom prep or a parent-and-child reading session - and links to related mental models and the free session when you want live depth.",
    "We update guides as tools and best practices change. Check back often or join the newsletter for new releases.",
  ],
  links: [
    { href: "/mental-models", label: "Mental models hub" },
    { href: "/blog", label: "AI blog" },
    { href: "/newsletter", label: "Newsletter" },
  ],
};


const CONTACT_SEO_BLOCK_ALL: SeoRichBlock = {
  title: "Contact Verlin Labs - free session bookings and school enquiries",
  paragraphs: [
    "Reach Verlin Labs for free AI session bookings, questions about the student course, enquiries about AI workshops for your school, press and partnership discussions. We are based in India and run live online sessions in India Standard Time (IST).",
    "Email contact@verlinlabs.com or use the form on this page. We typically respond within 24-48 hours on weekdays. For session changes, use the reschedule link in your confirmation email up to 24 hours before your slot.",
  ],
  links: [
    { href: "/free-session", label: "Book free session" },
    { href: "/schools", label: "AI workshops for schools" },
    { href: "/faq", label: "Read FAQ first" },
  ],
};

/* ---- Schools-only variants (served while only the student track is active; see src/lib/tracks.ts) ---- */





export const HOME_SEO_BLOCK: SeoRichBlock = HOME_SEO_BLOCK_ALL;
export const PROGRAMS_SEO_BLOCK: SeoRichBlock = PROGRAMS_SEO_BLOCK_ALL;
export const LIBRARY_SEO_BLOCK: SeoRichBlock = LIBRARY_SEO_BLOCK_ALL;
export const CONTACT_SEO_BLOCK: SeoRichBlock = CONTACT_SEO_BLOCK_ALL;

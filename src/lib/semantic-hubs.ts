import type { AccordionItem } from "@/components/ui/Accordion";

export interface SemanticHub {
  slug: string;
  path: string;
  seoKey: "hubLlmsProductDiscovery" | "hubAiRoadmapPms" | "hubAiSchoolStudents";
  /** Primary question this hub answers (long-tail keyword). */
  targetQuestion: string;
  eyebrow: string;
  headline: string;
  subheadline: string;
  sections: { title: string; paragraphs: string[] }[];
  faqs: AccordionItem[];
  courseHref: string;
  landingHref: string;
  libraryLinks: { label: string; href: string }[];
  freeSessionCta: string;
}

export const SEMANTIC_HUBS: SemanticHub[] = [
  {
    slug: "ai-for-school-students",
    path: "/learn/ai-for-school-students",
    seoKey: "hubAiSchoolStudents",
    targetQuestion: "How should school students learn AI safely and clearly?",
    eyebrow: "Student roadmap",
    headline: "AI learning roadmap for school students (Classes 6–12)",
    subheadline:
      "Safe AI tool use, mental models before jargon, and a showcase project - how Verlin Labs helps students understand technology they already interact with daily.",
    sections: [
      {
        title: "Start with understanding, not tool tricks",
        paragraphs: [
          "Students meet AI through ChatGPT, recommendation feeds, and homework helpers. The roadmap begins with what prediction means, why fluent answers can be wrong, and how to ask better questions - not prompt hacks.",
        ],
      },
      {
        title: "Age-appropriate practice",
        paragraphs: [
          "Verlin Labs uses plain analogies, visual frameworks, and supervised tool exercises. Parents receive clarity on boundaries; students build a showcase project they can explain in their own words.",
        ],
      },
      {
        title: "From free session to 8-day program",
        paragraphs: [
          "Book the student-track free session first. The full AI Explorers program adds live cohort sessions, mental models, and demo day - designed for Classes 6–12.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is ChatGPT safe for students to use?",
        answer:
          "With guidance. We teach safe use, verification habits, and when to involve a parent or teacher - not unsupervised dependence on fluent answers.",
      },
      {
        question: "Does the student program require coding?",
        answer:
          "No prior coding is required. The focus is mental models, responsible tool use, and a hands-on showcase project appropriate for school ages.",
      },
    ],
    courseHref: "/courses/students",
    landingHref: "/ai-for-students",
    libraryLinks: [
      { label: "ChatGPT explained for students", href: "/library/chatgpt-for-students" },
      { label: "AI ethics for students", href: "/library/ai-ethics-for-students" },
      { label: "How LLMs work", href: "/library/how-llms-work" },
    ],
    freeSessionCta: "Book a free student session",
  },
];

export function getSemanticHub(slug: string): SemanticHub | undefined {
  return SEMANTIC_HUBS.find((hub) => hub.slug === slug);
}

export function getAllSemanticHubSlugs(): string[] {
  return SEMANTIC_HUBS.map((hub) => hub.slug);
}
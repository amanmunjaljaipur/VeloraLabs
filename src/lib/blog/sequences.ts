import type { BlogSequence } from "@/lib/blog/types";

/**
 * Blog sequences for scheduled AI blog posts (Dec 2026 upgrade).
 * 100% schools-only: Indian parents of Classes 6-12 students (primary
 * decision-makers), Classes 6-12 school students, and school teachers/principals.
 * The retired engineers / product / corporate sequences were removed.
 */
export const BLOG_SEQUENCES: BlogSequence[] = [
  {
    id: "parents",
    label: "Parent-First AI Guidance",
    description: "AI safety, homework vs cheating, screen time, choosing AI classes",
    topicPrompt:
      "Write for Indian parents of Classes 6-12 students. Pick ONE parent question that is not already covered by existing posts, for example: setting house rules for AI homework help, telling helpful AI use apart from cheating, healthy screen time with AI chatbots, how to judge whether an AI class or workshop is right for your child, what parents should know about CBSE Computational Thinking & AI in Classes 6-8, talking to your child about AI mistakes and wrong answers, privacy and what not to share with chatbots, or supporting a child's curiosity about AI during school holidays. Give practical, calm, non-alarmist advice a parent can use this week.",
    defaultTags: ["Parents", "AI safety", "Classes 6-12"],
    audience: "all",
    level: "Beginner",
    image: "/images/audience-students-hero-v3.jpg",
  },
  {
    id: "students",
    label: "Classes 6-12 Student Guides",
    description: "Safe, useful AI habits for school students",
    topicPrompt:
      "Write for school students in Classes 6-12 in India. Pick ONE student topic not already covered by existing posts, for example: using AI to understand a difficult chapter instead of copying answers, asking better questions, using AI to quiz yourself before exams, spotting when an AI answer is wrong, being honest about AI help in school projects, or building a small project by describing it in plain English (vibe coding, no terminal or commands). Use everyday examples students know: YouTube recommendations, WhatsApp autocorrect, cricket, games, school exams and homework.",
    defaultTags: ["Students", "Safe AI use", "Learning"],
    audience: "students",
    level: "Beginner",
    image: "/images/students.jpg",
  },
  {
    id: "teachers-schools",
    label: "School Principals & Teachers",
    description: "CBSE CT & AI alignment, classroom AI policies, school AI workshops",
    topicPrompt:
      "Write for school principals, coordinators and teachers in India (CBSE/ICSE). Pick ONE topic not already covered by existing posts, for example: a simple classroom AI-use policy, planning a practical hands-on AI workshop for Classes 6-8 or 9-12, mapping lessons to CBSE Computational Thinking & AI for Classes 6-8, helping teachers review AI-assisted homework fairly, training teachers to use AI for lesson planning, or what a school should check before inviting an AI workshop. Be practical and respectful of teachers' time.",
    defaultTags: ["Teachers", "Schools", "CBSE CT & AI"],
    audience: "all",
    level: "Beginner",
    image: "/images/student-question-online-class.jpg",
  },
  {
    id: "ai-fundamentals",
    label: "Kid-Friendly AI Mental Models",
    description: "Plain-English explanations of how AI works",
    topicPrompt:
      "Explain ONE core AI idea in plain English for Classes 6-12 students and their parents, choosing an angle not already covered by existing posts, for example: why AI chatbots sometimes make things up (hallucinations), why a clear question gets a better answer, tokens as word pieces, what training data is, how AI can be biased, the difference between searching and generating, or why AI does not 'know' things the way people do. Use one simple mental model and everyday Indian examples.",
    defaultTags: ["AI basics", "Mental models", "Fundamentals"],
    audience: "all",
    level: "Beginner",
    image: "/images/thumb-how-llms-work.jpg",
  },
  {
    id: "study-projects",
    label: "Study Skills & No-Terminal AI Projects",
    description: "Study smarter for CBSE/ICSE exams, safe project ideas",
    topicPrompt:
      "Write a practical guide for Classes 6-12 students (and parents helping them) on ONE study or project topic not already covered by existing posts, for example: making a revision timetable with AI, turning notes into flashcards or practice quizzes, understanding mistakes after a test, preparing for CBSE/ICSE exams with AI as a helper, or a safe school science or social-science project idea built by describing it in plain English (vibe coding, no terminal, no commands). Keep it honest: the student must still do the thinking.",
    defaultTags: ["Study skills", "AI projects", "Exam prep"],
    audience: "students",
    level: "Beginner",
    image: "/images/student-ai-ideas.jpg",
  },
];

/**
 * Old sequence ids (retired tracks / old names). Kept only so an admin screen
 * that still has an old id selected maps onto a schools-only sequence instead
 * of failing. They are never listed or scheduled.
 */
const LEGACY_SEQUENCE_ALIASES: Record<string, string> = {
  "mental-models": "ai-fundamentals",
  "llm-fundamentals": "ai-fundamentals",
  practice: "study-projects",
  engineers: "students",
  product: "parents",
  professionals: "parents",
  corporate: "teachers-schools",
};

export function getBlogSequence(id: string): BlogSequence | undefined {
  const direct = BLOG_SEQUENCES.find((s) => s.id === id);
  if (direct) return direct;
  const alias = LEGACY_SEQUENCE_ALIASES[id];
  return alias ? BLOG_SEQUENCES.find((s) => s.id === alias) : undefined;
}

/** Recommend next sequence for rotation based on last published sequence */
export function suggestNextSequenceId(lastSequenceId?: string | null): string {
  if (!lastSequenceId) return BLOG_SEQUENCES[0]!.id;
  const resolved = getBlogSequence(lastSequenceId)?.id;
  const idx = BLOG_SEQUENCES.findIndex((s) => s.id === resolved);
  if (idx < 0) return BLOG_SEQUENCES[0]!.id;
  return BLOG_SEQUENCES[(idx + 1) % BLOG_SEQUENCES.length]!.id;
}

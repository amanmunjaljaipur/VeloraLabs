/**
 * Verlin Labs marketing is schools-only (Classes 6-12 students, parents,
 * teachers/principals). Older chatbot knowledge still lists the retired
 * College Engineers / Product Managers tracks and prices, so strip those
 * lines from every bot answer before it is sent.
 */
const NON_SCHOOL_LINE = /college|engineer|product manager|\bPMs?\b|professional|working professional|corporate|team training|for teams/i;

const SCHOOLS_ONLY_FALLBACK =
  "Verlin Labs teaches AI to **school students in Classes 6-12**, with their parents and teachers. Use the buttons below to book the free live session or start the free course.";

export function enforceSchoolsOnlyAnswer(answer: string, question?: string): string {
  const questionIsNonSchool = Boolean(question && NON_SCHOOL_ENTRY.test(question));
  if (!NON_SCHOOL_LINE.test(answer) && !questionIsNonSchool) return answer;
  if (questionIsNonSchool && !/school/i.test(answer)) return SCHOOLS_ONLY_FALLBACK;

  const keptLines: string[] = [];
  for (const line of answer.split("\n")) {
    if (line.trim().startsWith("|")) {
      if (!NON_SCHOOL_LINE.test(line)) keptLines.push(line);
      continue;
    }
    // Drop only the sentences that mention non-school audiences.
    const sentences = line.split(/(?<=[.!?])\s+/);
    const kept = sentences.filter((s) => !NON_SCHOOL_LINE.test(s));
    if (kept.length > 0 || line.trim() === "") keptLines.push(kept.join(" "));
  }

  let cleaned = keptLines
    .join("\n")
    .replace(/across all tracks/gi, "for school students")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  // A table left with only a header and divider is useless.
  const tableLines = cleaned.split("\n").filter((l) => l.trim().startsWith("|"));
  if (tableLines.length > 0 && tableLines.length <= 2) {
    cleaned = cleaned
      .split("\n")
      .filter((l) => !l.trim().startsWith("|"))
      .join("\n")
      .trim();
  }

  if (!cleaned) return SCHOOLS_ONLY_FALLBACK;
  // If the only sentence naming the audience was removed, restate the schools-only audience.
  if (/school students/i.test(answer) && !/school/i.test(cleaned)) {
    cleaned = "Verlin Labs is for **school students in Classes 6-12**, their parents, and teachers.\n\n" + cleaned;
  }
  return cleaned;
}

const NON_SCHOOL_ENTRY =
  /college|engineer|product[- ]manager|\bPMs?\b|professional|corporate|team[- ]training|for[- ]teams|three[- ]tracks|switch[- ]tracks/i;

/** True for FAQ entries about retired non-school tracks (college, PMs, corporate teams). */
export function isNonSchoolEntry(entry: {
  id: string;
  question: string;
  category: string;
  answer?: string;
}): boolean {
  if (NON_SCHOOL_ENTRY.test(entry.id + " " + entry.question + " " + entry.category)) return true;
  // Otherwise keep it; enforceSchoolsOnlyAnswer() strips non-school lines from the answer.
  return false;
}

/** Current school-first answers, applied to both static and previously saved chatbot knowledge. */
export const RETIRED_CHAT_ENTRY_IDS: readonly string[] = [
  "what-s-the-difference-between-the-three-tracks",
  "can-i-switch-tracks-later",
  "do-you-offer-corporate-or-team-training",
  "can-we-customize-a-program-for-our-team",
  "who-is-the-college-engineers-track-for",
  "who-is-the-product-managers-track-for",
  "tell-me-about-the-ai-engineering-foundations-program",
  "tell-me-about-the-ai-foundations-for-product-managers-progra"
];

export const SCHOOL_CHAT_ANSWERS: Record<string, string> = {
  "what-is-verlin-labs": "Verlin Labs is a live online AI education company in India. We teach school students in Classes 6-12 how AI works through mental models, live sessions and hands-on practice. Schools can also enquire about AI workshops for their students.",
  "what-are-the-course-prices": "The AI Explorers live online course for school students in Classes 6-12 costs ₹2,999 and runs for 8 days. The 2-hour introductory session is always free. Schools can enquire about workshops on the Schools page.",
  "what-is-the-introductory-pricing-offer": "The AI Explorers live online course for school students in Classes 6-12 costs ₹2,999 and runs for 8 days. The 2-hour introductory session is always free. Schools can enquire about workshops on the Schools page.",
  "is-this-suitable-for-complete-beginners": "Yes. The free session and the student course start from zero. We use plain language and visual frameworks, and bring in new terms only after the idea is clear.",
  "how-long-are-the-programs": "The AI Explorers course for school students runs for 8 days. It includes live sessions, guided exercises and a mini project. Exact schedules are shared during enrollment.",
  "do-i-need-any-technical-background": "No. The free session and the student course start from zero. We use plain language and visual frameworks, and bring in new terms only after the idea is clear.",
  "what-tools-will-i-use": "School students use age-appropriate AI tools in safe, supervised activities. We introduce tools only after the underlying concept is clear, and we never require expensive paid software for the free session.",
  "do-i-need-any-prior-ai-knowledge": "No. The free session and the student course start from zero. We use plain language and visual frameworks, and bring in new terms only after the idea is clear.",
  "who-is-this-for": "School students in Classes 6-12, their parents, and schools. Parents are welcome to join the free session.",
  "who-is-this-session-designed-for": "The free session is designed for school students in Classes 6-12. Parents and teachers are welcome to join. We adjust examples and pace to suit the students' class.",
  "do-i-need-a-technical-or-ai-background": "No. The free session and the student course start from zero. We use plain language and visual frameworks, and bring in new terms only after the idea is clear.",
  "how-do-i-contact-verlin-labs": "Use the contact form for questions about the student course, school workshops, consultancy or partnerships. For booking a free session, use the Free Session page directly."
};

const RETIRED_CHAT_TEXT = /college|engineer|product[- ]manager|\bPMs?\b|corporate|ai-for-pms|ai-for-engineers|\/courses\/professionals|team training/i;

export function toSchoolChatEntries<T extends { id: string; answer: string; keywords?: string[]; alternateQuestions?: string[]; bullets?: string[]; links?: unknown }>(entries: T[]): T[] {
  return entries
    .filter((entry) => !RETIRED_CHAT_ENTRY_IDS.includes(entry.id))
    .map((entry) => {
      const replacement = SCHOOL_CHAT_ANSWERS[entry.id];
      const next = { ...entry };
      if (replacement) next.answer = replacement;
      if (Array.isArray(entry.keywords)) next.keywords = entry.keywords.filter((k) => !RETIRED_CHAT_TEXT.test(k));
      if (Array.isArray(entry.alternateQuestions)) next.alternateQuestions = entry.alternateQuestions.filter((k) => !RETIRED_CHAT_TEXT.test(k));
      if (Array.isArray(entry.bullets)) next.bullets = entry.bullets.filter((k) => !RETIRED_CHAT_TEXT.test(k) && !/professionals?/i.test(k));
      if (Array.isArray(entry.links)) {
        next.links = entry.links.filter((link) => !RETIRED_CHAT_TEXT.test(JSON.stringify(link))) as T["links"];
      }
      return next;
    });
}

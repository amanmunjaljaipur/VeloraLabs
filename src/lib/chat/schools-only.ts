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

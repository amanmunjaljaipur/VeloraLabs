import {
  CLASS6_NCERT_SUBJECTS,
  type NcertChapter,
  type NcertQuestionItem,
  type NcertTopicVideo,
  type NcertSubject,
  type NcertVideoStatus,
  type NcertChapterAssets,
  type NcertQuiz,
} from "@/lib/ncert/class6-catalog";

/**
 * Topic titles = numbered section headings printed in the NCERT 2024-25 Class 6
 * textbooks (Science "Curiosity", Mathematics "Ganita Prakash"), read from the
 * ncert.nic.in chapter PDFs. Science chapters 1 and 9 have no numbered sections,
 * so they are left out on purpose. Social Science, English and the other books
 * are not listed yet.
 */
const TOPIC_TITLES: Record<string, [string, string][]> = {
  "sci-ch02": [
    ["2.1", "Diversity in Plants and Animals Around Us"],
    ["2.2", "How to Group Plants and Animals?"],
    ["2.3", "Plants and Animals in Different Surroundings"],
  ],
  "sci-ch03": [
    ["3.1", "What Do We Eat?"],
    ["3.2", "What are the Components of Food?"],
    ["3.3", "How to Test Different Components of Food?"],
    ["3.4", "Balanced Diet"],
    ["3.5", "Millets: Nutrition-rich cereals"],
    ["3.6", "Food Miles: From Farm to Our Plate"],
  ],
  "sci-ch04": [
    ["4.1", "Magnetic and Non-magnetic Materials"],
    ["4.2", "Poles of Magnet"],
    ["4.3", "Finding Directions"],
    ["4.4", "Attraction and Repulsion between Magnets"],
    ["4.5", "Fun with Magnets"],
  ],
  "sci-ch05": [
    ["5.1", "How do we Measure?"],
    ["5.2", "Standard Units"],
    ["5.3", "Correct Way of Measuring Length"],
    ["5.4", "Measuring the Length of a Curved Line"],
    ["5.5", "Describing Position"],
    ["5.6", "Moving Things"],
    ["5.7", "Types of Motion"],
  ],
  "sci-ch06": [
    ["6.1", "Observing Objects Around Us"],
    ["6.2", "How to Group Materials?"],
    ["6.3", "What are the different Properties of Materials?"],
    ["6.4", "What is Matter?"],
  ],
  "sci-ch07": [
    ["7.1", "Hot or Cold?"],
    ["7.2", "Temperature"],
    ["7.3", "Measuring Temperature"],
  ],
  "sci-ch08": [
    ["8.1", "Investigating Water's Disappearing Act"],
    ["8.2", "Another Mystery"],
    ["8.3", "What are the different States of Water?"],
    ["8.4", "How can we change the States of Water?"],
    ["8.5", "How can Water be Evaporated Faster or Slower?"],
    ["8.6", "Cooling Effect"],
    ["8.7", "How do Clouds give us Rain?"],
  ],
  "sci-ch10": [
    ["10.1", "What Sets the Living Apart from the Non-living?"],
    ["10.2", "Essential Conditions for Germination of a Seed"],
    ["10.3", "Growth and Movement in Plants"],
    ["10.4", "Life Cycle of a Plant"],
    ["10.5", "Life Cycle of Animals"],
  ],
  "sci-ch11": [
    ["11.1", "Air"],
    ["11.2", "Water"],
    ["11.3", "Energy from the Sun"],
    ["11.4", "Forests"],
    ["11.5", "Soil, Rocks and Minerals"],
    ["11.6", "Fossil Fuels"],
    ["11.7", "Natural Resources: Renewable and non-renewable"],
    ["11.8", "Resources we use"],
  ],
  "sci-ch12": [
    ["12.1", "Stars and Constellations"],
    ["12.2", "Night Sky Watching"],
    ["12.3", "Our Solar System"],
    ["12.4", "The Milky Way Galaxy"],
    ["12.5", "The Universe"],
  ],
  "math-ch01": [
    ["1.1", "What is Mathematics?"],
    ["1.2", "Patterns in Numbers"],
    ["1.3", "Visualising Number Sequences"],
    ["1.4", "Relations among Number Sequences"],
    ["1.5", "Patterns in Shapes"],
    ["1.6", "Relation to Number Sequences"],
  ],
  "math-ch02": [
    ["2.1", "Point"],
    ["2.2", "Line Segment"],
    ["2.3", "Line"],
    ["2.4", "Ray"],
    ["2.5", "Angle"],
    ["2.6", "Comparing Angles"],
    ["2.7", "Making Rotating Arms"],
    ["2.8", "Special Types of Angles"],
    ["2.9", "Measuring Angles"],
    ["2.10", "Drawing Angles"],
    ["2.11", "Types of Angles and their Measures"],
  ],
  "math-ch03": [
    ["3.1", "Numbers can Tell us Things"],
    ["3.2", "Supercells"],
    ["3.3", "Patterns of Numbers on the Number Line"],
    ["3.4", "Playing with Digits"],
    ["3.5", "Pretty Palindromic Patterns"],
    ["3.6", "The Magic Number of Kaprekar"],
    ["3.7", "Clock and Calendar Numbers"],
    ["3.8", "Mental Math"],
    ["3.9", "Playing with Number Patterns"],
    ["3.10", "An Unsolved Mystery — the Collatz Conjecture!"],
    ["3.11", "Simple Estimation"],
    ["3.12", "Games and Winning Strategies"],
  ],
  "math-ch04": [
    ["4.1", "Collecting and Organising Data"],
    ["4.2", "Pictographs"],
    ["4.3", "Bar Graphs"],
    ["4.4", "Drawing a Bar Graph"],
    ["4.5", "Artistic and Aesthetic Considerations"],
  ],
  "math-ch05": [
    ["5.1", "Common Multiples and Common Factors"],
    ["5.2", "Prime Numbers"],
    ["5.3", "Co-prime numbers for safekeeping treasures"],
    ["5.4", "Prime Factorisation"],
    ["5.5", "Divisibility Tests"],
    ["5.6", "Fun with numbers"],
  ],
  "math-ch06": [
    ["6.1", "Perimeter"],
    ["6.2", "Area"],
    ["6.3", "Area of a Triangle"],
  ],
  "math-ch07": [
    ["7.1", "Fractional Units and Equal Shares"],
    ["7.2", "Fractional Units as Parts of a Whole"],
    ["7.3", "Measuring Using Fractional Units"],
    ["7.4", "Marking Fraction Lengths on the Number Line"],
    ["7.5", "Mixed Fractions"],
    ["7.6", "Equivalent Fractions"],
    ["7.7", "Comparing Fractions"],
    ["7.8", "Addition and Subtraction of Fractions"],
    ["7.9", "A Pinch of History"],
  ],
  "math-ch08": [
    ["8.1", "Artwork"],
    ["8.2", "Squares and Rectangles"],
    ["8.3", "Constructing Squares and Rectangles"],
    ["8.4", "An Exploration in Rectangles"],
    ["8.5", "Exploring Diagonals of Rectangles and Squares"],
    ["8.6", "Points Equidistant from Two Given Points"],
  ],
  "math-ch09": [
    ["9.1", "Line of Symmetry"],
    ["9.2", "Rotational Symmetry"],
  ],
  "math-ch10": [
    ["10.1", "Bela's Building of Fun"],
    ["10.2", "The Token Model"],
    ["10.3", "Integers in Other Places"],
    ["10.4", "Explorations with Integers"],
    ["10.5", "A Pinch of History"],
  ],
};

export const CLASS6_LIBRARY_BASE = "/my-course/ncert-class-6";

export function ncertLibraryBase(classNum = 6) {
  return "/my-course/ncert-class-" + classNum;
}

export type LibraryPartKind = "summary" | "topic" | "questions";

export interface LibraryPart {
  /** "summary", a topic id such as "7.1", or "questions". */
  key: string;
  kind: LibraryPartKind;
  label: string;
  title: string;
  durationSec?: number;
  driveFileId: string | null;
  status: NcertVideoStatus;
  /** Stable key for localStorage watched state. */
  watchKey: string;
  /** Jump list for one part of a split Questions video. */
  questionItems?: NcertQuestionItem[];
}

export interface LibraryChapter {
  id: string;
  subjectId: string;
  subject: string;
  book: string;
  chapterNum: number;
  title: string;
  anchorStory?: string;
  kidStudioApp?: string;
  href: string;
  label?: string;
  overviewOnly?: boolean;
  bookOverview?: boolean;
  pieces?: LibraryChapter[];
  parentHref?: string;
  summary: LibraryPart;
  topics: LibraryPart[];
  questions: LibraryPart;
  /** Present only when the Questions video is split into parts. */
  questionParts?: LibraryPart[];
  questionItems: NcertQuestionItem[];
  parts: LibraryPart[];
  readyCount: number;
  totalCount: number;
  classNum?: number;
  assets?: NcertChapterAssets;
  quiz?: NcertQuiz;
  learningGoals?: string[];
  keywords?: string[];
  language?: "en" | "hi" | "bilingual";
}

export interface LibraryBookOverview extends LibraryPart {
  href: string;
}

export interface LibrarySubject {
  bookOverviews?: LibraryBookOverview[];
  id: string;
  subject: string;
  /** Short label for tabs. */
  tabLabel: string;
  book: string;
  priority: string;
  chapters: LibraryChapter[];
  readyChapters: number;
}

const TAB_LABELS: Record<string, string> = {
  science: "Science",
  maths: "Maths",
  "social-science": "Social Science",
  english: "English",
  hindi: "Hindi",
  sanskrit: "Sanskrit",
  "nep-skills-languages": "Skills",
};

export function parseDurationToSec(duration?: string): number | undefined {
  if (!duration) return undefined;
  const bits = duration.split(":").map((b) => Number(b));
  if (bits.some((n) => !Number.isFinite(n))) return undefined;
  return bits.reduce((acc, n) => acc * 60 + n, 0);
}

export function formatDuration(sec?: number): string | null {
  if (sec == null || !Number.isFinite(sec)) return null;
  const s = Math.max(0, Math.round(sec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  const mm = h > 0 ? String(m).padStart(2, "0") : String(m);
  return (h > 0 ? h + ":" : "") + mm + ":" + String(r).padStart(2, "0");
}

function chapterHref(subjectId: string, chapterNum: number, classNum = 6) {
  return ncertLibraryBase(classNum) + "/" + subjectId + "/" + chapterNum;
}

function buildChapter(subject: NcertSubject, chapter: NcertChapter, classNum = 6): LibraryChapter {
  const watchPrefix = subject.id + "/" + chapter.id + "/";

  const legacyReady = chapter.status === "ready" && Boolean(chapter.driveFileId);
  const summarySrc = chapter.summary ?? {
    driveFileId: chapter.driveFileId,
    durationSec: parseDurationToSec(chapter.duration),
    status: (legacyReady ? "ready" : "coming_soon") as NcertVideoStatus,
  };
  const summaryReady = summarySrc.status === "ready" && Boolean(summarySrc.driveFileId);
  const label = chapter.label ?? "Chapter " + chapter.chapterNum;
  const chapterName = chapter.label
    ? (subject.id === "english" && !chapter.overviewOnly ? "Reading " + chapter.label : chapter.label)
    : "Chapter " + chapter.chapterNum;
  const summary: LibraryPart = {
    key: "summary",
    kind: "summary",
    label: chapter.summaryLabel ?? "Chapter Summary",
    title: chapter.summaryLabel
      ? chapter.summaryLabel + ": " + (subject.id === "english" ? "Unit " + chapter.chapterNum + " — " : "") + chapter.title
      : chapterName + " Summary: " + chapter.title,
    durationSec: summarySrc.durationSec ?? parseDurationToSec(chapter.duration),
    driveFileId: summaryReady ? summarySrc.driveFileId : null,
    status: summaryReady ? "ready" : "coming_soon",
    watchKey: watchPrefix + "summary",
  };

  const topicSrc: NcertTopicVideo[] =
    chapter.topics ??
    (TOPIC_TITLES[chapter.id] ?? []).map(([id, title]) => ({
      id,
      title,
      status: "coming_soon" as NcertVideoStatus,
    }));
  const topics: LibraryPart[] = topicSrc.map((t) => {
    const ready = t.status === "ready" && Boolean(t.driveFileId);
    return {
      key: t.id,
      kind: "topic",
      label: "Topic " + t.id,
      title: t.title,
      durationSec: t.durationSec,
      driveFileId: ready ? (t.driveFileId ?? null) : null,
      status: ready ? "ready" : "coming_soon",
      watchKey: watchPrefix + "topic-" + t.id,
    };
  });

  const q = chapter.questions;
  const qReady = Boolean(q && q.status === "ready" && q.driveFileId);
  const singleQuestions: LibraryPart = {
    key: "questions",
    kind: "questions",
    label: "Questions",
    title: chapterName + " Questions: " + chapter.title,
    durationSec: q?.durationSec,
    driveFileId: qReady ? (q?.driveFileId ?? null) : null,
    status: qReady ? "ready" : "coming_soon",
    watchKey: watchPrefix + "questions",
  };

  let questions: LibraryPart = singleQuestions;
  let questionParts: LibraryPart[] | undefined;
  if (q?.parts && q.parts.length > 0) {
    questionParts = [...q.parts]
      .sort((a, b) => a.part - b.part)
      .map((p) => {
        const ready = p.status === "ready" && Boolean(p.driveFileId);
        const key = "questions-part" + p.part;
        return {
          key,
          kind: "questions" as const,
          label: "Questions Part " + p.part,
          title: p.title || chapterName + " Questions: " + chapter.title,
          durationSec: p.durationSec,
          driveFileId: ready ? (p.driveFileId ?? null) : null,
          status: (ready ? "ready" : "coming_soon") as NcertVideoStatus,
          watchKey: watchPrefix + key,
          questionItems: ready ? (p.items ?? []) : [],
        };
      });
    const firstReady = questionParts.find((p) => p.status === "ready");
    questions = {
      ...singleQuestions,
      driveFileId: firstReady?.driveFileId ?? null,
      durationSec: questionParts.reduce((n, p) => n + (p.durationSec ?? 0), 0) || undefined,
      status: firstReady ? "ready" : "coming_soon",
    };
  }

  const parts = chapter.overviewOnly
    ? [summary, ...topics, ...(q ? (questionParts ?? [questions]) : [])]
    : [summary, ...topics, ...(questionParts ?? [questions])];
  return {
    id: chapter.id,
    subjectId: subject.id,
    subject: subject.subject,
    book: subject.book,
    chapterNum: chapter.chapterNum,
    title: chapter.title,
    anchorStory: chapter.anchorStory,
    kidStudioApp: kidStudio(chapter),
    href: chapterHref(subject.id, chapter.chapterNum, classNum),
    ...(chapter.label ? { label } : {}),
    ...(chapter.overviewOnly ? { overviewOnly: true } : {}),
    summary,
    topics,
    questions,
    ...(questionParts ? { questionParts } : {}),
    questionItems: q?.items ?? [],
    parts,
    readyCount: parts.filter((p) => p.status === "ready").length,
    totalCount: parts.length,
    classNum,
    ...(chapter.assets ? { assets: chapter.assets } : {}),
    ...(chapter.quiz ? { quiz: chapter.quiz } : {}),
    ...(chapter.learningGoals ? { learningGoals: chapter.learningGoals } : {}),
    ...(chapter.keywords ? { keywords: chapter.keywords } : {}),
    ...(chapter.language ? { language: chapter.language } : {}),
  };
}

function kidStudio(chapter: NcertChapter) {
  return chapter.kidStudioApp;
}

function overviewParts(subject: NcertSubject, classNum = 6): LibraryBookOverview[] {
  return (subject.bookOverviews ?? []).map((o, i) => {
    const ready = o.status === "ready" && Boolean(o.driveFileId);
    const key = i === 0 ? "summary" : "overview-" + (i + 1);
    const base = ncertLibraryBase(classNum) + "/" + subject.id + "/book-overview";
    return {
      key,
      kind: "summary",
      label: "Book Overview Part " + (i + 1),
      title: o.title,
      durationSec: o.durationSec,
      driveFileId: ready ? (o.driveFileId ?? null) : null,
      status: ready ? "ready" : "coming_soon",
      watchKey: subject.id + "/" + o.id + "/summary",
      href: i === 0 ? base : base + "?part=" + encodeURIComponent(key),
    };
  });
}

export function getClass6Library(classNum = 6, subjects: NcertSubject[] = CLASS6_NCERT_SUBJECTS): LibrarySubject[] {
  return subjects.map((subject) => {
    const chapters = subject.chapters.map((c) => {
      const built = buildChapter(subject, c, classNum);
      if (c.pieces) {
        built.pieces = c.pieces.map((piece) => ({
          ...buildChapter(subject, piece, classNum),
          href: built.href + "-" + piece.chapterNum,
          parentHref: built.href,
        }));
      }
      return built;
    });
    const bookOverviews = overviewParts(subject, classNum);
    return {
      id: subject.id,
      subject: subject.subject,
      tabLabel: TAB_LABELS[subject.id] ?? subject.subject,
      book: subject.book,
      priority: subject.priority,
      chapters,
      ...(bookOverviews.length ? { bookOverviews } : {}),
      readyChapters: chapters.filter((c) => c.summary.status === "ready").length,
    };
  });
}

export function class6SubjectAvailable(s: {
  readyChapters: number;
  chapters: { readyCount: number; pieces?: { readyCount: number }[] }[];
  bookOverviews?: { status: NcertVideoStatus }[];
}): boolean {
  return (
    s.readyChapters > 0 ||
    Boolean(s.bookOverviews?.some((o) => o.status === "ready")) ||
    s.chapters.some((c) => c.readyCount > 0 || c.pieces?.some((p) => p.readyCount > 0))
  );
}

function flattenChapters(chapters: LibraryChapter[]): LibraryChapter[] {
  return chapters.flatMap((c) => [c, ...(c.pieces ?? [])]);
}

export function getClass6Chapter(subjectId: string, chapterParam: string, classNum = 6, subjects?: NcertSubject[]): LibraryChapter | null {
  const subject = getClass6Library(classNum, subjects ?? CLASS6_NCERT_SUBJECTS).find((s) => s.id === subjectId);
  if (!subject) return null;
  if (chapterParam === "book-overview" && subject.bookOverviews?.length) {
    const parts: LibraryPart[] = subject.bookOverviews.map((part) => ({
      key: part.key,
      kind: part.kind,
      label: part.label,
      title: part.title,
      durationSec: part.durationSec,
      driveFileId: part.driveFileId,
      status: part.status,
      watchKey: part.watchKey,
    }));
    const emptyQuestions: LibraryPart = {
      ...parts[0],
      key: "questions",
      kind: "questions",
      label: "Questions",
      title: "Questions",
      durationSec: undefined,
      driveFileId: null,
      status: "coming_soon",
      watchKey: subject.id + "/book-overview/questions",
    };
    return {
      id: subject.id + "-book-overview",
      subjectId: subject.id,
      subject: subject.subject,
      book: subject.book,
      chapterNum: 0,
      title: subject.book,
      label: "Book Overview",
      overviewOnly: true,
      bookOverview: true,
      href: ncertLibraryBase(classNum) + "/" + subject.id + "/book-overview",
      summary: parts[0],
      topics: [],
      questions: emptyQuestions,
      questionItems: [],
      parts,
      readyCount: parts.filter((p) => p.status === "ready").length,
      totalCount: parts.length,
    };
  }
  if (/^\d{1,2}-\d{1,2}$/.test(chapterParam)) {
    const [unit, piece] = chapterParam.split("-").map(Number);
    const parent = subject.chapters.find((c) => c.chapterNum === unit);
    return parent?.pieces?.find((p) => p.chapterNum === piece) ?? null;
  }
  if (!/^\d{1,2}$/.test(chapterParam)) return null;
  return subject.chapters.find((c) => c.chapterNum === Number(chapterParam)) ?? null;
}

export function getNextClass6Chapter(chapter: LibraryChapter, subjects?: LibrarySubject[]): LibraryChapter | null {
  subjects = subjects ?? getClass6Library(chapter.classNum ?? 6);
  const si = subjects.findIndex((s) => s.id === chapter.subjectId);
  if (si < 0) return null;
  const list = flattenChapters(subjects[si].chapters);
  const ci = list.findIndex((c) => c.id === chapter.id);
  if (ci >= 0 && ci < list.length - 1) return list[ci + 1];
  for (let i = si + 1; i < subjects.length; i++) {
    if (subjects[i].chapters.length > 0) return subjects[i].chapters[0];
  }
  return null;
}

export function getPrevClass6Chapter(chapter: LibraryChapter, subjects?: LibrarySubject[]): LibraryChapter | null {
  subjects = subjects ?? getClass6Library(chapter.classNum ?? 6);
  const si = subjects.findIndex((s) => s.id === chapter.subjectId);
  if (si < 0) return null;
  const list = flattenChapters(subjects[si].chapters);
  const ci = list.findIndex((c) => c.id === chapter.id);
  if (ci > 0) return list[ci - 1];
  for (let i = si - 1; i >= 0; i--) {
    const prev = subjects[i].chapters;
    if (prev.length > 0) return prev[prev.length - 1];
  }
  return null;
}

/** Public-safe view: same structure, never includes Drive file IDs. */
export interface PublicPart {
  key: string;
  kind: LibraryPartKind;
  label: string;
  title: string;
  durationSec?: number;
  status: NcertVideoStatus;
}

export interface PublicChapter {
  id: string;
  chapterNum: number;
  label?: string;
  summaryLabel?: string;
  overviewOnly?: boolean;
  pieces?: {
    id: string;
    label: string;
    title: string;
    durationSec?: number;
    status: NcertVideoStatus;
    readyCount: number;
  }[];
  title: string;
  anchorStory?: string;
  summary: PublicPart;
  topics: PublicPart[];
  questions: PublicPart;
  questionParts?: PublicPart[];
  readyCount: number;
  totalCount: number;
}

export interface PublicSubject {
  id: string;
  bookOverviews?: PublicPart[];
  subject: string;
  tabLabel: string;
  book: string;
  chapters: PublicChapter[];
  readyChapters: number;
}

function publicPart(p: LibraryPart): PublicPart {
  return {
    key: p.key,
    kind: p.kind,
    label: p.label,
    title: p.title,
    durationSec: p.durationSec,
    status: p.status,
  };
}

export function getClass6PublicLibrary(): PublicSubject[] {
  return getClass6Library().map((s) => ({
    id: s.id,
    subject: s.subject,
    tabLabel: s.tabLabel,
    book: s.book,
    readyChapters: s.readyChapters,
    ...(s.bookOverviews ? { bookOverviews: s.bookOverviews.map(publicPart) } : {}),
    chapters: s.chapters.map((c) => ({
      id: c.id,
      chapterNum: c.chapterNum,
      ...(c.label ? { label: c.label } : {}),
      ...(c.overviewOnly ? { overviewOnly: true, summaryLabel: c.summary.label } : {}),
      ...(c.pieces
        ? {
            pieces: c.pieces.map((p) => ({
              id: p.id,
              label: p.label ?? "Chapter " + p.chapterNum,
              title: p.title,
              durationSec: p.summary.durationSec,
              status: p.summary.status,
              readyCount: p.readyCount,
            })),
          }
        : {}),
      title: c.title,
      anchorStory: c.anchorStory,
      summary: publicPart(c.summary),
      topics: c.topics.map(publicPart),
      questions: publicPart(c.questions),
      ...(c.questionParts ? { questionParts: c.questionParts.map(publicPart) } : {}),
      readyCount: c.readyCount,
      totalCount: c.totalCount,
    })),
  }));
}

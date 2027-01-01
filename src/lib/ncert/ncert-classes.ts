import type { NcertSubject } from "@/lib/ncert/class6-catalog";
import {
  getClass6Chapter,
  getClass6Library,
  getClass6PublicLibrary,
  type LibraryChapter,
  type LibrarySubject,
  type PublicSubject,
} from "@/lib/ncert/class6-library";

/**
 * Multi-class NCERT library registry (Classes 6–10).
 *
 * Class 6 uses the existing CLASS6_NCERT_SUBJECTS catalog.
 * Classes 7–10 start empty. A publisher adds subjects and chapters to the
 * matching exported array below, using the same NcertSubject shape as Class 6.
 * Empty classes are shown as "Coming soon" and never list placeholder chapters.
 *
 * Optional v4 fields on a chapter (assets, quiz, learningGoals, keywords,
 * language) are read when present and hidden when absent.
 */

export const NCERT_CLASS_NUMBERS = [6, 7, 8, 9, 10] as const;
export type NcertClassNumber = (typeof NCERT_CLASS_NUMBERS)[number];

export const CLASS7_NCERT_SUBJECTS: NcertSubject[] = [];
export const CLASS8_NCERT_SUBJECTS: NcertSubject[] = [];
export const CLASS9_NCERT_SUBJECTS: NcertSubject[] = [];
export const CLASS10_NCERT_SUBJECTS: NcertSubject[] = [];

const FUTURE: Record<Exclude<NcertClassNumber, 6>, NcertSubject[]> = {
  7: CLASS7_NCERT_SUBJECTS,
  8: CLASS8_NCERT_SUBJECTS,
  9: CLASS9_NCERT_SUBJECTS,
  10: CLASS10_NCERT_SUBJECTS,
};

export function isNcertClassNumber(value: string | number): value is NcertClassNumber {
  const n = typeof value === "number" ? value : Number(value);
  return (NCERT_CLASS_NUMBERS as readonly number[]).includes(n);
}

export function parseNcertClass(value: string): NcertClassNumber | null {
  const m = /^(?:ncert-class-)?(6|7|8|9|10)$/.exec(value);
  return m ? (Number(m[1]) as NcertClassNumber) : null;
}

export function ncertPublicPath(classNum: NcertClassNumber) {
  return "/schools/ncert-class-" + classNum;
}

export function ncertLibraryPath(classNum: NcertClassNumber) {
  return "/my-course/ncert-class-" + classNum;
}

function subjectsFor(classNum: NcertClassNumber): NcertSubject[] | undefined {
  if (classNum === 6) return undefined;
  return FUTURE[classNum];
}

function prefixWatchKeys(chapter: LibraryChapter, classNum: NcertClassNumber): LibraryChapter {
  if (classNum === 6) return chapter;
  const prefix = "c" + classNum + "/";
  const fixPart = <T extends { watchKey: string }>(p: T): T => ({ ...p, watchKey: prefix + p.watchKey });
  return {
    ...chapter,
    summary: fixPart(chapter.summary),
    topics: chapter.topics.map(fixPart),
    questions: fixPart(chapter.questions),
    ...(chapter.questionParts ? { questionParts: chapter.questionParts.map(fixPart) } : {}),
    parts: chapter.parts.map(fixPart),
    ...(chapter.pieces ? { pieces: chapter.pieces.map((p) => prefixWatchKeys(p, classNum)) } : {}),
  };
}

export function getNcertLibrary(classNum: NcertClassNumber): LibrarySubject[] {
  const subjects = getClass6Library(classNum, subjectsFor(classNum));
  if (classNum === 6) return subjects;
  return subjects.map((s) => ({
    ...s,
    chapters: s.chapters.map((c) => prefixWatchKeys(c, classNum)),
    ...(s.bookOverviews
      ? { bookOverviews: s.bookOverviews.map((o) => ({ ...o, watchKey: "c" + classNum + "/" + o.watchKey })) }
      : {}),
  }));
}

export function ncertClassHasContent(classNum: NcertClassNumber): boolean {
  return getNcertLibrary(classNum).some(
    (s) =>
      s.readyChapters > 0 ||
      Boolean(s.bookOverviews?.some((o) => o.status === "ready")) ||
      s.chapters.some((c) => c.readyCount > 0 || c.pieces?.some((p) => p.readyCount > 0)),
  );
}

export function getNcertChapter(
  classNum: NcertClassNumber,
  subjectId: string,
  chapterParam: string,
): LibraryChapter | null {
  const found = getClass6Chapter(subjectId, chapterParam, classNum, subjectsFor(classNum));
  return found ? prefixWatchKeys(found, classNum) : null;
}

export function getNcertPublicLibrary(classNum: NcertClassNumber): PublicSubject[] {
  if (classNum === 6) return getClass6PublicLibrary();
  // Public view is built from the same adapter, then Drive IDs are stripped by getClass6PublicLibrary's mapper.
  // For future classes, reuse the public mapper by temporarily... no: call a local strip.
  return getNcertLibrary(classNum).map((s) => ({
    id: s.id,
    subject: s.subject,
    tabLabel: s.tabLabel,
    book: s.book,
    readyChapters: s.readyChapters,
    ...(s.bookOverviews
      ? {
          bookOverviews: s.bookOverviews.map((o) => ({
            key: o.key,
            kind: o.kind,
            label: o.label,
            title: o.title,
            durationSec: o.durationSec,
            status: o.status,
          })),
        }
      : {}),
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
      summary: {
        key: c.summary.key,
        kind: c.summary.kind,
        label: c.summary.label,
        title: c.summary.title,
        durationSec: c.summary.durationSec,
        status: c.summary.status,
      },
      topics: c.topics.map((t) => ({
        key: t.key,
        kind: t.kind,
        label: t.label,
        title: t.title,
        durationSec: t.durationSec,
        status: t.status,
      })),
      questions: {
        key: c.questions.key,
        kind: c.questions.kind,
        label: c.questions.label,
        title: c.questions.title,
        durationSec: c.questions.durationSec,
        status: c.questions.status,
      },
      ...(c.questionParts
        ? {
            questionParts: c.questionParts.map((q) => ({
              key: q.key,
              kind: q.kind,
              label: q.label,
              title: q.title,
              durationSec: q.durationSec,
              status: q.status,
            })),
          }
        : {}),
      readyCount: c.readyCount,
      totalCount: c.totalCount,
    })),
  }));
}

export interface NcertSearchDoc {
  classNum: NcertClassNumber;
  subjectId: string;
  subject: string;
  chapterTitle: string;
  chapterLabel: string;
  href: string;
  kind: "chapter" | "topic" | "question" | "overview" | "reading";
  title: string;
  text: string;
}

function chapterDocs(classNum: NcertClassNumber, subject: LibrarySubject, chapter: LibraryChapter, kind: NcertSearchDoc["kind"]): NcertSearchDoc[] {
  const label = chapter.label ?? "Chapter " + chapter.chapterNum;
  const baseText = [
    "class " + classNum,
    String(classNum),
    subject.subject,
    subject.tabLabel,
    subject.book,
    label,
    "chapter " + chapter.chapterNum,
    "ch " + chapter.chapterNum,
    chapter.title,
    chapter.anchorStory ?? "",
    ...(chapter.keywords ?? []),
  ].join(" ");
  const docs: NcertSearchDoc[] = [
    {
      classNum,
      subjectId: subject.id,
      subject: subject.subject,
      chapterTitle: chapter.title,
      chapterLabel: label,
      href: chapter.href,
      kind,
      title: label + ": " + chapter.title,
      text: baseText,
    },
  ];
  for (const t of chapter.topics) {
    docs.push({
      classNum,
      subjectId: subject.id,
      subject: subject.subject,
      chapterTitle: chapter.title,
      chapterLabel: label,
      href: chapter.href + "?part=" + encodeURIComponent(t.key),
      kind: "topic",
      title: t.label + ": " + t.title,
      text: baseText + " " + t.key + " " + t.title + " topic",
    });
  }
  const questionParts = chapter.questionParts ?? [chapter.questions];
  for (const q of questionParts) {
    for (const item of q.questionItems ?? chapter.questionItems) {
      docs.push({
        classNum,
        subjectId: subject.id,
        subject: subject.subject,
        chapterTitle: chapter.title,
        chapterLabel: label,
        href: chapter.href + "?part=" + encodeURIComponent(q.key),
        kind: "question",
        title: String(item.num) + ". " + item.label,
        text: baseText + " question " + item.num + " " + item.label,
      });
    }
  }
  for (const piece of chapter.pieces ?? []) {
    docs.push(...chapterDocs(classNum, subject, piece, "reading"));
  }
  return docs;
}

/** Search index for signed-in pages. Contains titles and labels, never Drive IDs. */
export function getNcertSearchIndex(classNums: readonly NcertClassNumber[] = NCERT_CLASS_NUMBERS): NcertSearchDoc[] {
  const docs: NcertSearchDoc[] = [];
  for (const classNum of classNums) {
    for (const subject of getNcertLibrary(classNum)) {
      for (const o of subject.bookOverviews ?? []) {
        docs.push({
          classNum,
          subjectId: subject.id,
          subject: subject.subject,
          chapterTitle: o.title,
          chapterLabel: o.label,
          href: o.href,
          kind: "overview",
          title: o.title,
          text: ["class " + classNum, subject.subject, subject.book, o.label, o.title, "book overview"].join(" "),
        });
      }
      for (const chapter of subject.chapters) {
        docs.push(...chapterDocs(classNum, subject, chapter, "chapter"));
      }
    }
  }
  return docs;
}

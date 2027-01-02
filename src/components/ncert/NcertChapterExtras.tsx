"use client";

import { useClass6Progress } from "@/components/ncert/class6-progress";
import type { LibraryChapter } from "@/lib/ncert/class6-library";
import type { NcertAsset, NcertQuizQuestion } from "@/lib/ncert/class6-catalog";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";

const PACK_SLOTS: { key: keyof NonNullable<LibraryChapter["assets"]>; label: string }[] = [
  { key: "notes", label: "Notes PDF" },
  { key: "mindmap", label: "Mind map" },
  { key: "mindmapPdf", label: "Mind map (printable)" },
  { key: "worksheet", label: "Worksheet" },
  { key: "answers", label: "Worksheet answers" },
  { key: "flashcards", label: "Flashcards" },
  { key: "teacherPlan", label: "Teacher plan" },
];

function assetHref(asset: NcertAsset): string | null {
  if (asset.href && asset.href.startsWith("/")) return asset.href;
  if (asset.driveFileId) return "https://drive.google.com/file/d/" + encodeURIComponent(asset.driveFileId) + "/view";
  return null;
}

function PackSection({ chapter }: { chapter: LibraryChapter }) {
  const slots = PACK_SLOTS.flatMap((slot) => {
    const asset = chapter.assets?.[slot.key];
    if (!asset) return [];
    const href = assetHref(asset);
    if (!href) return [];
    return [{ ...slot, asset, href }];
  });
  if (slots.length === 0) return null;
  return (
    <section className="rounded-2xl border border-border bg-card p-5">
      <h2 className="text-lg font-bold text-foreground">Learning pack</h2>
      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
        {slots.map((slot) => (
          <li key={slot.key}>
            <a
              href={slot.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center justify-between rounded-xl border border-border px-3 py-2 text-sm hover:bg-muted"
            >
              <span className="font-medium text-foreground">{slot.asset.label ?? slot.label}</span>
              <span className="text-xs text-muted-foreground">
                {[slot.asset.format, slot.asset.language].filter(Boolean).join(" · ")}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function QuizSection({ chapter }: { chapter: LibraryChapter }) {
  const questions = chapter.quiz?.questions ?? [];
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  if (questions.length === 0) return null;

  const score = questions.filter((q) => answers[q.id] === q.answerIndex).length;
  const mistakes = questions.filter((q) => submitted && answers[q.id] !== q.answerIndex);

  return (
    <section className="rounded-2xl border border-border bg-card p-5">
      <h2 className="text-lg font-bold text-foreground">Chapter quiz</h2>
      <ol className="mt-4 space-y-5">
        {questions.map((q, i) => (
          <QuizItem
            key={q.id}
            index={i}
            question={q}
            chapter={chapter}
            chosen={answers[q.id]}
            submitted={submitted}
            onChoose={(n) => setAnswers((prev) => ({ ...prev, [q.id]: n }))}
          />
        ))}
      </ol>
      <div className="mt-4 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => setSubmitted(true)}
          className="min-h-11 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
        >
          Check answers
        </button>
        <button
          type="button"
          onClick={() => {
            setAnswers({});
            setSubmitted(false);
          }}
          className="min-h-11 rounded-xl border border-border px-4 py-2 text-sm font-semibold"
        >
          Try again
        </button>
      </div>
      {submitted && (
        <div className="mt-4 text-sm text-foreground">
          <p>
            Score: {score} of {questions.length}.{" "}
            {score / questions.length >= 0.8 ? "Practised well." : "Review and retry."}
          </p>
          {mistakes.length > 0 && (
            <ul className="mt-2 list-disc pl-5 text-muted-foreground">
              {mistakes.map((q) => {
                const topic = chapter.topics.find((t) => t.key === q.topicId);
                return (
                  <li key={q.id}>
                    {q.prompt}{" "}
                    {topic && (
                      <Link className="text-primary underline" href={chapter.href + "?part=" + encodeURIComponent(topic.key)}>
                        Review {topic.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </section>
  );
}

function QuizItem({
  index,
  question,
  chosen,
  submitted,
  onChoose,
}: {
  index: number;
  question: NcertQuizQuestion;
  chapter: LibraryChapter;
  chosen?: number;
  submitted: boolean;
  onChoose: (n: number) => void;
}) {
  const [hint, setHint] = useState(false);
  return (
    <li>
      <p className="font-medium text-foreground">
        {index + 1}. {question.prompt}
      </p>
      <div className="mt-2 grid gap-2">
        {question.options.map((opt, n) => {
          const selected = chosen === n;
          const correct = submitted && n === question.answerIndex;
          const wrong = submitted && selected && n !== question.answerIndex;
          return (
            <button
              key={n}
              type="button"
              onClick={() => onChoose(n)}
              className={
                "min-h-11 rounded-xl border px-3 py-2 text-left text-sm " +
                (correct
                  ? "border-emerald-500 bg-emerald-500/10"
                  : wrong
                    ? "border-red-400 bg-red-500/10"
                    : selected
                      ? "border-primary bg-primary/5"
                      : "border-border")
              }
            >
              {opt}
            </button>
          );
        })}
      </div>
      {question.hint && !submitted && (
        <button type="button" className="mt-2 text-xs text-primary underline" onClick={() => setHint(true)}>
          Show hint
        </button>
      )}
      {hint && question.hint && <p className="mt-1 text-xs text-muted-foreground">{question.hint}</p>}
      {submitted && question.explanation && <p className="mt-2 text-xs text-muted-foreground">{question.explanation}</p>}
    </li>
  );
}

function ParentCard() {
  const [hidden, setHidden] = useState(false);
  if (hidden) return null;
  return (
    <aside className="rounded-2xl border border-border bg-muted/40 p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-primary">For parents</p>
          <p className="mt-1 text-sm text-foreground">
            Want to see how live classes work? Book a free live demo session. After you sign up, we confirm a weekday slot.
          </p>
        </div>
        <button type="button" className="text-xs text-muted-foreground underline" onClick={() => setHidden(true)}>
          Dismiss
        </button>
      </div>
      <div className="mt-3 flex flex-wrap gap-3">
        <Link href="/free-session" className="inline-flex min-h-11 items-center rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
          Book a free live demo session
        </Link>
        <a href="mailto:contact@verlinlabs.com" className="inline-flex min-h-11 items-center rounded-xl border border-border px-4 py-2 text-sm font-semibold">
          Bring this question to a live session
        </a>
      </div>
    </aside>
  );
}

export function NcertChapterExtras({ chapter }: { chapter: LibraryChapter }) {
  const params = useSearchParams();
  const classroom = params.get("classroom") === "1";
  const { bookmarks, toggleBookmark } = useClass6Progress();
  const bookmarkId = (chapter.classNum ?? 6) + "/" + chapter.id;
  const saved = bookmarks.includes(bookmarkId);
  const classroomHref = useMemo(() => {
    const join = chapter.href.includes("?") ? "&" : "?";
    return chapter.href + join + "classroom=1";
  }, [chapter.href]);

  if (classroom) {
    return (
      <div className="rounded-2xl border border-primary/30 bg-primary/5 p-4 text-sm">
        <p className="font-semibold text-foreground">Classroom mode</p>
        <p className="mt-1 text-muted-foreground">Large-text view for a projector or TV. Personal progress and offers are hidden.</p>
        <Link href={chapter.href} className="mt-2 inline-block text-primary underline">
          Exit classroom mode
        </Link>
        {(chapter.assets || chapter.quiz?.questions.length) && (
          <div className="mt-4 space-y-4">
            <PackSection chapter={chapter} />
            <QuizSection chapter={chapter} />
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => toggleBookmark(bookmarkId)}
          className="min-h-11 rounded-xl border border-border px-4 py-2 text-sm font-semibold"
        >
          {saved ? "Saved" : "Save chapter"}
        </button>
        <Link href={classroomHref} className="inline-flex min-h-11 items-center rounded-xl border border-border px-4 py-2 text-sm font-semibold">
          Classroom mode
        </Link>
        <Link href="/my-course/teacher" className="inline-flex min-h-11 items-center rounded-xl border border-border px-4 py-2 text-sm font-semibold">
          Teacher view
        </Link>
      </div>
      {chapter.learningGoals && chapter.learningGoals.length > 0 && (
        <section>
          <h2 className="text-sm font-semibold text-foreground">Learning goals</h2>
          <ul className="mt-2 list-disc pl-5 text-sm text-muted-foreground">
            {chapter.learningGoals.map((g) => (
              <li key={g}>{g}</li>
            ))}
          </ul>
        </section>
      )}
      <PackSection chapter={chapter} />
      <QuizSection chapter={chapter} />
      <ParentCard />
    </div>
  );
}

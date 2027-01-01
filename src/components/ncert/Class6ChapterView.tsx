"use client";

import { useClass6Progress } from "@/components/ncert/class6-progress";
import { SessionDriveVideo } from "@/components/sessions/SessionDriveVideo";
import {
  formatDuration,
  ncertLibraryBase,
  type LibraryChapter,
  type LibraryPart,
} from "@/lib/ncert/class6-library";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  Clock,
  ExternalLink,
  ListChecks,
  PlayCircle,
} from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo } from "react";

interface ChapterLink {
  href: string;
  label?: string;
  subject: string;
  chapterNum: number;
  title: string;
}

interface Props {
  chapter: LibraryChapter;
  prevChapter: ChapterLink | null;
  nextChapter: ChapterLink | null;
}

function partHref(chapter: LibraryChapter, part: LibraryPart) {
  return part.key === "summary" ? chapter.href : chapter.href + "?part=" + encodeURIComponent(part.key);
}

function StatusPill({ part }: { part: LibraryPart }) {
  const d = formatDuration(part.durationSec);
  return (
    <span
      className={
        part.status === "ready"
          ? "shrink-0 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-300"
          : "shrink-0 rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground"
      }
    >
      {part.status === "ready" ? (d ? "Ready · " + d : "Ready") : "Coming soon"}
    </span>
  );
}

function PartRow({
  chapter,
  part,
  current,
  watched,
}: {
  chapter: LibraryChapter;
  part: LibraryPart;
  current: boolean;
  watched: boolean;
}) {
  return (
    <Link
      href={partHref(chapter, part)}
      scroll={false}
      aria-current={current ? "true" : undefined}
      className={
        "flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-sm transition " +
        (current ? "border-primary bg-primary/5" : "border-border/70 bg-background hover:bg-muted")
      }
    >
      <span className="flex min-w-0 items-start gap-2.5">
        {watched ? (
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-label="Watched" />
        ) : (
          <Circle className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" aria-label="Not watched yet" />
        )}
        <span className="min-w-0">
          <span className="block text-xs font-semibold text-primary">{part.label}</span>
          <span className="block font-medium text-foreground">{part.title}</span>
        </span>
      </span>
      <StatusPill part={part} />
    </Link>
  );
}

export function Class6ChapterView({ chapter, prevChapter, nextChapter }: Props) {
  const { watched, recordOpen, setWatchState } = useClass6Progress();
  const searchParams = useSearchParams();
  const classroom = searchParams.get("classroom") === "1";
  const requested = searchParams.get("part") ?? "summary";
  const resolved =
    requested === "questions" && chapter.questionParts?.length
      ? (chapter.questionParts.find((p) => p.status === "ready") ?? chapter.questionParts[0]).key
      : requested;
  const partKey = chapter.parts.some((x) => x.key === resolved) ? resolved : "summary";

  const index = Math.max(
    0,
    chapter.parts.findIndex((p) => p.key === partKey),
  );
  const current = chapter.parts[index];
  const prevPart = index > 0 ? chapter.parts[index - 1] : null;
  const nextPart = index < chapter.parts.length - 1 ? chapter.parts[index + 1] : null;
  const isLast = index === chapter.parts.length - 1;
  const questionItems = current?.questionItems ?? chapter.questionItems;

  useEffect(() => {
    if (!current || current.status !== "ready") return;
    recordOpen({
      watchKey: current.watchKey,
      href: partHref(chapter, current),
      subject: chapter.subject,
      chapterNum: chapter.chapterNum,
      chapterTitle: chapter.title,
      partLabel: current.label,
      partTitle: current.title,
      classNum: chapter.classNum ?? 6,
    });
  }, [chapter, current, recordOpen]);

  const done = useMemo(
    () => chapter.parts.filter((p) => watched.has(p.watchKey)).length,
    [chapter, watched],
  );
  const pct = chapter.totalCount > 0 ? Math.round((done / chapter.totalCount) * 100) : 0;
  const currentWatched = current ? watched.has(current.watchKey) : false;

  const sectionOf = (kind: LibraryPart["kind"]) =>
    kind === "summary" ? "Start Here" : kind === "topic" ? "Learn Topic by Topic" : "Practice";

  return (
    <div className={classroom ? "space-y-8 text-lg" : "space-y-8"}>
      <div>
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
          <Link href={ncertLibraryBase(chapter.classNum ?? 6)} className="font-medium text-primary hover:underline">
            Class {chapter.classNum ?? 6}
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            href={ncertLibraryBase(chapter.classNum ?? 6) + "#" + chapter.subjectId}
            className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline"
          >
            {chapter.subject}
          </Link>
          <span aria-hidden="true">/</span>
          <span>{chapter.label ?? "Chapter " + chapter.chapterNum}</span>
        </nav>
        <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-primary">
          {chapter.subject} — {chapter.book}
        </p>
        <h1 className="mt-1 text-3xl font-bold text-foreground">
          {chapter.label ?? "Chapter " + chapter.chapterNum}: {chapter.title}
        </h1>
        {chapter.parentHref && (
          <Link href={chapter.parentHref} className="mt-2 inline-block text-sm font-medium text-primary underline">
            Back to unit overview
          </Link>
        )}
        {chapter.anchorStory && (
          <p className="mt-2 text-sm text-muted-foreground">
            <span className="font-medium text-foreground">Anchor story:</span> {chapter.anchorStory}
          </p>
        )}
        <div className="mt-4 max-w-md">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>
              {done} of {chapter.totalCount} videos watched · {chapter.readyCount} ready
            </span>
            <span>{pct}%</span>
          </div>
          <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-muted">
            <div className="h-full rounded-full bg-emerald-500" style={{ width: pct + "%" }} />
          </div>
        </div>
      </div>

      {current && (
        <section className="rounded-2xl border border-border bg-card p-4 sm:p-6" aria-live="polite">
          <p className="text-xs font-semibold uppercase tracking-wide text-primary">
            {sectionOf(current.kind)} · {current.label}
          </p>
          <div className="mt-1 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-semibold text-foreground">{current.title}</h2>
            <StatusPill part={current} />
          </div>

          <div className="mt-4">
            {current.driveFileId ? (
              <SessionDriveVideo
                key={current.watchKey}
                driveFileId={current.driveFileId}
                title={chapter.subject + " " + (chapter.label ?? "Chapter " + chapter.chapterNum) + ": " + current.title}
              />
            ) : (
              <div className="flex aspect-video w-full flex-col items-center justify-center rounded-xl border border-dashed border-border bg-muted/40 p-6 text-center">
                <Clock className="h-8 w-8 text-muted-foreground" />
                <p className="mt-2 text-sm font-semibold text-foreground">
                  {current.kind === "summary"
                    ? "Chapter summary coming soon"
                    : current.kind === "topic"
                      ? "This topic video is coming soon"
                      : "The questions video is coming soon"}
                </p>
                <p className="mt-1 max-w-md text-xs text-muted-foreground">
                  It will play here automatically once it is recorded and added to the library.
                </p>
              </div>
            )}
          </div>

          {current.kind === "questions" && (
            <div className="mt-5 rounded-xl border border-border bg-background p-4">
              <div className="flex items-center gap-2">
                <ListChecks className="h-4 w-4 text-primary" />
                <h3 className="text-sm font-semibold text-foreground">Jump to a question</h3>
              </div>
              {questionItems.length > 0 ? (
                <>
                  <ol className="mt-3 grid gap-2 sm:grid-cols-2">
                    {questionItems.map((q) => {
                      const t = formatDuration(q.startSec) ?? "0:00";
                      const canOpen = Boolean(current.driveFileId);
                      const inner = (
                        <>
                          <span className="font-medium text-foreground">
                            Q{q.num}. {q.label}
                          </span>
                          <span className="ml-2 inline-flex items-center gap-1 text-xs text-muted-foreground">
                            <Clock className="h-3 w-3" /> {t}
                            {canOpen && <ExternalLink className="h-3 w-3" />}
                          </span>
                        </>
                      );
                      return (
                        <li key={String(q.num) + q.label}>
                          {canOpen ? (
                            <a
                              href={
                                "https://drive.google.com/file/d/" +
                                encodeURIComponent(current.driveFileId ?? "") +
                                "/view?t=" +
                                Math.max(0, Math.floor(q.startSec)) +
                                "s"
                              }
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center justify-between rounded-lg border border-border/70 px-3 py-2 text-sm hover:bg-muted"
                            >
                              {inner}
                            </a>
                          ) : (
                            <div className="flex items-center justify-between rounded-lg border border-border/70 px-3 py-2 text-sm">
                              {inner}
                            </div>
                          )}
                        </li>
                      );
                    })}
                  </ol>
                  <p className="mt-3 text-xs text-muted-foreground">
                    These are timings, not seek buttons. The embedded Google Drive player cannot be moved
                    to a time from this page. Opening a question starts that video at the listed time in Google Drive.
                  </p>
                </>
              ) : (
                <p className="mt-2 text-sm text-muted-foreground">
                  The question list with start times will appear here once the questions video is ready.
                </p>
              )}
            </div>
          )}

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            {prevPart ? (
              <Link
                href={partHref(chapter, prevPart)}
                scroll={false}
                className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-background px-4 py-2 text-sm font-semibold text-foreground hover:bg-muted"
              >
                <ArrowLeft className="h-4 w-4" /> Previous: {prevPart.label}
              </Link>
            ) : prevChapter ? (
              <Link
                href={prevChapter.href}
                className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-background px-4 py-2 text-sm font-semibold text-foreground hover:bg-muted"
              >
                <ArrowLeft className="h-4 w-4" /> Previous chapter
              </Link>
            ) : (
              <span />
            )}

            {current.status === "ready" && (
              <button
                type="button"
                onClick={() => setWatchState(current.watchKey, !currentWatched)}
                className={
                  "inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-sm font-semibold transition " +
                  (currentWatched
                    ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                    : "border-border bg-background text-foreground hover:bg-muted")
                }
              >
                <CheckCircle2 className="h-4 w-4" />
                {currentWatched ? "Watched" : "Mark as watched"}
              </button>
            )}

            {nextPart ? (
              <Link
                href={partHref(chapter, nextPart)}
                scroll={false}
                className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90"
              >
                Next: {nextPart.label} <ArrowRight className="h-4 w-4" />
              </Link>
            ) : nextChapter ? (
              <Link
                href={nextChapter.href}
                className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90"
              >
                Next chapter <ArrowRight className="h-4 w-4" />
              </Link>
            ) : (
              <span />
            )}
          </div>
        </section>
      )}

      {isLast && nextChapter && (
        <Link
          href={nextChapter.href}
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-primary/30 bg-primary/5 p-5 transition hover:bg-primary/10"
        >
          <div className="flex items-center gap-3">
            <PlayCircle className="h-7 w-7 text-primary" />
            <div>
              <p className="text-sm font-semibold text-primary">Up next</p>
              <p className="text-sm text-foreground">
                {nextChapter.subject} · {nextChapter.label ?? "Chapter " + nextChapter.chapterNum}: {nextChapter.title}
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary">
            Go to chapter <ArrowRight className="h-4 w-4" />
          </span>
        </Link>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-foreground">
            {chapter.bookOverview ? "Book overview" : "1. Start Here: " + chapter.summary.label}
          </h2>
          <p className="text-xs text-muted-foreground">
            {chapter.overviewOnly ? "A quick overview." : "A quick overview of the whole chapter."}
          </p>
          {(chapter.bookOverview ? chapter.parts : [chapter.summary]).map((p) => (
            <PartRow
              key={p.key}
              chapter={chapter}
              part={p}
              current={current?.key === p.key}
              watched={watched.has(p.watchKey)}
            />
          ))}
        </section>

        {chapter.pieces && (
          <section className="space-y-3 lg:col-span-2">
            <h2 className="text-lg font-bold text-foreground">2. Readings in this Unit</h2>
            <div className="space-y-2">
              {chapter.pieces.map((p) => (
                <Link
                  key={p.id}
                  href={p.href}
                  className="flex items-center justify-between gap-3 rounded-xl border border-border/70 bg-background px-3.5 py-2.5 text-sm transition hover:bg-muted"
                >
                  <span>
                    <span className="block text-xs font-semibold text-primary">{p.label}</span>
                    <span className="block font-medium text-foreground">{p.title}</span>
                  </span>
                  <StatusPill part={p.summary} />
                </Link>
              ))}
            </div>
          </section>
        )}

        {!chapter.overviewOnly && (
        <>
        {chapter.topics.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-foreground">2. Learn Topic by Topic</h2>
          <p className="text-xs text-muted-foreground">Each topic explained slowly, one video at a time.</p>
          <div className="space-y-2">
            {chapter.topics.map((t) => (
              <PartRow
                key={t.key}
                chapter={chapter}
                part={t}
                current={current?.key === t.key}
                watched={watched.has(t.watchKey)}
              />
            ))}
          </div>
        </section>
        )}

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-foreground">{chapter.topics.length > 0 ? "3" : "2"}. Practice: Questions</h2>
          <p className="text-xs text-muted-foreground">Every exercise question solved step by step.</p>
          {(chapter.questionParts ?? [chapter.questions]).map((p) => (
            <PartRow
              key={p.key}
              chapter={chapter}
              part={p}
              current={current?.key === p.key}
              watched={watched.has(p.watchKey)}
            />
          ))}
          {chapter.kidStudioApp && (
            <p className="text-xs text-muted-foreground">
              <span className="font-medium text-foreground">Kid Coding Studio activity:</span>{" "}
              {chapter.kidStudioApp}
            </p>
          )}
        </section>
        </>
        )}
      </div>
    </div>
  );
}

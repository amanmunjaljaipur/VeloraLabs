"use client";

import { useClass6Progress } from "@/components/ncert/class6-progress";
import type { LibraryChapter, LibrarySubject } from "@/lib/ncert/class6-library";
import { class6SubjectAvailable, formatDuration } from "@/lib/ncert/class6-library";
import { CheckCircle2, PlayCircle, Search } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

function chapterMatches(chapter: LibraryChapter, q: string) {
  if (!q) return true;
  const hay = [
    chapter.title,
    chapter.label ?? "",
    ...(chapter.pieces ?? []).map((p) => (p.label ?? "") + " " + p.title),
    "chapter " + chapter.chapterNum,
    chapter.subject,
    chapter.anchorStory ?? "",
    ...chapter.topics.map((t) => t.key + " " + t.title),
  ]
    .join(" ")
    .toLowerCase();
  return q
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => hay.includes(word));
}

function ProgressBar({ done, total }: { done: number; total: number }) {
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  return (
    <div className="mt-3">
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>
          {done} of {total} watched
        </span>
        <span>{pct}%</span>
      </div>
      <div
        className="mt-1 h-2 w-full overflow-hidden rounded-full bg-muted"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct}
      >
        <div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: pct + "%" }} />
      </div>
    </div>
  );
}

function ChapterCard({ chapter, watched }: { chapter: LibraryChapter; watched: Set<string> }) {
  const done = chapter.parts.filter((p) => watched.has(p.watchKey)).length;
  const summaryReady = chapter.summary.status === "ready";
  const topicReady = chapter.topics.filter((t) => t.status === "ready").length;
  return (
    <Link
      href={chapter.href}
      className="group flex flex-col rounded-2xl border border-border bg-card p-5 transition hover:border-primary/50 hover:shadow-sm"
    >
      <div className="flex items-start justify-between gap-3">
        <span className="rounded-lg bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
          {chapter.label ?? "Chapter " + chapter.chapterNum}
        </span>
        <span
          className={
            summaryReady
              ? "rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-300"
              : "rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground"
          }
        >
          {summaryReady ? (chapter.overviewOnly ? chapter.summary.label + " ready" : "Summary ready") : "Coming soon"}
        </span>
      </div>
      <h3 className="mt-3 text-lg font-semibold text-foreground group-hover:text-primary">{chapter.title}</h3>
      {chapter.anchorStory && (
        <p className="mt-1 text-xs text-muted-foreground">Story: {chapter.anchorStory}</p>
      )}
      <p className="mt-3 text-sm text-muted-foreground">
        {chapter.readyCount} of {chapter.totalCount} videos ready
        {chapter.summary.durationSec ? " · Summary " + formatDuration(chapter.summary.durationSec) : ""}
      </p>
      {chapter.pieces ? (
        <ul className="mt-3 space-y-1.5 border-t border-border/70 pt-3 text-sm">
          {chapter.pieces.map((p) => (
            <li key={p.id} className="flex items-start justify-between gap-2">
              <span className="text-foreground">
                {p.label} {p.title}
              </span>
              <span className="shrink-0 text-xs text-muted-foreground">
                {p.summary.status === "ready" ? "Ready" : "Coming soon"}
              </span>
            </li>
          ))}
        </ul>
      ) : chapter.overviewOnly ? null : (
      <p className="mt-1 text-xs text-muted-foreground">
        Summary {summaryReady ? "ready" : "coming soon"} ·{" "}
        {chapter.topics.length > 0
          ? topicReady + " of " + chapter.topics.length + " topic videos ready"
          : "Topic videos coming soon"}{" "}
        · Questions{" "}
        {chapter.questionParts
          ? chapter.questionParts.filter((p) => p.status === "ready").length +
            " of " +
            chapter.questionParts.length +
            " parts ready"
          : chapter.questions.status === "ready"
            ? "ready"
            : "coming soon"}
      </p>
      )}
      <div className="mt-auto">
        <ProgressBar done={done} total={chapter.totalCount} />
      </div>
    </Link>
  );
}

export function Class6LibraryHome({ subjects }: { subjects: LibrarySubject[] }) {
  const { watched, last, loaded } = useClass6Progress();
  const [active, setActive] = useState(subjects[0]?.id ?? "");
  const [query, setQuery] = useState("");

  const searching = query.trim().length > 0;
  const visibleSubjects = useMemo(() => {
    if (searching) {
      return subjects
        .map((s) => ({
          ...s,
          chapters: s.chapters.filter((c) => chapterMatches(c, query.trim())),
          bookOverviews: s.bookOverviews?.filter((o) => {
            const hay = (o.title + " " + o.label + " " + s.subject + " " + s.book).toLowerCase();
            return query.trim().toLowerCase().split(/\s+/).every((w) => hay.includes(w));
          }),
        }))
        .filter((s) => s.chapters.length > 0 || Boolean(s.bookOverviews?.length));
    }
    return subjects.filter((s) => s.id === active);
  }, [subjects, active, query, searching]);

  return (
    <div className="mt-8 space-y-8">
      {loaded && last && (
        <Link
          href={last.href}
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-primary/30 bg-primary/5 p-4 transition hover:bg-primary/10 sm:p-5"
        >
          <div className="flex items-center gap-3">
            <PlayCircle className="h-8 w-8 shrink-0 text-primary" />
            <div>
              <p className="text-sm font-semibold text-primary">Continue where you left off</p>
              <p className="text-sm text-foreground">
                {last.subject} · Chapter {last.chapterNum}: {last.chapterTitle}
              </p>
              <p className="text-xs text-muted-foreground">
                {last.partLabel}
                {last.partTitle && last.partTitle !== last.chapterTitle ? " · " + last.partTitle : ""}
              </p>
            </div>
          </div>
          <span className="rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
            Resume
          </span>
        </Link>
      )}

      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search a chapter or topic, e.g. fractions or magnets"
          aria-label="Search chapters and topics"
          className="w-full rounded-xl border border-border bg-background py-2.5 pl-10 pr-3 text-sm text-foreground outline-none focus:border-primary"
        />
      </div>

      {!searching && (
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Subjects">
          {subjects.map((s) => {
            const selected = s.id === active;
            const anyReady = class6SubjectAvailable(s);
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActive(s.id)}
                className={
                  "rounded-full border px-4 py-2 text-sm font-medium transition " +
                  (selected
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-foreground hover:bg-muted")
                }
              >
                {s.tabLabel}
                {!anyReady && (
                  <span
                    className={
                      "ml-2 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide " +
                      (selected ? "bg-primary-foreground/20" : "bg-muted text-muted-foreground")
                    }
                  >
                    Coming soon
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}

      {visibleSubjects.length === 0 && (
        <p className="rounded-xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
          No chapter or topic matches &quot;{query}&quot;. Try another word.
        </p>
      )}

      {visibleSubjects.map((s) => (
        <section key={s.id} id={s.id} className="space-y-4">
          <div className="border-b border-border pb-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-primary">{s.priority}</p>
            <h2 className="mt-1 text-2xl font-bold text-foreground">
              {s.subject} — <span className="font-normal italic">{s.book}</span>
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {s.id === "english"
                ? s.readyChapters +
                  " of " +
                  s.chapters.length +
                  " unit overviews ready · " +
                  s.chapters.flatMap((c) => c.pieces ?? []).filter((p) => p.summary.status === "ready").length +
                  " of " +
                  s.chapters.flatMap((c) => c.pieces ?? []).length +
                  " reading summaries ready"
                : s.id === "nep-skills-languages"
                  ? s.readyChapters + " of " + s.chapters.length + " book overviews ready"
                  : s.readyChapters > 0 || s.bookOverviews?.some((o) => o.status === "ready")
                    ? s.readyChapters + " of " + s.chapters.length + " chapter summaries ready"
                    : "Chapter videos coming soon"}
            </p>
          </div>
          {s.bookOverviews && s.bookOverviews.length > 0 && (
            <section className="space-y-3" aria-label="Book overview">
              <h3 className="text-lg font-bold text-foreground">Book overview</h3>
              <div className="grid gap-3 sm:grid-cols-2">
                {s.bookOverviews.map((o) => (
                  <Link
                    key={o.key}
                    href={o.href}
                    className="flex items-start justify-between gap-3 rounded-xl border border-border bg-card p-4 transition hover:border-primary/50"
                  >
                    <span>
                      <span className="block text-xs font-semibold text-primary">{o.label}</span>
                      <span className="mt-1 block font-medium text-foreground">{o.title}</span>
                    </span>
                    <span className="shrink-0 text-xs text-muted-foreground">
                      {o.status === "ready"
                        ? (watched.has(o.watchKey) ? "Watched · " : "Ready · ") + (formatDuration(o.durationSec) ?? "")
                        : "Coming soon"}
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}
          {s.id === "hindi" && <h3 className="text-lg font-bold text-foreground">Chapters</h3>}
          <div className="grid gap-4 sm:grid-cols-2">
            {s.chapters.map((c) => (
              <ChapterCard key={c.id} chapter={c} watched={watched} />
            ))}
          </div>
        </section>
      ))}

      <p className="flex items-start gap-2 text-xs text-muted-foreground">
        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
        Watched ticks and progress are saved in this browser on this device.
      </p>
    </div>
  );
}

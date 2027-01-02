import { NcertClassPicker } from "@/components/ncert/NcertClassPicker";
import { NcertComingSoon } from "@/components/ncert/NcertComingSoon";
import { NcertSearch } from "@/components/ncert/NcertSearch";
import {
  getNcertPublicLibrary,
  getNcertSearchIndex,
  ncertClassHasContent,
  ncertLibraryPath,
  NCERT_CLASS_NUMBERS,
  type NcertClassNumber,
} from "@/lib/ncert/ncert-classes";
import Link from "next/link";
import { Suspense } from "react";

export function ncertAvailability(): Record<number, boolean> {
  return Object.fromEntries(NCERT_CLASS_NUMBERS.map((n) => [n, ncertClassHasContent(n)]));
}

export function NcertPublicClassPage({ classNum }: { classNum: NcertClassNumber }) {
  const available = ncertAvailability();
  if (!ncertClassHasContent(classNum)) {
    return (
      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <p className="text-sm font-medium text-muted-foreground">For schools and parents</p>
        <h1 className="mt-2 text-3xl font-bold text-foreground">Class {classNum} NCERT chapter videos</h1>
        <NcertComingSoon classNum={classNum} mode="public" available={available} />
      </main>
    );
  }

  const library = getNcertPublicLibrary(classNum);
  const docs = getNcertSearchIndex();

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <p className="text-sm font-medium text-muted-foreground">For schools and parents</p>
      <h1 className="mt-2 text-3xl font-bold text-foreground">Class {classNum} NCERT chapter videos</h1>
      <p className="mt-3 max-w-3xl text-muted-foreground">
        Browse the chapters that are published. Full videos open in the signed-in library.
      </p>
      <div className="mt-6">
        <NcertClassPicker current={classNum} mode="public" available={available} />
      </div>
      <div className="mt-6">
        <Suspense fallback={null}>
          <NcertSearch docs={docs} classNum={classNum} />
        </Suspense>
      </div>
      <div className="mt-8 space-y-8">
        {library.map((s) => (
          <section key={s.id}>
            <h2 className="text-xl font-bold text-foreground">{s.subject}</h2>
            <p className="text-sm text-muted-foreground">{s.book}</p>
            <ul className="mt-3 grid gap-3 sm:grid-cols-2">
              {s.chapters.map((c) => (
                <li key={c.id} className="rounded-xl border border-border bg-card p-4">
                  <p className="text-xs font-semibold text-primary">{c.label ?? "Chapter " + c.chapterNum}</p>
                  <p className="mt-1 font-medium text-foreground">
                    <Link href={ncertLibraryPath(classNum) + "/" + s.id + "/" + c.chapterNum} className="hover:underline">
                      {c.title}
                    </Link>
                  </p>
                  <p className="mt-2 text-xs text-muted-foreground">
                    {c.readyCount} of {c.totalCount} videos ready
                  </p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <p className="mt-6 text-sm text-muted-foreground">
        More chapters are coming soon. Subjects not listed here are also coming soon.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href={ncertLibraryPath(classNum)} className="inline-flex min-h-11 items-center rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
          Open the signed-in library
        </Link>
        <Link href="/free-session" className="inline-flex min-h-11 items-center rounded-xl border border-border px-4 py-2 text-sm font-semibold">
          Book a free live demo session
        </Link>
        <a href="mailto:contact@verlinlabs.com" className="inline-flex min-h-11 items-center rounded-xl border border-border px-4 py-2 text-sm font-semibold">
          Ask about this for your school
        </a>
      </div>
    </main>
  );
}

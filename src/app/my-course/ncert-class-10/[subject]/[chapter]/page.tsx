import { auth } from "@/auth";
import { Class6ChapterView } from "@/components/ncert/Class6ChapterView";
import { NcertChapterExtras } from "@/components/ncert/NcertChapterExtras";
import { devanagariFont } from "@/lib/ncert/class6-devanagari";
import {
  getNcertChapter,
  getNcertLibrary,
  ncertLibraryPath,
} from "@/lib/ncert/ncert-classes";
import { getNextClass6Chapter, getPrevClass6Chapter } from "@/lib/ncert/class6-library";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Class 10 NCERT Chapter",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false, noimageindex: true } },
};

export function generateStaticParams() {
  return getNcertLibrary(10).flatMap((s) =>
    s.chapters
      .flatMap((c) => [c, ...(c.pieces ?? [])])
      .map((c) => ({ subject: s.id, chapter: c.href.split("/").pop()! }))
      .concat(s.bookOverviews?.length ? [{ subject: s.id, chapter: "book-overview" }] : []),
  );
}

export default async function Page({
  params,
}: {
  params: Promise<{ subject: string; chapter: string }>;
}) {
  const { subject, chapter } = await params;
  const session = await auth();
  if (!session?.user) {
    redirect("/login?callbackUrl=" + encodeURIComponent(ncertLibraryPath(10) + "/" + subject + "/" + chapter));
  }
  const found = getNcertChapter(10, subject, chapter);
  if (!found) notFound();
  const subjects = getNcertLibrary(10);
  const next = getNextClass6Chapter(found, subjects);
  const prev = getPrevClass6Chapter(found, subjects);
  const link = (c: typeof next) =>
    c ? { href: c.href, subject: c.subject, chapterNum: c.chapterNum, title: c.title, label: c.label } : null;

  return (
    <main className={devanagariFont.variable + " class6-library mx-auto max-w-5xl px-4 py-10 sm:px-6"}>
      <Suspense fallback={<p className="text-sm text-muted-foreground">Loading chapter…</p>}>
        <Class6ChapterView chapter={found} prevChapter={link(prev)} nextChapter={link(next)} />
        <div className="mt-8">
          <NcertChapterExtras chapter={found} />
        </div>
      </Suspense>
    </main>
  );
}

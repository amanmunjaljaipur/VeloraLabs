import { devanagariFont } from "@/lib/ncert/class6-devanagari";
import { auth } from "@/auth";
import { Class6ChapterView } from "@/components/ncert/Class6ChapterView";
import { NcertChapterExtras } from "@/components/ncert/NcertChapterExtras";
import {
  CLASS6_LIBRARY_BASE,
  getClass6Chapter,
  getClass6Library,
  getNextClass6Chapter,
  getPrevClass6Chapter,
} from "@/lib/ncert/class6-library";
import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Class 6 NCERT Chapter",
  description: "Private Class 6 NCERT chapter page for signed-in Verlin Labs students and partner schools.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
};

export function generateStaticParams() {
  return getClass6Library().flatMap((s) =>
    s.chapters
      .flatMap((c) => [c, ...(c.pieces ?? [])])
      .map((c) => ({ subject: s.id, chapter: c.href.split("/").pop()! }))
      .concat(s.bookOverviews?.length ? [{ subject: s.id, chapter: "book-overview" }] : []),
  );
}

export default async function MyCourseNcertClass6ChapterPage({
  params,
}: {
  params: Promise<{ subject: string; chapter: string }>;
}) {
  const { subject, chapter } = await params;
  const session = await auth();
  if (!session?.user) {
    redirect(
      "/login?callbackUrl=" +
        encodeURIComponent(CLASS6_LIBRARY_BASE + "/" + subject + "/" + chapter),
    );
  }

  const found = getClass6Chapter(subject, chapter);
  if (!found) notFound();

  const next = getNextClass6Chapter(found);
  const prev = getPrevClass6Chapter(found);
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

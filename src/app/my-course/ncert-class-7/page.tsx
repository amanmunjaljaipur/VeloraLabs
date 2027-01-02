import { auth } from "@/auth";
import { Class6LibraryHome } from "@/components/ncert/Class6LibraryHome";
import { NcertClassPicker } from "@/components/ncert/NcertClassPicker";
import { NcertComingSoon } from "@/components/ncert/NcertComingSoon";
import { NcertSearch } from "@/components/ncert/NcertSearch";
import { ncertAvailability } from "@/components/ncert/NcertPublicClassPage";
import { devanagariFont } from "@/lib/ncert/class6-devanagari";
import { getNcertLibrary, getNcertSearchIndex, ncertClassHasContent } from "@/lib/ncert/ncert-classes";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Class 7 NCERT Chapter Library",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false, noimageindex: true } },
};

export default async function Page() {
  const session = await auth();
  if (!session?.user) {
    redirect("/login?callbackUrl=/my-course/ncert-class-7");
  }
  const classNum = 7 as const;
  const available = ncertAvailability();
  const subjects = getNcertLibrary(classNum);

  return (
    <main className={devanagariFont.variable + " class6-library mx-auto max-w-5xl px-4 py-10 sm:px-6"}>
      <p className="text-sm font-medium text-muted-foreground">Private student and school library</p>
      <h1 className="mt-2 text-3xl font-bold text-foreground">Class 7 NCERT Chapter Video Library</h1>
      <div className="mt-6">
        <NcertClassPicker current={classNum} mode="library" available={available} />
      </div>
      {!ncertClassHasContent(classNum) ? (
        <NcertComingSoon classNum={classNum} mode="library" available={available} />
      ) : (
        <>
          <div className="mt-6">
            <Suspense fallback={null}>
              <NcertSearch docs={getNcertSearchIndex()} classNum={classNum} />
            </Suspense>
          </div>
          <Class6LibraryHome subjects={subjects} classNum={classNum} />
          <p className="mt-6 text-sm text-muted-foreground">
            More chapters are coming soon. Subjects not listed here are also coming soon.
          </p>
          <p className="mt-8 text-sm">
            <Link href="/my-course/teacher" className="font-medium text-primary underline">Teacher view</Link>
          </p>
        </>
      )}
    </main>
  );
}

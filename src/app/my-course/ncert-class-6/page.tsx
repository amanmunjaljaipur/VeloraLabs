import { devanagariFont } from "@/lib/ncert/class6-devanagari";
import { auth } from "@/auth";
import { Class6LibraryHome } from "@/components/ncert/Class6LibraryHome";
import { NcertClassPicker } from "@/components/ncert/NcertClassPicker";
import { NcertSearch } from "@/components/ncert/NcertSearch";
import { ncertAvailability } from "@/components/ncert/NcertPublicClassPage";
import { getNcertSearchIndex } from "@/lib/ncert/ncert-classes";
import { Suspense } from "react";
import { getClass6Library } from "@/lib/ncert/class6-library";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Class 6 NCERT Chapter Library",
  description: "Private chapter-by-chapter Class 6 NCERT video library for signed-in Verlin Labs students and partner schools.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
};

export default async function MyCourseNcertClass6Page() {
  const session = await auth();
  if (!session?.user) {
    redirect("/login?callbackUrl=/my-course/ncert-class-6");
  }

  const subjects = getClass6Library();

  return (
    <main className={devanagariFont.variable + " class6-library mx-auto max-w-5xl px-4 py-10 sm:px-6"}>
      <p className="text-sm font-medium text-muted-foreground">Private student &amp; school library</p>
      <h1 className="mt-2 text-3xl font-bold text-foreground">
        Class 6 NCERT Chapter Video Library
      </h1>
      <p className="mt-3 max-w-3xl text-muted-foreground">
        Pick a subject, open a chapter, and learn in three steps: start with the Chapter Summary, learn
        topic by topic, then practise with the Questions video. Every chapter uses one relatable Indian
        anchor story, original diagrams, and a hands-on{" "}
        <Link href="/kid-studio" className="font-medium text-primary underline">
          Kid Coding Studio
        </Link>{" "}
        mini-app. This library is available only to signed-in users.
      </p>

      <div className="mt-6">
        <NcertClassPicker current={6} mode="library" available={ncertAvailability()} />
      </div>
      <div className="mt-6 flex flex-wrap gap-3 text-sm">
        <Link href="/my-course/teacher" className="font-medium text-primary underline">Teacher view</Link>
      </div>
      <div className="mt-6">
        <Suspense fallback={null}>
          <NcertSearch docs={getNcertSearchIndex()} classNum={6} />
        </Suspense>
      </div>

      <Class6LibraryHome subjects={subjects} classNum={6} />
    </main>
  );
}

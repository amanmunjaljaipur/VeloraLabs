import { auth } from "@/auth";
import { NcertClassPicker } from "@/components/ncert/NcertClassPicker";
import { ncertAvailability } from "@/components/ncert/NcertPublicClassPage";
import { devanagariFont } from "@/lib/ncert/class6-devanagari";
import {
  getNcertLibrary,
  NCERT_CLASS_NUMBERS,
  ncertClassHasContent,
  ncertLibraryPath,
} from "@/lib/ncert/ncert-classes";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "NCERT Teacher View",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false, noimageindex: true } },
};

export default async function TeacherViewPage() {
  const session = await auth();
  if (!session?.user) {
    redirect("/login?callbackUrl=/my-course/teacher");
  }
  const available = ncertAvailability();

  return (
    <main className={devanagariFont.variable + " class6-library mx-auto max-w-5xl px-4 py-10 sm:px-6"}>
      <p className="text-sm font-medium text-muted-foreground">Teacher view</p>
      <h1 className="mt-2 text-3xl font-bold text-foreground">Classroom library</h1>
      <p className="mt-3 max-w-3xl text-muted-foreground">
        Open a chapter in classroom mode for a projector or TV. This view lists only published library content.
        It does not show individual student records.
      </p>
      <div className="mt-6">
        <NcertClassPicker current={6} mode="library" available={available} />
      </div>
      <div className="mt-8 space-y-8">
        {NCERT_CLASS_NUMBERS.map((classNum) => {
          if (!ncertClassHasContent(classNum)) {
            return (
              <section key={classNum} className="rounded-2xl border border-dashed border-border p-5">
                <h2 className="text-lg font-bold text-foreground">Class {classNum}</h2>
                <p className="mt-1 text-sm text-muted-foreground">Coming soon. No chapters are listed until videos are published.</p>
              </section>
            );
          }
          const subjects = getNcertLibrary(classNum);
          return (
            <section key={classNum} className="space-y-4">
              <h2 className="text-xl font-bold text-foreground">Class {classNum}</h2>
              {subjects.map((s) => (
                <div key={s.id}>
                  <h3 className="font-semibold text-foreground">{s.subject}</h3>
                  <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                    {s.chapters.flatMap((c) => [c, ...(c.pieces ?? [])]).map((c) => (
                      <li key={c.id}>
                        <Link
                          href={c.href + (c.href.includes("?") ? "&" : "?") + "classroom=1"}
                          className="flex min-h-11 items-center justify-between rounded-xl border border-border px-3 py-2 text-sm hover:bg-muted"
                        >
                          <span>
                            {c.label ?? "Chapter " + c.chapterNum}: {c.title}
                          </span>
                          <span className="text-xs text-primary">Classroom mode</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <Link href={ncertLibraryPath(classNum)} className="inline-block text-sm font-medium text-primary underline">
                Open Class {classNum} library
              </Link>
            </section>
          );
        })}
      </div>
      <div className="mt-10 rounded-2xl border border-border bg-muted/30 p-5">
        <p className="text-sm text-foreground">For a school demo, book a free live session or write to the schools team.</p>
        <div className="mt-3 flex flex-wrap gap-3">
          <Link href="/free-session" className="inline-flex min-h-11 items-center rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
            Book a free live demo session
          </Link>
          <a href="mailto:contact@verlinlabs.com" className="inline-flex min-h-11 items-center rounded-xl border border-border px-4 py-2 text-sm font-semibold">
            Contact schools
          </a>
        </div>
      </div>
    </main>
  );
}

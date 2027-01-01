import { auth } from "@/auth";
import { SessionDriveVideo } from "@/components/sessions/SessionDriveVideo";
import { CLASS6_NCERT_SUBJECTS } from "@/lib/ncert/class6-catalog";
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

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <p className="text-sm font-medium text-muted-foreground">Private student &amp; school library</p>
      <h1 className="mt-2 text-3xl font-bold text-foreground">
        Class 6 NCERT Chapter Video Library
      </h1>
      <p className="mt-3 max-w-3xl text-muted-foreground">
        Every chapter walks through one relatable Indian anchor story, original diagrams, worked NCERT &amp; school exam questions, real-life connections, and a hands-on{" "}
        <Link href="/kid-studio" className="font-medium text-primary underline">
          Kid Coding Studio
        </Link>{" "}
        mini-app. This library is available only to signed-in users.
      </p>

      <div className="mt-10 space-y-12">
        {CLASS6_NCERT_SUBJECTS.map((subj) => (
          <section key={subj.id} id={subj.id} className="space-y-6">
            <div className="border-b border-border pb-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                {subj.priority}
              </p>
              <h2 className="mt-1 text-2xl font-bold text-foreground">
                {subj.subject} — <span className="italic font-normal">{subj.book}</span>
              </h2>
            </div>

            <ol className="space-y-8">
              {subj.chapters.map((chapter) => (
                <li
                  key={chapter.id}
                  id={chapter.id}
                  className="rounded-2xl border border-border bg-card p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-xl font-semibold text-foreground">
                        Chapter {chapter.chapterNum}: {chapter.title}
                      </h3>
                      {chapter.anchorStory && (
                        <p className="mt-1 text-sm text-muted-foreground">
                          <span className="font-medium text-foreground">Anchor story:</span>{" "}
                          {chapter.anchorStory}
                        </p>
                      )}
                      {chapter.kidStudioApp && (
                        <p className="mt-0.5 text-sm text-muted-foreground">
                          <span className="font-medium text-foreground">Kid Coding Studio activity:</span>{" "}
                          {chapter.kidStudioApp}
                        </p>
                      )}
                    </div>
                    <span
                      className={
                        chapter.status === "ready"
                          ? "rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300"
                          : "rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground"
                      }
                    >
                      {chapter.status === "ready"
                        ? `Recorded (${chapter.duration})`
                        : "In production"}
                    </span>
                  </div>

                  <div className="mt-4">
                    {chapter.driveFileId ? (
                      <SessionDriveVideo
                        driveFileId={chapter.driveFileId}
                        title={`${subj.subject} Chapter ${chapter.chapterNum}: ${chapter.title}`}
                      />
                    ) : (
                      <div className="flex aspect-video w-full flex-col items-center justify-center rounded-xl border border-dashed border-border bg-muted/40 p-6 text-center">
                        <p className="text-sm font-semibold text-foreground">
                          {chapter.status === "ready"
                            ? "Video recorded — Drive embed slot ready"
                            : "Chapter video in production"}
                        </p>
                        <p className="mt-1 max-w-md text-xs text-muted-foreground">
                          {chapter.status === "ready"
                            ? "This chapter has passed audio and visual QC and will play here automatically once its Google Drive file ID is added."
                            : "This chapter is scheduled in the Class 6 NCERT production queue."}
                        </p>
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </main>
  );
}

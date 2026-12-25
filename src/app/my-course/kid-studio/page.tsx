import { auth } from "@/auth";
import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "AI Kid Coding Studio course",
  description: "Private English how-to course for signed-in users.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
};

const LESSONS = [
  { n: "01", title: "Lesson 1: Welcome to the AI Kid Coding Studio", driveId: "1gobHz6ij2H4Tat5qTSkaK2X40qXL6xB8" },
  { n: "02", title: "Lesson 2: How to Ask So the Studio Builds What You Meant", driveId: "1C4aRcPVs-OJ-i7c5H814SAqifWrHT9Gm" },
  { n: "03", title: "Lesson 3: Level 1, Mission to Mars Adventure", driveId: "1g6mCHc_tGJRpDVQmGEPopYg_mu7l8T1z" },
  { n: "04", title: "Lesson 4: Level 1, Celebration Card", driveId: "1VvAObEnjYsUYEsJ0RUxbceiQxNmU_R0D" },
  { n: "05", title: "Lesson 5: Level 2, Cricket Super Over Scoreboard", driveId: "1Tlkj8ond-lD_oaB3yZHxzmJKoXlrtZIN" },
  { n: "06", title: "Lesson 6: Level 2, 60-Second Mental Math Sprint", driveId: "1d8Jpk4dTNCDKO4uBsu6VgIKxtgHOEYWC" },
  { n: "07", title: "Lesson 7: Level 3, Science and GK Quiz Battle", driveId: "1NwCz4X8UvkoRn8_y98_dVWpC0Id5jrqw" },
  { n: "08", title: "Lesson 8: Level 3, Exam Revision Flashcards", driveId: "1-FaX57g5rwqBBZ5WH6qxw_3h_9ky0fgk" },
  { n: "09", title: "Lesson 9: Level 4, Gully Cricket Catcher", driveId: "1rM9-BpDVys25Hc88ouLeksNQQyZyo883" },
  { n: "10", title: "Lesson 10: Level 4, Smart Study Planner", driveId: "1QDeCyZOgFutPh9yqNKFgMVHpd7TZeOZH" },
  { n: "11", title: "Lesson 11: Upgrade, Test, and Fix Your Project", driveId: "1gFs5ZTUkq-vHHHkBndFpyXzxXVSFYyRh" },
  { n: "12", title: "Lesson 12: Build Your Own Idea", driveId: "1_OSKAhlFo82Tgg0992lMr1ZggmHJFmOA" },
  { n: "13", title: "Lesson 13: Keep It Safe, and Show a Parent", driveId: "1Wk9b4PLns0cpxUvS0520Qcp7qKzkf-ol" },
];

export default async function KidStudioCoursePage() {
  const session = await auth();
  if (!session?.user) {
    redirect("/login?callbackUrl=/my-course/kid-studio");
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <p className="text-sm font-medium text-muted-foreground">Private student course</p>
      <h1 className="mt-2 text-3xl font-bold">AI Kid Coding Studio how-to course</h1>
      <p className="mt-3 text-muted-foreground">
        English lessons for Classes 6–12. This page is only for signed-in users.
      </p>
      <ol className="mt-8 space-y-10">
        {LESSONS.map((lesson) => (
          <li key={lesson.n} id={`lesson-${lesson.n}`}>
            <h2 className="mb-3 text-xl font-semibold">{lesson.title}</h2>
            <iframe
              className="aspect-video w-full rounded-xl border border-border bg-black"
              src={`https://drive.google.com/file/d/${lesson.driveId}/preview`}
              title={lesson.title}
              allow="autoplay; fullscreen"
              allowFullScreen
              loading="lazy"
            />
          </li>
        ))}
      </ol>
    </main>
  );
}

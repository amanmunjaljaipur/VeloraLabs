import { auth } from "@/auth";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { VideoLanguageToggle } from "@/components/sessions/VideoLanguageToggle";

export const metadata: Metadata = {
  title: "AI Kid Coding Studio course",
  description: "Private how-to course in English and Hindi for signed-in users.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
};

const LESSONS = [
  { n: "01", title: "Lesson 1: Welcome to the AI Kid Coding Studio", driveId: "1gobHz6ij2H4Tat5qTSkaK2X40qXL6xB8", hindiDriveFileId: "1iq-oW1frDwNTqcStoY2dYF1laCnviiju" },
  { n: "02", title: "Lesson 2: How to Ask So the Studio Builds What You Meant", driveId: "1C4aRcPVs-OJ-i7c5H814SAqifWrHT9Gm", hindiDriveFileId: "17ieWY1nmNHizfYCMVWVsF_sSNPCzpB4N" },
  { n: "03", title: "Lesson 3: Level 1, Mission to Mars Adventure", driveId: "1g6mCHc_tGJRpDVQmGEPopYg_mu7l8T1z", hindiDriveFileId: "1bw1SyK7_wioXEvPSyKI8OprIc6QLg_0n" },
  { n: "04", title: "Lesson 4: Level 1, Celebration Card", driveId: "1VvAObEnjYsUYEsJ0RUxbceiQxNmU_R0D", hindiDriveFileId: "1wTQVDqgT8bE1Ng-fwTfA-Vph982a-kI3" },
  { n: "05", title: "Lesson 5: Level 2, Cricket Super Over Scoreboard", driveId: "1Tlkj8ond-lD_oaB3yZHxzmJKoXlrtZIN", hindiDriveFileId: "1cnQ4RKGrRxhuCx6AdOrwtle2hSoILTHC" },
  { n: "06", title: "Lesson 6: Level 2, 60-Second Mental Math Sprint", driveId: "1d8Jpk4dTNCDKO4uBsu6VgIKxtgHOEYWC", hindiDriveFileId: "1NgnhAdpQhOMbBNc9GXeGgsHX_UPDecnP" },
  { n: "07", title: "Lesson 7: Level 3, Science and GK Quiz Battle", driveId: "1NwCz4X8UvkoRn8_y98_dVWpC0Id5jrqw", hindiDriveFileId: "1by80FkUImulKKh8aGjRSRRceFyDST-q3" },
  { n: "08", title: "Lesson 8: Level 3, Exam Revision Flashcards", driveId: "1-FaX57g5rwqBBZ5WH6qxw_3h_9ky0fgk", hindiDriveFileId: "1KfHyQh-t1jTfibKNE-s2lePptkEU8PRX" },
  { n: "09", title: "Lesson 9: Level 4, Gully Cricket Catcher", driveId: "1rM9-BpDVys25Hc88ouLeksNQQyZyo883", hindiDriveFileId: "1HWsohsA19W3KcDA9Cc_Bl19c7TaTDOQl" },
  { n: "10", title: "Lesson 10: Level 4, Smart Study Planner", driveId: "1QDeCyZOgFutPh9yqNKFgMVHpd7TZeOZH", hindiDriveFileId: "1aKXFDpJPHKdcFzJ7SxYWt6Rt8OS9qjMY" },
  { n: "11", title: "Lesson 11: Upgrade, Test, and Fix Your Project", driveId: "1gFs5ZTUkq-vHHHkBndFpyXzxXVSFYyRh", hindiDriveFileId: "1CrPYNLAn0Dah7c8YygUIdKFTDuGZu8Cc" },
  { n: "12", title: "Lesson 12: Build Your Own Idea", driveId: "1_OSKAhlFo82Tgg0992lMr1ZggmHJFmOA", hindiDriveFileId: "1sMnI7YpcfciDURoBlfFMt3_u17SSMpZ_" },
  { n: "13", title: "Lesson 13: Keep It Safe, and Show a Parent", driveId: "1Wk9b4PLns0cpxUvS0520Qcp7qKzkf-ol", hindiDriveFileId: "1l61uihVdCTWmYCL0U-agbTlajkNeMW3n" },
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
        Lessons in English and Hindi for Classes 6–12. This page is only for signed-in users.
      </p>
      <ol className="mt-8 space-y-10">
        {LESSONS.map((lesson) => (
          <li key={lesson.n} id={`lesson-${lesson.n}`}>
            <h2 className="mb-3 text-xl font-semibold">{lesson.title}</h2>
            <VideoLanguageToggle hindiDriveFileId={lesson.hindiDriveFileId} title={lesson.title} lazy>
              <iframe
                className="aspect-video w-full rounded-xl border border-border bg-black"
                src={`https://drive.google.com/file/d/${lesson.driveId}/preview`}
                title={lesson.title}
                allow="autoplay; fullscreen"
                allowFullScreen
                loading="lazy"
              />
            </VideoLanguageToggle>
          </li>
        ))}
      </ol>
    </main>
  );
}

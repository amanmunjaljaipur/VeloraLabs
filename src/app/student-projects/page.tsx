import { PageHeader } from "@/components/layout/PageHeader";
import { StudentProjectShowcase } from "@/components/sections/StudentProjectShowcase";
import { Button } from "@/components/ui/Button";
import { createMetadata } from "@/lib/seo";
import { STUDENT_PROJECT_SHOWCASE_ENABLED } from "@/lib/student-project-showcase";
import Link from "next/link";
import { notFound } from "next/navigation";

/** Hidden until STUDENT_PROJECT_SHOWCASE_ENABLED is true. Always noindex. */
export const dynamic = "force-dynamic";

export const metadata = createMetadata({
  title: "Student Coding Projects",
  description: "Student vibe-coding projects from Verlin Labs AI classes for Classes 6–12.",
  path: "/student-projects",
  noIndex: true,
});

export default function StudentProjectsPage() {
  if (!STUDENT_PROJECT_SHOWCASE_ENABLED) notFound();

  return (
    <>
      <PageHeader
        eyebrow="Student projects"
        title="Student coding projects"
        subtitle="Small projects students build by describing their ideas in plain English (vibe coding)."
        compact
        align="center"
      />
      <section className="pb-16 md:pb-24">
        <div className="mx-auto max-w-5xl px-4 md:px-8">
          <StudentProjectShowcase />
          <div className="mt-12 flex flex-col gap-3 sm:flex-row">
            <Link href="/free-course/vibe-coding-for-kids">
              <Button size="lg" variant="secondary">Try the free vibe-coding lesson</Button>
            </Link>
            <Link href="/free-session?audience=students">
              <Button size="lg">Book a free live session</Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

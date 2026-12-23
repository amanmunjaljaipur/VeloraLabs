import Link from "next/link";

/** T30: recent parent/student posts that Google has not indexed yet, linked from hub pages. */
export const RECENT_PARENT_POSTS = [
  {
    href: "/blog/winter-break-ai-plan-parents",
    title: "Winter Break AI Plan for Parents: 8 Free Lessons for Classes 6–12",
    note: "A simple plan to explore AI with your child during the holidays.",
  },
  {
    href: "/blog/ai-classes-for-kids-pune",
    title: "AI Classes for Kids in Pune: What Parents Should Look For",
    note: "What to look for in AI classes for Classes 6–12 students in Pune.",
  },
  {
    href: "/blog/free-ai-course-students-parents",
    title: "Free AI Course for School Students in India: A Parent's Guide",
    note: "How families can start the free AI Basics course together.",
  },
] as const;

export function RecentParentGuides({
  heading = "New guides for parents",
  showFreeCourseLink = false,
  className = "",
  marker = "t30",
}: {
  heading?: string;
  showFreeCourseLink?: boolean;
  className?: string;
  marker?: string;
}) {
  const headingId = `${marker}-recent-guides`;
  return (
    <section aria-labelledby={headingId} data-vl40={marker} className={className}>
      <div className="flex flex-wrap items-end justify-between gap-2">
        <h2 id={headingId} className="text-xl font-semibold text-foreground md:text-2xl">
          {heading}
        </h2>
        {showFreeCourseLink ? (
          <Link href="/free-course" className="text-sm font-medium text-teal hover:underline">
            Start the Free AI Basics Course →
          </Link>
        ) : null}
      </div>
      <ul className="mt-4 grid gap-4 sm:grid-cols-3">
        {RECENT_PARENT_POSTS.map((post) => (
          <li key={post.href} className="rounded-xl border border-border bg-muted/20 p-4">
            <Link href={post.href} className="font-medium text-teal hover:underline">
              {post.title}
            </Link>
            <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">{post.note}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

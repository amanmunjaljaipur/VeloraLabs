import { ContentCard } from "@/components/sections/ContentCard";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { getRelatedBlogPosts } from "@/lib/blog/related";
import type { LibraryItem } from "@/lib/content";
import { ArrowRight, MapPin } from "lucide-react";
import Link from "next/link";

type Reader = "parent" | "teacher" | "student";

const CITIES = [
  { label: "AI classes in Pune", href: "/ai-classes-pune" },
  { label: "AI classes in Ahmedabad", href: "/ai-classes-ahmedabad" },
  { label: "AI classes in Jaipur", href: "/ai-classes-jaipur" },
] as const;

function detectReader(item: LibraryItem): Reader {
  const text = [item.slug, item.title, ...(item.tags ?? [])].join(" ").toLowerCase();
  if (/teacher|principal|curriculum|how to teach|for schools|workshops? for schools/.test(text)) return "teacher";
  if (/parent|safe|safety|screen/.test(text)) return "parent";
  return "student";
}

const COPY: Record<Reader, { eyebrow: string; title: string; body: string }> = {
  parent: {
    eyebrow: "For parents",
    title: "Help your child use AI safely and confidently",
    body:
      "Start with our Free AI Basics Course, then join a Free Live Demo Session to see how Verlin Labs teaches Classes 6-12 students to understand AI, check its answers and use it responsibly.",
  },
  teacher: {
    eyebrow: "For teachers and school leaders",
    title: "Bring practical AI learning to your students",
    body:
      "Share the Free AI Basics Course with your Classes 6-12 students and parents, and book a Free Live Demo Session to see how our live classes work before planning next steps for your school.",
  },
  student: {
    eyebrow: "For students and parents",
    title: "Ready to try AI for yourself?",
    body:
      "Classes 6-12 students can start with the Free AI Basics Course. Parents are welcome to join a Free Live Demo Session to see what your child would learn in our live classes.",
  },
};

export async function BlogRelatedAndCta({ item }: { item: LibraryItem }) {
  const related = await getRelatedBlogPosts(item, 3);
  const copy = COPY[detectReader(item)];

  return (
    <>
      {related.length > 0 && (
        <section
          aria-labelledby="related-articles-heading"
          className="section-y border-t border-border bg-background"
        >
          <div className="container-verlin">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-teal">Keep reading</p>
                <h2
                  id="related-articles-heading"
                  className="mt-2 text-2xl font-semibold text-foreground md:text-3xl"
                >
                  Related Articles
                </h2>
              </div>
              <Link href="/blog" className="text-sm font-medium text-teal hover:underline">
                View all articles →
              </Link>
            </div>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((post) => (
                <ContentCard
                  key={post.slug}
                  slug={post.slug}
                  title={post.title}
                  description={post.description}
                  duration={post.duration}
                  level={post.level}
                  type={post.type}
                  image={post.image}
                  publishedAt={post.publishedAt}
                  updatedAt={post.updatedAt}
                  hrefBase="/blog"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      <section aria-labelledby="blog-cta-heading" className="section-y border-t border-border bg-muted/15">
        <div className="container-verlin">
          <div className="mx-auto max-w-4xl rounded-3xl border border-cta-amber/30 bg-gradient-to-br from-cta-amber-light to-transparent p-6 sm:p-8 md:p-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-teal">{copy.eyebrow}</p>
            <h2
              id="blog-cta-heading"
              className="mt-2 text-2xl font-semibold leading-tight text-foreground md:text-3xl"
            >
              {copy.title}
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-text-secondary">{copy.body}</p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink href="/free-session" variant="cta" size="md">
                Book a Free Live Demo Session
                <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href="/free-course" variant="primary" size="md">
                Start the Free AI Basics Course
              </ButtonLink>
              <ButtonLink href="/for-parents" variant="secondary" size="md">
                Guide for parents
              </ButtonLink>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-border/70 pt-5 text-sm text-text-secondary">
              <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                <MapPin className="h-4 w-4 text-teal" aria-hidden />
                Live online classes:
              </span>
              {CITIES.map((city, i) => (
                <span key={city.href} className="inline-flex items-center gap-3">
                  <Link href={city.href} className="font-medium text-teal hover:underline">
                    {city.label}
                  </Link>
                  {i < CITIES.length - 1 && (
                    <span className="text-text-muted/60" aria-hidden>
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

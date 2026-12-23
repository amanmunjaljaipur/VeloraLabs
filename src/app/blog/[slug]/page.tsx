import { BreadcrumbJsonLd } from "@/components/layout/BreadcrumbJsonLd";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { BlogBottomExtras, BlogTopExtras, ProjectsLessonLink, PROJECTS_SPLIT_HEADING } from "@/components/sections/BlogSeoExtras";
import { BlogRelatedAndCta } from "@/components/sections/BlogRelatedAndCta";
import { CourseTrackLinks } from "@/components/sections/CourseTrackLinks";
import { LibraryArticle } from "@/components/sections/LibraryArticle";
import { ArticleJsonLd } from "@/components/seo/ArticleJsonLd";
import { Button } from "@/components/ui/Button";
import { blogPostToLibraryItem, getBlogPostBySlug } from "@/lib/blog/store";
import { getLibraryItem, isLibraryItemHidden } from "@/lib/content";
import { trimMetaDescription } from "@/lib/meta-description";
import { createMetadata } from "@/lib/seo";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

export const dynamic = "force-dynamic";

/**
 * CTR titles (reach backlog T1): these posts rank with impressions but few clicks.
 * Used as the exact <title>; the visible H1 stays the post title.
 */
const SERP_TITLE_OVERRIDES: Record<string, string> = {
  "ai-projects-for-students": "AI Projects for Students: 6 Easy Ideas for Classes 6–12",
  "is-chatgpt-safe-for-students": "Is ChatGPT Safe for Students? A Parent's Guide",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const scheduled = await getBlogPostBySlug(slug);
  if (scheduled?.status === "published") {
    return createMetadata({
      title: SERP_TITLE_OVERRIDES[slug] ?? `${scheduled.title} - Blog`,
      absoluteTitle: Boolean(SERP_TITLE_OVERRIDES[slug]),
      description: trimMetaDescription(scheduled.description),
      keywords: [...scheduled.tags, "Verlin Labs blog"],
      path: `/blog/${slug}`,
      // T10: use the per-post opengraph-image.tsx title card instead of the cover image.
      generatedOgImage: true,
      type: "article",
    });
  }
  const item = getLibraryItem(slug);
  if (!item) return { title: "Not Found" };
  return createMetadata({
    title: SERP_TITLE_OVERRIDES[slug] ?? `${item.title} - Blog`,
    absoluteTitle: Boolean(SERP_TITLE_OVERRIDES[slug]),
    description: trimMetaDescription(item.description),
    keywords: [...item.tags, "Verlin Labs blog"],
    path: `/blog/${slug}`,
    // T10: use the per-post opengraph-image.tsx title card instead of the cover image.
    generatedOgImage: true,
    type: "article",
  });
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const scheduled = await getBlogPostBySlug(slug);
  if (scheduled && scheduled.status !== "published") {
    notFound();
  }

  const item = scheduled
    ? blogPostToLibraryItem(scheduled)
    : getLibraryItem(slug);

  if (!item) notFound();
  // Retired Engineers / PM posts stay reachable by URL but redirect to the schools-only blog.
  const audience = scheduled ? scheduled.audience : item.audience;
  if (isLibraryItemHidden({ audience })) redirect("/blog");

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Blog", href: "/blog" },
    { label: item.title },
  ];

  return (
    <>
      <ArticleJsonLd item={item} />
      <BreadcrumbJsonLd items={breadcrumbs} currentPath={`/blog/${slug}`} />
      <div className="container-verlin border-b border-border/80 bg-hero-mesh py-4">
        <Breadcrumbs items={breadcrumbs} />
      </div>
      <LibraryArticle
        item={item}
        basePath="/blog"
        afterSummary={<BlogTopExtras slug={slug} />}
        afterBody={
          <BlogBottomExtras
            slug={slug}
            bodyText={`${item.bodyMarkdown ?? ""} ${JSON.stringify(item.sections ?? [])}`}
          />
        }
        splitBeforeHeading={slug === "ai-projects-for-students" ? PROJECTS_SPLIT_HEADING : undefined}
        splitInsert={slug === "ai-projects-for-students" ? <ProjectsLessonLink /> : undefined}
      />
      <BlogRelatedAndCta item={item} />
      <CourseTrackLinks className="section-y border-t border-border bg-muted/15" />
      <section className="py-12 text-center">
        <Link href="/blog">
          <Button variant="secondary">← Back to blog</Button>
        </Link>
      </section>
    </>
  );
}

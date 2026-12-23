import { BreadcrumbJsonLd } from "@/components/layout/BreadcrumbJsonLd";
import { PageHeader } from "@/components/layout/PageHeader";
import { BlogClient } from "@/app/blog/BlogClient";
import { BlogCollectionJsonLd } from "@/components/seo/BlogCollectionJsonLd";
import {
  blogPostToLibraryItem,
  getPublishedBlogPosts,
} from "@/lib/blog/store";
import { getLibraryItems, isLibraryItemHidden } from "@/lib/content";
import { staticPageMetadata } from "@/lib/page-metadata";
import { formatContentDateTime } from "@/lib/utils";
import Link from "next/link";
import { RecentParentGuides } from "@/components/sections/RecentParentGuides";
import { Button } from "@/components/ui/Button";

export const dynamic = "force-dynamic";

export const metadata = staticPageMetadata("blog", "/blog");

export default async function BlogPage() {
  const libraryPosts = getLibraryItems().filter((item) =>
    ["Article", "Guide", "Workshop"].includes(item.type)
  );
  const scheduledPublished = (await getPublishedBlogPosts()).map(blogPostToLibraryItem);

  // Prefer scheduled blog posts when slug collides; show newest first
  const bySlug = new Map<string, (typeof libraryPosts)[0] & { href?: string }>();
  for (const post of libraryPosts) {
    bySlug.set(post.slug, { ...post, href: `/blog/${post.slug}` });
  }
  for (const post of scheduledPublished) {
    bySlug.set(post.slug, { ...post, href: `/blog/${post.slug}` });
  }

  const posts = Array.from(bySlug.values())
    // Schools-only: retired Engineers / PM posts are not sent to the public blog at all.
    .filter((post) => !isLibraryItemHidden(post))
    .sort((a, b) =>
    (b.updatedAt ?? b.publishedAt).localeCompare(a.updatedAt ?? a.publishedAt)
  );

  const lastUpdated = posts[0]?.updatedAt ?? posts[0]?.publishedAt ?? null;

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Blog" },
  ];

  return (
    <>
      <BlogCollectionJsonLd />
      <BreadcrumbJsonLd items={breadcrumbs} currentPath="/blog" />
      <PageHeader
        breadcrumbs={breadcrumbs}
        eyebrow="Blog"
        title="Ideas worth understanding"
        subtitle="Plain-language articles on how AI works, using it safely at school, and helping children in Classes 6-12 learn with AI."
        align="center"
        compact
      />


      <div className="container-verlin -mt-2 mb-2 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 py-4 text-sm text-text-secondary">
        <span>{posts.length} articles</span>
        {lastUpdated ? (
          <>
            <span aria-hidden>·</span>
            <span>Latest {formatContentDateTime(lastUpdated)}</span>
          </>
        ) : null}
        <span aria-hidden>·</span>
        <Link href="/library" className="font-medium text-teal hover:underline">
          Full library
        </Link>
      </div>

      <BlogClient posts={posts} />

      {/* T30: prominent crawlable link to the free course hub + links to recent posts. */}
      <div className="container-verlin pb-12 md:pb-16">
        <div
          data-vl40="t30-blog-free-course"
          className="mb-8 flex flex-col gap-4 rounded-2xl border border-accent-teal/30 bg-accent-teal/5 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"
        >
          <div>
            <p className="text-lg font-semibold text-foreground">New to AI? Start with our free course</p>
            <p className="mt-1 text-sm leading-relaxed text-text-secondary">
              Eight short lessons for Classes 6–12 students, in English and Hindi, with activities and quick checks.
              Parents are welcome to learn along.
            </p>
          </div>
          <Link href="/free-course" className="w-full shrink-0 sm:w-auto">
            <Button variant="cta" size="lg" className="w-full sm:w-auto">
              Explore the Free AI Basics Course
            </Button>
          </Link>
        </div>
        <RecentParentGuides marker="t30-blog" />
      </div>
    </>
  );
}

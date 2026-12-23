import { AuthorByline } from "@/components/sections/AuthorByline";
import { BlogMarkdown } from "@/components/sections/BlogMarkdown";
import { ArticleLearningPath } from "@/components/sections/ArticleLearningPath";
import { ShareButtons } from "@/components/sections/ShareButtons";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import type { LibraryItem } from "@/lib/content";
import { formatContentDateTime } from "@/lib/utils";
import { ArrowRight, Calendar } from "lucide-react";
import { libraryCoverAlt } from "@/lib/image-alt";
import { SCHOOLS_ONLY } from "@/lib/tracks";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import Link from "next/link";
import type { ReactNode } from "react";

/** Parses simple `[label](/href)` markdown links inside a paragraph string into real anchors. */
function renderParagraph(text: string) {
  const linkPattern = /\[([^\]]+)\]\(([^)]+)\)/g;
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = linkPattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    const [full, label, href] = match;
    nodes.push(
      <Link
        key={`link-${key++}`}
        href={href}
        className="font-medium text-teal underline decoration-teal/40 underline-offset-2 transition-colors hover:text-accent-teal"
      >
        {label}
      </Link>
    );
    lastIndex = match.index + full.length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

const audienceLabels = {
  all: "Students, parents and teachers",
  students: "Students",
  engineers: "Engineers",
  professionals: "Professionals",
} as const;

interface LibraryArticleProps {
  item: LibraryItem;
  /** Canonical route this article is actually served from - `/library` or `/blog`.
   * Must match the live page URL exactly, or share links (LinkedIn, X, etc.)
   * will point to a 404 and break link previews. */
  basePath?: "/library" | "/blog";
  /** VL-40: optional block rendered right after the summary (near the top of the post). */
  afterSummary?: ReactNode;
  /** VL-40: optional block rendered after the article body. */
  afterBody?: ReactNode;
  /**
   * VL-40: when set and the Markdown body contains this heading line, the body is split
   * there and `splitInsert` is rendered between the two parts.
   */
  splitBeforeHeading?: string;
  splitInsert?: ReactNode;
}

export function LibraryArticle({
  item,
  basePath = "/library",
  afterSummary,
  afterBody,
  splitBeforeHeading,
  splitInsert,
}: LibraryArticleProps) {
  const markdown = item.bodyMarkdown?.trim() ?? "";
  const splitIndex =
    splitBeforeHeading && markdown
      ? markdown.search(new RegExp(`^${splitBeforeHeading.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*$`, "m"))
      : -1;
  const shareUrl = `${basePath}/${item.slug}`;
  return (
    <article>
      <div className="relative h-56 overflow-hidden border-b border-border sm:h-72 md:h-96">
        <OptimizedImage
          src={item.image}
          alt={libraryCoverAlt(item.title, item.type)}
          fill
          aboveFold
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
      </div>

      <div className="mx-auto max-w-3xl px-4 py-10 md:px-8 md:py-14">
        <h1 className="text-3xl font-semibold leading-tight text-foreground md:text-4xl">
          {item.title}
        </h1>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Badge variant="difficulty">{item.level}</Badge>
          <Badge>{item.type}</Badge>
          {SCHOOLS_ONLY && (item.audience === "engineers" || item.audience === "professionals") ? null : (
            <Badge>{audienceLabels[item.audience]}</Badge>
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-text-secondary">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-4 w-4" />
            Published {formatContentDateTime(item.publishedAt)}
          </span>
          {item.updatedAt && (
            <span className="inline-flex items-center gap-1.5">
              Updated {formatContentDateTime(item.updatedAt)}
            </span>
          )}
          <span>{item.duration} read</span>
        </div>

        <p className="mt-6 text-lg leading-relaxed text-text-secondary">{item.summary}</p>

        {afterSummary}

        <ShareButtons url={shareUrl} title={item.title} className="mt-6" />

        <AuthorByline />
        <ArticleLearningPath item={item} />

        <div className="mt-6 flex flex-wrap gap-2">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-text-secondary"
            >
              {tag}
            </span>
          ))}
        </div>

        {markdown ? (
          splitIndex > 0 ? (
            <div className="mt-12">
              <BlogMarkdown markdown={markdown.slice(0, splitIndex)} />
              {splitInsert}
              <BlogMarkdown markdown={markdown.slice(splitIndex)} />
            </div>
          ) : (
          <div className="mt-12">
            <BlogMarkdown markdown={markdown} />
            {splitInsert}
          </div>
          )
        ) : (
        <div className="mt-12 space-y-12">
          {item.sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-xl font-semibold text-foreground md:text-2xl">{section.title}</h2>
              {section.paragraphs?.map((paragraph, index) => (
                <p key={index} className="mt-4 text-base leading-relaxed text-text-secondary">
                  {renderParagraph(paragraph)}
                </p>
              ))}
              {section.bullets && section.bullets.length > 0 && (
                <ul className="mt-4 space-y-2">
                  {section.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-base leading-relaxed text-text-secondary"
                    >
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}
              {section.table && (
                <div className="mt-6 overflow-x-auto rounded-xl border border-border">
                  <table className="w-full border-collapse text-sm">
                    <thead>
                      <tr className="bg-muted/40">
                        {section.table.headers.map((header) => (
                          <th
                            key={header}
                            className="border-b border-border px-4 py-3 text-left font-semibold text-foreground"
                          >
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {section.table.rows.map((row, rowIndex) => (
                        <tr key={rowIndex} className={rowIndex % 2 === 1 ? "bg-muted/15" : undefined}>
                          {row.map((cell, cellIndex) => (
                            <td
                              key={cellIndex}
                              className="border-b border-border/70 px-4 py-3 align-top text-text-secondary"
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {section.cta && (
                <div className="mt-6 flex flex-col items-start gap-4 rounded-2xl border border-cta-amber/30 bg-cta-amber-light px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                  <p className="text-base font-medium leading-relaxed text-foreground">
                    {section.cta.text}
                  </p>
                  <Link href={section.cta.href} className="shrink-0">
                    <Button variant="cta" size="sm" className="whitespace-nowrap">
                      {section.cta.label}
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              )}
            </section>
          ))}
        </div>
        )}

        {afterBody}

        {item.keyTakeaway?.trim() ? (
        <Card className="mt-12 border-teal/30 bg-gradient-to-br from-teal/10 to-transparent">
          <p className="text-xs font-medium uppercase tracking-wider text-teal">Key takeaway</p>
          <p className="mt-3 text-base font-medium leading-relaxed text-foreground">{item.keyTakeaway}</p>
        </Card>
        ) : null}

        <div className="mt-12 border-t border-border pt-8">
          <p className="text-sm text-text-secondary">Found this useful? Pass it along.</p>
          <ShareButtons url={shareUrl} title={item.title} className="mt-3" />
        </div>
      </div>
    </article>
  );
}
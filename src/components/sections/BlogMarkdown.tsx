import { renderBlogMarkdown } from "@/lib/blog/markdown";

/** Server component: renders a manual blog post's Markdown body (sanitized by remark-html). */
export async function BlogMarkdown({ markdown }: { markdown: string }) {
  const html = await renderBlogMarkdown(markdown);
  return <div className="blog-markdown" dangerouslySetInnerHTML={{ __html: html }} />;
}

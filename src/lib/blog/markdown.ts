import { fromMarkdown } from "mdast-util-from-markdown";
import type { BlockContent, DefinitionContent, PhrasingContent, Root, RootContent } from "mdast";
import { remark } from "remark";
import html from "remark-html";
import type { BlogSection } from "@/lib/blog/types";

type MdNode = Root | RootContent | PhrasingContent | BlockContent | DefinitionContent;

export function slugifyBlog(input: string): string {
  let slug = input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 72);
  if (slug.length === 72 && slug.includes("-")) {
    // Cut on a word boundary rather than mid-word.
    slug = slug.replace(/-[^-]*$/, "");
  }
  return slug.replace(/-+$/g, "");
}

export const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function childrenOf(node: MdNode): MdNode[] {
  return "children" in node && Array.isArray(node.children) ? (node.children as MdNode[]) : [];
}

/** Plain text of a node (images contribute their alt text). */
function plainText(node: MdNode): string {
  if (node.type === "image" || node.type === "imageReference") return node.alt ?? "";
  if ("value" in node && typeof node.value === "string" && node.type !== "html") return node.value;
  if (node.type === "break") return " ";
  return childrenOf(node).map(plainText).join("");
}

/** Inline Markdown for a phrasing node - keeps bold, italic, code, links; drops images. */
function inlineMarkdown(node: MdNode): string {
  switch (node.type) {
    case "text":
      return node.value;
    case "strong":
      return `**${childrenOf(node).map(inlineMarkdown).join("")}**`;
    case "emphasis":
      return `*${childrenOf(node).map(inlineMarkdown).join("")}*`;
    case "inlineCode":
      return node.value;
    case "link": {
      const label = childrenOf(node).map(inlineMarkdown).join("");
      return `[${label}](${node.url})`;
    }
    case "break":
      return " ";
    case "image":
    case "imageReference":
      return "";
    case "delete":
      return childrenOf(node).map(inlineMarkdown).join("");
    default:
      if ("value" in node && typeof node.value === "string" && node.type !== "html") return node.value;
      return childrenOf(node).map(inlineMarkdown).join("");
  }
}

function isImageOnlyParagraph(node: MdNode): boolean {
  if (node.type !== "paragraph") return false;
  const kids = childrenOf(node).filter(
    (k) => !(k.type === "text" && k.value.trim() === "")
  );
  return kids.length > 0 && kids.every((k) => k.type === "image" || k.type === "imageReference");
}

function listItemsMarkdown(node: MdNode): string[] {
  const ordered = node.type === "list" && Boolean(node.ordered);
  const start = node.type === "list" && typeof node.start === "number" ? node.start : 1;
  return childrenOf(node).map((item, i) => {
    const text = childrenOf(item)
      .map((child) =>
        child.type === "list"
          ? listItemsMarkdown(child).join(" ")
          : childrenOf(child).map(inlineMarkdown).join("") || plainText(child)
      )
      .join(" ")
      .replace(/\s+/g, " ")
      .trim();
    return ordered ? `${start + i}. ${text}` : text;
  });
}

/**
 * Derive the legacy `sections` structure from Markdown so every existing
 * consumer (reading-time, previews, anything that reads sections) keeps
 * working. Inline images are dropped here - they are rendered from the
 * Markdown body itself.
 */
export function markdownToSections(markdown: string, fallbackTitle: string): BlogSection[] {
  const tree = fromMarkdown(markdown) as Root;
  const sections: BlogSection[] = [];
  let current: BlogSection | null = null;

  const ensure = () => {
    if (!current) {
      current = { title: fallbackTitle, paragraphs: [] };
      sections.push(current);
    }
    return current;
  };

  for (const node of tree.children as MdNode[]) {
    if (node.type === "heading") {
      const title = plainText(node).trim();
      // A leading H1 that repeats the post title is skipped (the page already shows the title).
      if (node.depth === 1 && sections.length === 0 && !current) {
        if (title.toLowerCase() === fallbackTitle.trim().toLowerCase()) continue;
      }
      current = { title: title || fallbackTitle, paragraphs: [] };
      sections.push(current);
      continue;
    }
    if (isImageOnlyParagraph(node) || node.type === "image") continue;

    if (node.type === "list") {
      const items = listItemsMarkdown(node).filter(Boolean);
      if (items.length) {
        const s = ensure();
        s.bullets = [...(s.bullets ?? []), ...items];
      }
      continue;
    }

    if (node.type === "blockquote") {
      const text = childrenOf(node)
        .map((c) => childrenOf(c).map(inlineMarkdown).join(""))
        .join(" ")
        .trim();
      if (text) {
        const s = ensure();
        s.paragraphs = [...(s.paragraphs ?? []), text];
      }
      continue;
    }

    if (node.type === "thematicBreak" || node.type === "html") continue;

    const text = childrenOf(node).map(inlineMarkdown).join("").trim() || plainText(node).trim();
    if (text) {
      const s = ensure();
      s.paragraphs = [...(s.paragraphs ?? []), text];
    }
  }

  // Drop headings that have no content under them (e.g. a "## Four models" followed by "### 1.").
  return sections.filter((s) => (s.paragraphs?.length ?? 0) > 0 || (s.bullets?.length ?? 0) > 0);
}

/** Best-effort Markdown version of legacy sections, used to pre-fill the editor when editing an older post. */
export function sectionsToMarkdown(sections: BlogSection[]): string {
  const blocks: string[] = [];
  for (const s of sections) {
    if (s.title?.trim()) blocks.push(`## ${s.title.trim()}`);
    for (const p of s.paragraphs ?? []) if (p.trim()) blocks.push(p.trim());
    if (s.bullets?.length) blocks.push(s.bullets.map((b) => `- ${b}`).join("\n"));
    if (s.table) {
      const header = `| ${s.table.headers.join(" | ")} |`;
      const sep = `| ${s.table.headers.map(() => "---").join(" | ")} |`;
      const rows = s.table.rows.map((r) => `| ${r.join(" | ")} |`);
      blocks.push([header, sep, ...rows].join("\n"));
    }
    if (s.cta) blocks.push(`${s.cta.text} [${s.cta.label}](${s.cta.href})`);
  }
  return blocks.join("\n\n");
}

export interface MarkdownImageIssue {
  line: number;
  reason: "missing-alt" | "unsafe-url";
  url: string;
}

function isSafeImageUrl(url: string): boolean {
  const u = url.trim();
  if (u.startsWith("/") && !u.startsWith("//")) return true;
  return /^https?:\/\//i.test(u);
}

/** Finds Markdown images with empty alt text or a non-http(s)/relative URL. */
export function findMarkdownImageIssues(markdown: string): MarkdownImageIssue[] {
  const issues: MarkdownImageIssue[] = [];
  const tree = fromMarkdown(markdown) as Root;
  const visit = (node: MdNode) => {
    if (node.type === "image") {
      const line = node.position?.start.line ?? 0;
      if (!(node.alt ?? "").trim()) issues.push({ line, reason: "missing-alt", url: node.url });
      if (!isSafeImageUrl(node.url)) issues.push({ line, reason: "unsafe-url", url: node.url });
    }
    for (const child of childrenOf(node)) visit(child);
  };
  visit(tree);
  return issues;
}

export function estimateMarkdownDuration(markdown: string): string {
  const words = markdown
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/[#>*_`\-|]/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
  const mins = Math.max(5, Math.min(25, Math.round(words / 180)));
  return `${mins} min`;
}

/**
 * Render Markdown to sanitized HTML (remark-html sanitizes by default) for
 * the public blog article. Tables use a small built-in extension because
 * remark-gfm is not installed.
 */
export async function renderBlogMarkdown(markdown: string): Promise<string> {
  const processed = await remark().use(html).process(markdown);
  let out = processed.toString();
  out = renderPipeTables(out);
  // Lazy-load inline images and make them responsive.
  out = out.replace(/<img /g, '<img loading="lazy" decoding="async" ');
  return out;
}

/**
 * Convert GitHub-style pipe tables that remark left as plain paragraphs into
 * <table> markup. Only touches paragraphs whose lines all start with "|".
 */
function renderPipeTables(renderedHtml: string): string {
  return renderedHtml.replace(/<p>(\|[\s\S]*?\|)<\/p>/g, (whole, block: string) => {
    if (!block.split("\n").every((l) => !l.trim() || (l.trim().startsWith("|") && l.trim().endsWith("|")))) {
      return whole;
    }
    const lines = block
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length < 2) return whole;
    const split = (l: string) =>
      l
        .replace(/^\|/, "")
        .replace(/\|$/, "")
        .split("|")
        .map((c) => c.trim());
    const isSep = (l: string) => /^\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)*\|?$/.test(l);
    if (!isSep(lines[1])) return whole;
    const headers = split(lines[0]);
    const rows = lines.slice(2).map(split);
    const thead = `<thead><tr>${headers.map((h) => `<th>${h}</th>`).join("")}</tr></thead>`;
    const tbody = `<tbody>${rows
      .map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`)
      .join("")}</tbody>`;
    return `<div class="blog-md-table"><table>${thead}${tbody}</table></div>`;
  });
}


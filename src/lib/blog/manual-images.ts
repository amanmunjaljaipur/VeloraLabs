import { randomUUID } from "crypto";
import { lookup } from "dns/promises";
import fs from "fs";
import net from "net";
import path from "path";
import sharp from "sharp";
import { isRepoStorageConfigured, writeRepoFile } from "@/lib/blog/github-content";

/** Keep uploads small: Vercel serverless request bodies are capped at ~4.5 MB. */
export const MAX_BLOG_IMAGE_BYTES = 4 * 1024 * 1024;
const MAX_DIMENSION = 1600;
const FETCH_TIMEOUT_MS = 12_000;

const ALLOWED_INPUT = new Set(["jpeg", "png", "webp", "gif", "avif"]);

export interface StoredBlogImage {
  /** Site-relative URL, e.g. /images/blog/manual/abc.webp */
  url: string;
  width: number;
  height: number;
  bytes: number;
  storage: "repo" | "local";
}

export class BlogImageError extends Error {
  status: number;
  constructor(message: string, status = 400) {
    super(message);
    this.status = status;
  }
}

/**
 * Normalise an uploaded/remote image: auto-rotate, cap at 1600px wide,
 * convert to WebP. Animated GIFs keep their animation.
 */
async function normalise(input: Buffer): Promise<{ bytes: Buffer; width: number; height: number }> {
  let meta: sharp.Metadata;
  try {
    meta = await sharp(input, { animated: true }).metadata();
  } catch {
    throw new BlogImageError("That file is not a supported image (use JPG, PNG, WebP, GIF or AVIF).");
  }
  if (!meta.format || !ALLOWED_INPUT.has(meta.format)) {
    throw new BlogImageError("That file is not a supported image (use JPG, PNG, WebP, GIF or AVIF).");
  }
  const animated = (meta.pages ?? 1) > 1;
  const pipeline = sharp(input, { animated }).rotate().resize({
    width: MAX_DIMENSION,
    withoutEnlargement: true,
  });
  const bytes = await pipeline.webp({ quality: 82 }).toBuffer();
  const out = await sharp(bytes, { animated }).metadata();
  return {
    bytes,
    width: out.width ?? 0,
    height: out.pageHeight ?? out.height ?? 0,
  };
}

/**
 * Store a blog image in the repo under public/images/blog/manual/ (one commit
 * via the GitHub API). It is served statically from /images/blog/manual/... once
 * Vercel redeploys; until then next.config's fallback rewrite serves it from
 * raw.githubusercontent.com so the admin preview works right away.
 */
export async function storeBlogImage(input: Buffer, slugHint?: string): Promise<StoredBlogImage> {
  if (input.byteLength === 0) throw new BlogImageError("The image is empty.");
  if (input.byteLength > MAX_BLOG_IMAGE_BYTES) {
    throw new BlogImageError("Image is too large (max 4 MB). Please compress it first.", 413);
  }
  const { bytes, width, height } = await normalise(input);
  const safeSlug = (slugHint ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  const name = `${safeSlug ? `${safeSlug}-` : ""}${Date.now()}-${randomUUID().slice(0, 8)}.webp`;
  const repoPath = `public/images/blog/manual/${name}`;
  const url = `/images/blog/manual/${name}`;

  if (isRepoStorageConfigured()) {
    try {
      await writeRepoFile({
        path: repoPath,
        content: bytes,
        message: `Blog Studio: add image ${name}`,
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : "upload failed";
      throw new BlogImageError(`Could not save the image to the site repo: ${message}`, 502);
    }
    return { url, width, height, bytes: bytes.byteLength, storage: "repo" };
  }

  if (process.env.VERCEL) {
    throw new BlogImageError(
      "Image storage is not connected yet (BLOG_GITHUB_TOKEN missing on Vercel). Use a site path like /images/... instead.",
      503
    );
  }

  // Local dev fallback - write straight into public/ (commit it with your change).
  const abs = path.join(process.cwd(), repoPath);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, bytes);
  return { url, width, height, bytes: bytes.byteLength, storage: "local" };
}

function isPrivateAddress(ip: string): boolean {
  if (net.isIPv4(ip)) {
    const [a, b] = ip.split(".").map(Number);
    return (
      a === 10 ||
      a === 127 ||
      a === 0 ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      (a === 169 && b === 254) ||
      (a === 100 && b >= 64 && b <= 127) ||
      a >= 224
    );
  }
  const v = ip.toLowerCase();
  if (v.startsWith("::ffff:")) return isPrivateAddress(v.slice(7));
  return v === "::1" || v === "::" || v.startsWith("fc") || v.startsWith("fd") || v.startsWith("fe80");
}

async function assertPublicHttpUrl(raw: string): Promise<URL> {
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    throw new BlogImageError("That doesn't look like a valid URL.");
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") {
    throw new BlogImageError("Only http(s) image URLs are supported.");
  }
  const host = url.hostname.replace(/^\[|\]$/g, "");
  if (host === "localhost" || host.endsWith(".localhost") || host.endsWith(".local")) {
    throw new BlogImageError("That URL points to a private address.");
  }
  const addresses = net.isIP(host)
    ? [{ address: host }]
    : await lookup(host, { all: true }).catch(() => {
        throw new BlogImageError("Could not resolve that image URL's host.");
      });
  if (addresses.some((a) => isPrivateAddress(a.address))) {
    throw new BlogImageError("That URL points to a private address.");
  }
  return url;
}

/** Download a remote image (public http/https only) with size and type checks. */
export async function fetchRemoteImage(raw: string): Promise<Buffer> {
  const url = await assertPublicHttpUrl(raw);
  const res = await fetch(url, {
    redirect: "follow",
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    headers: { Accept: "image/*" },
  }).catch(() => {
    throw new BlogImageError("Could not download that image URL.");
  });
  if (!res.ok) throw new BlogImageError(`Could not download that image URL (HTTP ${res.status}).`);
  const type = res.headers.get("content-type") ?? "";
  if (!/^image\//i.test(type)) {
    throw new BlogImageError("That URL does not point to an image.");
  }
  const declared = Number(res.headers.get("content-length") ?? 0);
  if (declared > MAX_BLOG_IMAGE_BYTES * 3) {
    throw new BlogImageError("That image is too large to import (max ~12 MB).", 413);
  }
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.byteLength > MAX_BLOG_IMAGE_BYTES * 3) {
    throw new BlogImageError("That image is too large to import (max ~12 MB).", 413);
  }
  return buf;
}

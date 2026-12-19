/**
 * Minimal GitHub Contents API client used to store Blog Studio posts and images
 * in the repo itself (content/blog/posts.json and public/images/blog/).
 *
 * Why: the site runs on Vercel Hobby, where Vercel Blob has small monthly
 * operation limits. Posts in git are served from the deployment bundle (no
 * per-request storage reads), every change is versioned, and nothing can be
 * suspended by a storage quota. Each admin save is a commit to main, which
 * Vercel auto-deploys (about 2-3 minutes).
 *
 * Env (Vercel, Production):
 *   BLOG_GITHUB_TOKEN   fine-grained token (GITHUB_CONTENT_TOKEN or GITHUB_TOKEN also accepted), only this repo, "Contents: Read and write"
 *   BLOG_GITHUB_REPO    optional, default "amanmunjaljaipur/VeloraLabs"
 *   BLOG_GITHUB_BRANCH  optional, default "main"
 */

const API = "https://api.github.com";

export class RepoStorageError extends Error {
  status: number;
  constructor(message: string, status = 500) {
    super(message);
    this.status = status;
  }
}

export function repoStorageToken(): string | null {
  const t =
    process.env.BLOG_GITHUB_TOKEN?.trim() ||
    process.env.GITHUB_CONTENT_TOKEN?.trim() ||
    process.env.GITHUB_TOKEN?.trim() ||
    "";
  return t || null;
}

export function isRepoStorageConfigured(): boolean {
  return Boolean(repoStorageToken());
}

export function repoStorageRepo(): string {
  return process.env.BLOG_GITHUB_REPO?.trim() || "amanmunjaljaipur/VeloraLabs";
}

export function repoStorageBranch(): string {
  return process.env.BLOG_GITHUB_BRANCH?.trim() || "main";
}

/** Public raw URL for a file on the storage branch (repo is public). */
export function rawRepoUrl(repoPath: string): string {
  return `https://raw.githubusercontent.com/${repoStorageRepo()}/${repoStorageBranch()}/${repoPath}`;
}

function headers(): Record<string, string> {
  const token = repoStorageToken();
  if (!token) {
    throw new RepoStorageError(
      "Blog storage is not connected yet: the BLOG_GITHUB_TOKEN environment variable is missing on Vercel.",
      503
    );
  }
  return {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "verlin-labs-blog-studio",
  };
}

function contentsUrl(repoPath: string): string {
  const encoded = repoPath.split("/").map(encodeURIComponent).join("/");
  return `${API}/repos/${repoStorageRepo()}/contents/${encoded}`;
}

export interface RepoFile {
  content: Buffer;
  sha: string;
}

/** Read a file from the storage branch. Returns null when it does not exist. */
export async function readRepoFile(repoPath: string): Promise<RepoFile | null> {
  const res = await fetch(`${contentsUrl(repoPath)}?ref=${encodeURIComponent(repoStorageBranch())}`, {
    headers: { ...headers(), Accept: "application/vnd.github.raw+json" },
    cache: "no-store",
    signal: AbortSignal.timeout(15_000),
  });
  if (res.status === 404) return null;
  if (!res.ok) {
    throw new RepoStorageError(`GitHub read failed for ${repoPath} (HTTP ${res.status}).`, 502);
  }
  // Raw media type returns the bytes; the sha comes back in the ETag ("<sha>").
  const buf = Buffer.from(await res.arrayBuffer());
  let sha = (res.headers.get("etag") ?? "").replace(/^W\//, "").replace(/"/g, "");
  if (!/^[0-9a-f]{40}$/.test(sha)) {
    const meta = await fetch(`${contentsUrl(repoPath)}?ref=${encodeURIComponent(repoStorageBranch())}`, {
      headers: headers(),
      cache: "no-store",
      signal: AbortSignal.timeout(15_000),
    });
    if (!meta.ok) throw new RepoStorageError(`GitHub read failed for ${repoPath} (HTTP ${meta.status}).`, 502);
    sha = ((await meta.json()) as { sha: string }).sha;
  }
  return { content: buf, sha };
}

/**
 * Create or update a file with one commit on the storage branch.
 * Pass the sha of the version you read; GitHub rejects the write (409) if the
 * file changed in between, so concurrent saves never silently overwrite.
 */
export async function writeRepoFile(input: {
  path: string;
  content: Buffer | string;
  message: string;
  sha?: string | null;
}): Promise<{ sha: string; commitSha: string }> {
  const body = {
    message: input.message,
    content: Buffer.isBuffer(input.content)
      ? input.content.toString("base64")
      : Buffer.from(input.content, "utf8").toString("base64"),
    branch: repoStorageBranch(),
    ...(input.sha ? { sha: input.sha } : {}),
    committer: { name: "Verlin Labs Blog Studio", email: "contact@verlinlabs.com" },
  };
  const res = await fetch(contentsUrl(input.path), {
    method: "PUT",
    headers: { ...headers(), "Content-Type": "application/json" },
    body: JSON.stringify(body),
    cache: "no-store",
    signal: AbortSignal.timeout(20_000),
  });
  if (res.status === 409 || res.status === 422) {
    throw new RepoStorageError("conflict", 409);
  }
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new RepoStorageError(
      `GitHub write failed for ${input.path} (HTTP ${res.status}) ${text.slice(0, 200)}`,
      502
    );
  }
  const json = (await res.json()) as { content: { sha: string }; commit: { sha: string } };
  return { sha: json.content.sha, commitSha: json.commit.sha };
}

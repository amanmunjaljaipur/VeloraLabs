import { get, list, put } from "@vercel/blob";
import { after } from "next/server";
import fs from "fs";
import path from "path";
import {
  getRuntimeDoc,
  putRuntimeDoc,
  putRuntimeDocIfMissing,
  readRuntimeDoc,
} from "@/lib/db/runtime-docs";
import {
  isDatabaseConfigured,
  resolveDurableBackend,
  type DurableBackend,
} from "@/lib/db/postgres";

const CONTENT_DIR = path.join(process.cwd(), "content");
/** Exported so stores that need direct Blob list/delete (e.g. log-store's retention prune) share the same prefix. */
export const BLOB_PREFIX = "verlin-labs/data/";

/**
 * Persistence policy (deploy-safe, cost-aware):
 * 1. DATABASE_URL set → Postgres is primary for all runtime JSON (cheap, survives deploys)
 * 2. Else BLOB_READ_WRITE_TOKEN → Vercel Blob for JSON (legacy / fallback)
 * 3. Local dev without either → content/ filesystem only
 *
 * Binary media (audio/video/images) should use Google Drive (user) or Blob media keys
 * under verlin-labs/avatar-studio|marketing-ai-images — NOT runtime_docs JSON.
 */

/** Runtime data owned by production Blob - never seed from git on Vercel. */
export const RUNTIME_DATA_FILES = new Set([
  "video-progress.json",
  "course-progress.json",
  /** Parent emails for weekly parent progress updates + send log - personal data, never git-seeded */
  "parent-weekly-updates.json",
  "session-documents.json",
  "session-videos.json",
  "video-comments.json",
  "legal-acceptances.json",
  "legal-documents.json",
  "newsletter-subscribers.json",
  "newsletter-editions.json",
  "news-updates.json",
  "newsletter-draft.json",
  "user-roles.json",
  "known-users.json",
  "manual-users.json",
  "password-reset-tokens.json",
  "email-verification-challenges.json",
  "user-module-access.json",
  "crm-data.json",
  "page-analytics.json",
  "chatbot-training.json",
  "chatbot-index.json",
  "cms-custom-registry.json",
  "blog-posts.json",
  "app-builder-projects.json",
  "app-builder-tenants.json",
  /** App Builder ops memory (research + experience) - survives deploys, never git-seeded */
  "app-builder-ops-memory.json",
  /** Super Admin agent pause/resume controls */
  "agent-controls.json",
  /** Free-session bookings - real capacity/slot data, must survive deploys */
  "free-session-bookings.json",
  /** Short-lived OTP challenges for unauthenticated booking confirmation */
  "booking-otp-challenges.json",
  /** Published demo storefronts (App Builder / App Studio) - user-generated */
  "demo-published-stores.json",
  /** Saved demo app customizations - user-generated */
  "demo-apps-customizations.json",
  /** Super-admin-managed session slots, categorized by audience track */
  "booking-slot-templates.json",
  /** User-submitted testimonials awaiting/after admin review */
  "testimonial-submissions.json",
  /** Connected marketing account OAuth tokens (Facebook/Instagram/LinkedIn) - sensitive, admin-only */
  "marketing-accounts.json",
  /** Ledger of posts published through the Marketing Board, with platform post IDs for analytics lookups */
  "marketing-posts.json",
  /** Queue of Marketing Board posts scheduled for later publishing (drained by /api/cron/marketing) */
  "marketing-scheduled-posts.json",
  /** Cached inbox metadata (tags/priority/AI summary) for the Email Suite */
  "marketing-inbox.json",
  /** Connected mailbox IMAP/SMTP credentials for the Email Suite's multi-account inbox - sensitive, admin-only */
  "marketing-mailboxes.json",
  /** Email Suite leads captured from inbox triage / manual entry / website */
  "marketing-leads.json",
  /** Email Suite campaign definitions and send results */
  "marketing-email-campaigns.json",
  /** CAN-SPAM/GDPR unsubscribe suppression list for campaign sends */
  "marketing-email-suppression.json",
  /** Workspace/tenant records - the multi-tenant isolation boundary for the whole Marketing Board */
  "marketing-tenants.json",
  /** Reusable/AI-generated email templates for the Email Suite composer */
  "marketing-email-templates.json",
  /** AI-suggested cold-outreach prospects, pending human confirmation before becoming leads */
  "marketing-prospects.json",
  /** Daily AI Growth Advisor memory - strategy history the LLM reads back for "learns daily" */
  "marketing-growth-memory.json",
  /** Per-tenant ad account IDs + Meta's long-lived user token needed for paid campaign calls - sensitive, admin-only */
  "marketing-ad-accounts.json",
  /** Paid campaign definitions (objective/budget/targeting/creative) and per-platform submission status */
  "marketing-campaigns.json",
  /** Avatar Studio: voice/face-clone + training-data-use consent records - sensitive */
  "avatar-consent.json",
  /** Avatar Studio: video category config (script tone/structure + moderation thresholds) */
  "avatar-categories.json",
  /** Avatar Studio: configurable model + token-cost catalog */
  "avatar-model-catalog.json",
  /** Avatar Studio: per-user token balances */
  "avatar-token-balances.json",
  /** Avatar Studio: token consumption/refund/grant ledger */
  "avatar-token-ledger.json",
  /** Avatar Studio: generation job records (script -> voice -> avatar -> QA -> delivery) */
  "avatar-jobs.json",
  /** Avatar Studio: user-cloned voice/avatar profiles */
  "avatar-clone-profiles.json",
  /** Avatar Studio: continuous correction/rating feedback log - source of the daily training pool */
  "avatar-feedback.json",
  /** Avatar Studio: permanent daily fine-tuning cycle history (data lineage, never auto-deleted) */
  "avatar-training-batches.json",
  /** Avatar Studio: training pause/resume control */
  "avatar-training-settings.json",
  /** Avatar Studio: per-user Google Drive OAuth tokens - sensitive */
  "avatar-storage-connections.json",
  /** Avatar Studio: log of every moderation check (approved + rejected) for the admin moderation queue view */
  "avatar-moderation-log.json",
  /** Avatar Studio: per-user freemium/custom generation endpoint settings */
  "avatar-user-settings.json",
]);

/** Writes that must complete Blob upload before returning (auth / user data). */
const AWAIT_BLOB_PERSIST_FILES = new Set([
  "user-roles.json",
  "known-users.json",
  "manual-users.json",
  "legal-acceptances.json",
  "newsletter-subscribers.json",
  "newsletter-editions.json",
  "newsletter-draft.json",
  "crm-data.json",
  // Chatbot training must land on Blob before response returns (survives deploys)
  "chatbot-training.json",
  "chatbot-index.json",
  "blog-posts.json",
  "app-builder-projects.json",
  "app-builder-tenants.json",
  "app-builder-ops-memory.json",
  "agent-controls.json",
  // Booking capacity/OTP must be strongly consistent - two people reading
  // stale slot counts across serverless instances is exactly the race
  // condition this whole rebuild exists to close.
  "free-session-bookings.json",
  "booking-otp-challenges.json",
  "booking-slot-templates.json",
  "testimonial-submissions.json",
  "marketing-accounts.json",
  "marketing-mailboxes.json",
  "marketing-posts.json",
  // Scheduler claims entries before publishing - a stale read across
  // instances would double-post to real social accounts.
  "marketing-scheduled-posts.json",
  // Suppression must be strongly consistent - a stale read could re-email
  // someone who just unsubscribed.
  "marketing-email-suppression.json",
  "marketing-email-campaigns.json",
  // Tenant membership gates data access for every other store above - must
  // be strongly consistent so a just-added member sees their workspace
  // immediately rather than falling through to "default".
  "marketing-tenants.json",
  "marketing-ad-accounts.json",
  // A stale read here could double-activate (double-spend) or miss a pause
  // across serverless instances - real money, must be strongly consistent.
  "marketing-campaigns.json",
  "avatar-consent.json",
  // Token balance/ledger - a stale read could let a job spend tokens twice
  // or refund incorrectly across serverless instances.
  "avatar-token-balances.json",
  "avatar-token-ledger.json",
  // Job status drives the queue processor - a stale read risks double-
  // processing the same job on two instances.
  "avatar-jobs.json",
  "avatar-storage-connections.json",
  // User endpoint URLs / freemium mode - must be strongly consistent with jobs
  "avatar-user-settings.json",
  // Training batch history is the data-lineage record - must be durable
  // and consistent the moment a cycle runs, not eventually.
  "avatar-training-batches.json",
  "avatar-training-settings.json",
]);

/**
 * Files that may be seeded from the git-tracked content/ copy the first time
 * Postgres has no row for them (a brand-new database). Only for tiny lists that
 * must exist for a feature to work; the seed is written to Postgres once and
 * never overwrites an existing row.
 */
const SEED_FROM_GIT_WHEN_DB_EMPTY = new Set(["newsletter-subscribers.json"]);

const hydrationPromises = new Map<string, Promise<boolean>>();

/**
 * Files whose durable copy could not be read on this instance (e.g. Vercel Blob
 * suspended or erroring). We must never upload this instance's /tmp copy over
 * them, because it may be an empty seed - that would overwrite real data the
 * moment the store comes back. Cleared after a successful hydrate.
 */
const durableReadFailed = new Set<string>();

/** Last successful forced hydrate per file, to throttle forced Blob reads. */
const lastForcedHydrateAt = new Map<string, number>();
/**
 * Forced hydrates within this window reuse the local copy instead of calling
 * Blob again. Writes on the same instance update the local copy immediately.
 * Keeps Hobby Blob read operations bounded (was one uncached read per request).
 */
const FORCED_HYDRATE_TTL_MS = Number(process.env.BLOB_FORCED_HYDRATE_TTL_MS ?? 15_000);

function isVercelRuntime(): boolean {
  return process.env.VERCEL === "1" || Boolean(process.env.VERCEL_ENV);
}

function isBlobEnabled(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

/** When Postgres is configured, skip writing JSON to Blob to cut cost (unless forced). */
function shouldPersistJsonToBlob(): boolean {
  if (!isBlobEnabled()) return false;
  // Explicit dual-write for cutover: DURABLE_JSON_DUAL_WRITE=1
  if (process.env.DURABLE_JSON_DUAL_WRITE === "1") return true;
  // No DB → Blob is the only durable path
  return !isDatabaseConfigured();
}

export function getDurableBackend(): DurableBackend {
  return resolveDurableBackend();
}

function getRuntimeDir(): string {
  return isVercelRuntime()
    ? path.join("/tmp", "verlin-labs-data")
    : CONTENT_DIR;
}

function blobKey(filename: string): string {
  return `${BLOB_PREFIX}${filename}`;
}

async function readBlobContent(pathname: string): Promise<string | null> {
  const result = await get(pathname, { access: "private", useCache: false });
  if (!result || result.statusCode !== 200 || !result.stream) return null;

  const reader = result.stream.getReader();
  const chunks: Uint8Array[] = [];

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (value) chunks.push(value);
  }

  const totalLength = chunks.reduce((sum, chunk) => sum + chunk.length, 0);
  const merged = new Uint8Array(totalLength);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.length;
  }

  return new TextDecoder().decode(merged);
}

/**
 * Session videos/documents are edited by admins but also committed to git
 * (paid-course day uploads). On Vercel they start from the git copy instead of
 * "{}", and src/lib/session-media.ts merges any durable copy on top.
 */
export const GIT_FALLBACK_RUNTIME_FILES = new Set([
  "session-videos.json",
  "session-documents.json",
]);

function shouldSeedFromGit(filename: string): boolean {
  if (!isVercelRuntime()) return true;
  if (GIT_FALLBACK_RUNTIME_FILES.has(filename)) return true;
  return !RUNTIME_DATA_FILES.has(filename);
}

async function persistToBlob(filename: string, content: string): Promise<void> {
  if (!isBlobEnabled()) return;
  if (filename === "page-analytics.json") return; // analytics moved to Vercel Web Analytics
  if (durableReadFailed.has(filename)) {
    console.error(
      `[data-store] Not uploading ${filename} to Blob: its Blob copy could not be read on this instance, so the local copy may be incomplete.`
    );
    return;
  }

  await put(blobKey(filename), content, {
    access: "private",
    addRandomSuffix: false,
    allowOverwrite: true,
  });
}

function scheduleBlobPersist(filename: string, content: string): void {
  if (!isBlobEnabled()) return;

  const upload = () =>
    persistToBlob(filename, content).catch((error) => {
      console.error(`Failed to persist ${filename} to Vercel Blob:`, error);
    });

  try {
    after(upload);
  } catch {
    void upload();
  }
}

function ensureRuntimeDir(): void {
  const runtimeDir = getRuntimeDir();
  if (!fs.existsSync(runtimeDir)) {
    fs.mkdirSync(runtimeDir, { recursive: true });
  }
}

function getRuntimePath(filename: string): string {
  return path.join(getRuntimeDir(), filename);
}

function ensureRuntimeFile(filename: string, defaultContent: string): string {
  ensureRuntimeDir();
  const runtimePath = getRuntimePath(filename);

  if (!fs.existsSync(runtimePath)) {
    if (shouldSeedFromGit(filename)) {
      const seedPath = path.join(CONTENT_DIR, filename);
      if (fs.existsSync(seedPath)) {
        fs.copyFileSync(seedPath, runtimePath);
      } else {
        fs.writeFileSync(runtimePath, `${defaultContent}\n`, "utf8");
      }
    } else {
      fs.writeFileSync(runtimePath, `${defaultContent}\n`, "utf8");
    }
  }

  return runtimePath;
}

/**
 * Load a runtime data file from durable store (Postgres first, else Blob) into /tmp.
 * @param force When true, always re-fetch even if a local /tmp file exists.
 *              Required for multi-instance serverless (empty seed must not block durable).
 */
export async function hydrateFileFromBlob(
  filename: string,
  force = false
): Promise<boolean> {
  // Name kept for call-site compatibility; hydrates from Postgres or Blob.
  return hydrateFileFromDurable(filename, force);
}

export async function hydrateFileFromDurable(
  filename: string,
  force = false
): Promise<boolean> {
  if (!isVercelRuntime()) return false;
  if (!isDatabaseConfigured() && !isBlobEnabled()) return false;

  const runtimePath = getRuntimePath(filename);
  if (!force && fs.existsSync(runtimePath)) return true;
  if (
    force &&
    !durableReadFailed.has(filename) &&
    fs.existsSync(runtimePath) &&
    Date.now() - (lastForcedHydrateAt.get(filename) ?? 0) < FORCED_HYDRATE_TTL_MS
  ) {
    return true;
  }

  const cacheKey = force ? `${filename}:force` : filename;
  const existing = hydrationPromises.get(cacheKey);
  if (existing) return existing;

  const promise = (async () => {
    try {
      // 1) Postgres primary
      if (isDatabaseConfigured()) {
        const fromDb = await getRuntimeDoc(filename);
        if (fromDb != null) {
          ensureRuntimeDir();
          fs.writeFileSync(runtimePath, fromDb, "utf8");
          return true;
        }

        // 1b) Brand-new database: seed a few essential lists from git (never overwrites a row).
        if (SEED_FROM_GIT_WHEN_DB_EMPTY.has(filename)) {
          const seedPath = path.join(CONTENT_DIR, filename);
          if (fs.existsSync(seedPath)) {
            const seed = fs.readFileSync(seedPath, "utf8");
            const inserted = await putRuntimeDocIfMissing(filename, seed);
            const current = inserted ? seed : await getRuntimeDoc(filename);
            if (current != null) {
              ensureRuntimeDir();
              fs.writeFileSync(runtimePath, current, "utf8");
              return true;
            }
          }
        }
      }

      // 2) Blob fallback (legacy / media-adjacent JSON still on Blob). Skipped once
      // Postgres is configured (Vercel Blob is suspended on this plan); set
      // BLOB_MIGRATE_FROM=1 to pull remaining docs from Blob into Postgres.
      if (isBlobEnabled() && (!isDatabaseConfigured() || process.env.BLOB_MIGRATE_FROM === "1")) {
        const content = await readBlobContent(blobKey(filename));
        durableReadFailed.delete(filename);
        if (!content) return false;
        ensureRuntimeDir();
        fs.writeFileSync(runtimePath, content, "utf8");
        lastForcedHydrateAt.set(filename, Date.now());
        // Opportunistic migrate: if DB is configured but row missing, copy once
        if (isDatabaseConfigured()) {
          void putRuntimeDoc(filename, content).catch(() => null);
        }
        return true;
      }

      return false;
    } catch (error) {
      durableReadFailed.add(filename);
      console.error(`Failed to hydrate ${filename} from durable store:`, error);
      return false;
    } finally {
      hydrationPromises.delete(cacheKey);
    }
  })();

  hydrationPromises.set(cacheKey, promise);
  return promise;
}

export async function ensureDataFileHydrated(
  filename: string,
  defaultContent = "{}",
  options?: { force?: boolean }
): Promise<void> {
  if (!isVercelRuntime()) return;

  // Critical runtime files must always re-pull durable store so a cold instance
  // does not keep an empty seed written by ensureRuntimeFile.
  const force =
    options?.force ?? AWAIT_BLOB_PERSIST_FILES.has(filename);

  const hydrated = await hydrateFileFromDurable(filename, force);
  if (!hydrated) {
    ensureRuntimeFile(filename, defaultContent);
  }
}

export async function hydrateAllFromBlob(): Promise<void> {
  if (!isBlobEnabled() || !isVercelRuntime()) return;
  // Reading every Blob file on every cold start used ~50 Blob reads per cold
  // start and helped exhaust the Hobby quota. Files are hydrated on demand
  // instead; set BLOB_HYDRATE_ALL_ON_BOOT=1 to restore the old behaviour.
  if (process.env.BLOB_HYDRATE_ALL_ON_BOOT !== "1") return;

  try {
    let cursor: string | undefined;

    do {
      const result = await list({ prefix: BLOB_PREFIX, cursor, limit: 1000 });

      for (const blob of result.blobs) {
        const filename = blob.pathname.startsWith(BLOB_PREFIX)
          ? blob.pathname.slice(BLOB_PREFIX.length)
          : blob.pathname;

        if (!filename || filename.includes("..")) continue;

        const content = await readBlobContent(blob.pathname);
        if (!content) continue;
        const runtimePath = getRuntimePath(filename);
        const dir = path.dirname(runtimePath);

        if (!fs.existsSync(dir)) {
          fs.mkdirSync(dir, { recursive: true });
        }

        fs.writeFileSync(runtimePath, content, "utf8");
      }

      cursor = result.hasMore ? result.cursor : undefined;
    } while (cursor);
  } catch (error) {
    console.error("Failed to hydrate runtime data from Vercel Blob:", error);
  }
}

export function readJsonFile<T>(filename: string, defaultContent = "{}"): T {
  const filePath = ensureRuntimeFile(filename, defaultContent);
  // Strip UTF-8 BOM (PowerShell Set-Content -Encoding UTF8 adds it on Windows)
  const raw = fs.readFileSync(filePath, "utf8").replace(/^\uFEFF/, "");
  return JSON.parse(raw) as T;
}

async function persistDurableJson(filename: string, content: string, awaitCritical: boolean): Promise<void> {
  // Postgres first (survives deploys, cheaper than many Blob rewrites)
  if (isDatabaseConfigured()) {
    const write = () =>
      putRuntimeDoc(filename, content).then((ok) => {
        if (!ok) {
          console.error(`[data-store] Postgres put failed for ${filename}`);
        }
      });
    if (awaitCritical || AWAIT_BLOB_PERSIST_FILES.has(filename)) {
      await write();
    } else {
      try {
        after(() => write());
      } catch {
        void write();
      }
    }
  }

  // Blob only when no DB, or dual-write during migration
  if (shouldPersistJsonToBlob()) {
    if (awaitCritical || AWAIT_BLOB_PERSIST_FILES.has(filename)) {
      await persistToBlob(filename, content);
    } else {
      scheduleBlobPersist(filename, content);
    }
  } else if (isVercelRuntime() && !isDatabaseConfigured() && !isBlobEnabled()) {
    console.warn(
      `[data-store] No DATABASE_URL and no BLOB_READ_WRITE_TOKEN - ${filename} will be lost on the next deploy.`
    );
  }
}

export function writeJsonFile(filename: string, data: unknown, defaultContent = "{}"): void {
  const content = `${JSON.stringify(data, null, 2)}\n`;
  const filePath = ensureRuntimeFile(filename, defaultContent);
  fs.writeFileSync(filePath, content, "utf8");
  try {
    fs.chmodSync(filePath, 0o600);
  } catch {
    // chmod is best-effort (e.g. Windows, /tmp on Vercel)
  }

  if (isVercelRuntime() || isDatabaseConfigured()) {
    // Fire-and-forget for sync API; critical files should use writeJsonFileAsync
    void persistDurableJson(filename, content, false);
  }
}

export async function writeJsonFileAsync(
  filename: string,
  data: unknown,
  defaultContent = "{}"
): Promise<void> {
  const content = `${JSON.stringify(data, null, 2)}\n`;
  const filePath = ensureRuntimeFile(filename, defaultContent);
  fs.writeFileSync(filePath, content, "utf8");
  try {
    fs.chmodSync(filePath, 0o600);
  } catch {
    // chmod is best-effort
  }

  if (isVercelRuntime() || isDatabaseConfigured()) {
    await persistDurableJson(filename, content, AWAIT_BLOB_PERSIST_FILES.has(filename));
  }
}

export function readTextFile(filename: string, defaultContent = ""): string {
  const filePath = ensureRuntimeFile(filename, defaultContent);
  return fs.readFileSync(filePath, "utf8");
}

export function writeTextFile(filename: string, content: string, defaultContent = ""): void {
  const filePath = ensureRuntimeFile(filename, defaultContent);
  fs.writeFileSync(filePath, content, "utf8");
  try {
    fs.chmodSync(filePath, 0o600);
  } catch {
    // chmod is best-effort
  }

  if (isVercelRuntime() || isDatabaseConfigured()) {
    void persistDurableJson(filename, content, false);
  }
}
export type DurableJsonSnapshot =
  | { status: "found"; content: string }
  | { status: "missing" }
  | { status: "no-backend" }
  | { status: "error"; error: unknown };

/**
 * Read the durable copy of a JSON file without touching the local /tmp copy.
 * Unlike hydrateFileFromDurable, a failed read is reported as "error" instead
 * of looking like "missing". Postgres first; Blob only when Postgres is not
 * configured (same policy as hydration).
 */
export async function readDurableJsonSnapshot(filename: string): Promise<DurableJsonSnapshot> {
  if (!isVercelRuntime()) return { status: "no-backend" };

  if (isDatabaseConfigured()) {
    const result = await readRuntimeDoc(filename);
    if (result.status === "found") return result;
    if (result.status === "error") return result;
    if (!(isBlobEnabled() && process.env.BLOB_MIGRATE_FROM === "1")) {
      return { status: "missing" };
    }
  } else if (!isBlobEnabled()) {
    return { status: "no-backend" };
  }

  try {
    const content = await readBlobContent(blobKey(filename));
    return content ? { status: "found", content } : { status: "missing" };
  } catch (error) {
    const message = error instanceof Error ? error.name + " " + error.message : String(error);
    if (/not.?found/i.test(message)) return { status: "missing" };
    return { status: "error", error };
  }
}

/** Overwrite the local runtime copy of a file (used by the session media merge). */
export function writeRuntimeFileRaw(filename: string, content: string): void {
  ensureRuntimeDir();
  fs.writeFileSync(getRuntimePath(filename), content, "utf8");
}

/** Read the git-tracked content/ copy of a file, or null when absent. */
export function readGitContentFile(filename: string): string | null {
  const seedPath = path.join(CONTENT_DIR, filename);
  try {
    return fs.existsSync(seedPath) ? fs.readFileSync(seedPath, "utf8") : null;
  } catch {
    return null;
  }
}

export function isVercelRuntimeEnv(): boolean {
  return isVercelRuntime();
}

import { generateBlogPost } from "@/lib/blog/generate";
import { getBlogSequence } from "@/lib/blog/sequences";
import { listBlogPosts, saveBlogPost } from "@/lib/blog/store";
import type { BlogPost } from "@/lib/blog/types";

/** Always keep at least this many future scheduled posts queued up. */
const MIN_QUEUE_DEPTH = 3;
/** Cadence between auto-generated posts: every 3 days = 2-3 posts/week (~10/month). */
const INTERVAL_DAYS = 3;
/**
 * Generate at most this many posts per cron run. The route has maxDuration 60s
 * and each post needs an LLM call plus a cover image, so filling the whole
 * queue in one run risked a timeout. The daily cron tops the queue up over
 * consecutive days instead.
 */
const MAX_GENERATED_PER_RUN = 1;
/** Auto posts scoring below this (0-100, editorial quality check) are not scheduled. */
const MIN_QUALITY_SCORE = 70;
/** Give up on one run after this long so the function never hits maxDuration. */
const RUN_BUDGET_MS = 50_000;
const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * Schools-only rotation. Parents are the primary decision-makers, so "parents"
 * takes every other slot: with a 3-day cadence a parent-first post is
 * scheduled at least every 6 days.
 */
export const AUTO_ROTATION = [
  "parents",
  "students",
  "parents",
  "teachers-schools",
  "parents",
  "ai-fundamentals",
  "parents",
  "study-projects",
] as const;

/** Priority audience tracks (parents first). Kept for reporting/reference. */
export const AUDIENCE_SEQUENCE_IDS = ["parents", "students", "teachers-schools"] as const;

const ROTATION: readonly string[] = AUTO_ROTATION;

function postTime(p: BlogPost): number {
  const t = new Date(p.scheduledAt ?? p.publishedAt ?? p.createdAt).getTime();
  return Number.isFinite(t) ? t : 0;
}

function resolvedId(p: BlogPost): string {
  return getBlogSequence(p.sequenceId)?.id ?? p.sequenceId;
}

/**
 * Next slot in AUTO_ROTATION, based on the most recent auto-scheduled posts.
 * Posts from retired sequences or manual posts do not move the rotation; with
 * no auto posts yet, the rotation starts with parents.
 */
export function pickNextAutoSequenceId(allPosts: BlogPost[]): string {
  const autoPosts = allPosts
    .filter((p) => p.createdBy === "auto-scheduler")
    .sort((a, b) => postTime(b) - postTime(a));

  for (let k = 0; k < autoPosts.length; k++) {
    const id = resolvedId(autoPosts[k]!);
    if (!ROTATION.includes(id)) continue;
    const prev = autoPosts.slice(k + 1).map(resolvedId).find((x) => ROTATION.includes(x)) ?? null;
    const positions = ROTATION.map((r, i) => (r === id ? i : -1)).filter((i) => i >= 0);
    let pos = positions[0]!;
    if (positions.length > 1 && prev) {
      const match = positions.find((i) => ROTATION[(i + ROTATION.length - 1) % ROTATION.length] === prev);
      if (match !== undefined) pos = match;
    }
    return ROTATION[(pos + 1) % ROTATION.length]!;
  }
  return ROTATION[0]!;
}

export interface AutoScheduleResult {
  created: BlogPost[];
  errors: string[];
}

/**
 * Keeps the scheduled-post pipeline topped up so publishing never goes dry.
 * Only tops up the queue to MIN_QUEUE_DEPTH, so repeated cron runs before the
 * queue drains again are no-ops.
 *
 * Auto runs never fall back to the generic template: if the free LLM fails or
 * the draft does not pass the editorial checks, nothing is scheduled and the
 * error is returned so the cron response (and logs) show it.
 */
export async function ensureScheduledBlogQueue(now = new Date()): Promise<AutoScheduleResult> {
  const startedAt = Date.now();
  const all = await listBlogPosts();

  // Count every not-yet-published scheduled post (including any overdue one
  // that failed to publish) so a stuck queue never grows without bound.
  const pendingScheduled = all
    .filter((p) => p.status === "scheduled" && p.scheduledAt)
    .sort((a, b) => (a.scheduledAt! < b.scheduledAt! ? -1 : 1));

  const needed = Math.min(MIN_QUEUE_DEPTH - pendingScheduled.length, MAX_GENERATED_PER_RUN);
  if (needed <= 0) return { created: [], errors: [] };

  const lastScheduled = pendingScheduled[pendingScheduled.length - 1]?.scheduledAt;
  let cursor =
    lastScheduled && new Date(lastScheduled).getTime() > now.getTime()
      ? new Date(lastScheduled)
      : now;

  const created: BlogPost[] = [];
  const errors: string[] = [];
  // Topics rejected during this run, so a retry tries a different angle.
  const rejectedTitles: string[] = [];

  for (let i = 0; i < needed; i++) {
    cursor = new Date(cursor.getTime() + INTERVAL_DAYS * DAY_MS);
    const sequenceId = pickNextAutoSequenceId(all);

    // Up to 2 attempts (a rejected draft is usually a duplicate topic or a rule slip).
    for (let attempt = 1; attempt <= 2; attempt++) {
      if (Date.now() - startedAt > RUN_BUDGET_MS) {
        errors.push(sequenceId + ": ran out of time budget before generating");
        break;
      }
      try {
        const draft = await generateBlogPost({
          sequenceId,
          scheduledAt: cursor.toISOString(),
          status: "scheduled",
          createdBy: "auto-scheduler",
          minQualityScore: MIN_QUALITY_SCORE,
          avoidTitles: rejectedTitles,
        });
        const saved = await saveBlogPost(draft);
        created.push(saved);
        all.push(saved);
        break;
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        console.error("[blog/auto-schedule] attempt " + attempt + " failed (" + sequenceId + "):", message);
        const rejected = (error as { rejectedTitle?: string })?.rejectedTitle;
        if (rejected) rejectedTitles.push(rejected);
        if (attempt === 2 || /storage|GITHUB|not connected/i.test(message)) {
          errors.push(sequenceId + ": " + message);
        }
      }
    }
    if (created.length <= i) break;
  }

  return { created, errors };
}

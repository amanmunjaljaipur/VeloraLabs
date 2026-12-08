/**
 * Single switch for which audience tracks the PUBLIC marketing site speaks to.
 *
 * Verlin Labs is schools-only for now (decision 8 Dec 2026). Nothing for the other
 * tracks was deleted: their pages, content files and routes still exist, they are
 * simply hidden (nav, footer, homepage, courses, sitemap), noindexed, and redirected
 * with temporary 307s.
 *
 * To turn a track back on, add its slug to ACTIVE_TRACKS below (or set the env var
 * NEXT_PUBLIC_VERLIN_ACTIVE_TRACKS="students,engineers,professionals,corporate" in Vercel and redeploy).
 * Existing enrolled learners are unaffected either way: APIs, dashboards and session
 * pages read the full track list.
 *
 * This file has no imports on purpose: next.config.ts imports it.
 */

export type TrackSlug = "students" | "engineers" | "professionals" | "corporate";

export const ALL_TRACKS: readonly TrackSlug[] = ["students", "engineers", "professionals", "corporate"];

/** Tracks shown on the public site. Schools-only: students (Classes 6-12), parents and schools. */
const DEFAULT_ACTIVE_TRACKS: readonly TrackSlug[] = ["students"];

function parseEnvTracks(): TrackSlug[] | null {
  const raw = process.env.NEXT_PUBLIC_VERLIN_ACTIVE_TRACKS?.trim();
  if (!raw) return null;
  const parsed = raw
    .split(",")
    .map((s) => s.trim())
    .filter((s): s is TrackSlug => (ALL_TRACKS as readonly string[]).includes(s));
  return parsed.length > 0 ? parsed : null;
}

export const ACTIVE_TRACKS: readonly TrackSlug[] = parseEnvTracks() ?? DEFAULT_ACTIVE_TRACKS;

export function isTrackActive(track: string): boolean {
  return (ACTIVE_TRACKS as readonly string[]).includes(track);
}

/** True when only the school-student track is live (the current state). */
export const SCHOOLS_ONLY: boolean = ACTIVE_TRACKS.length === 1 && ACTIVE_TRACKS[0] === "students";

/** Public landing / course pages that belong to each track. */
export const TRACK_PAGES: Record<TrackSlug, readonly string[]> = {
  students: [],
  engineers: ["/ai-for-engineers", "/courses/engineers", "/for/engineers"],
  professionals: [
    "/ai-for-pms",
    "/courses/professionals",
    "/for/professionals",
    "/learn/llms-for-product-discovery",
    "/learn/ai-roadmap-for-non-technical-pms",
  ],
  corporate: ["/corporate", "/workshops"],
};

/** Where a hidden page redirects (temporary 307). */
export const TRACK_REDIRECT_TARGET: Record<TrackSlug, string> = {
  students: "/courses",
  engineers: "/courses",
  professionals: "/courses",
  corporate: "/schools",
};

/** Paths of every inactive track's pages. */
export function inactiveTrackPages(): string[] {
  return ALL_TRACKS.filter((t) => !isTrackActive(t)).flatMap((t) => [...TRACK_PAGES[t]]);
}

/** Redirect rules for next.config.ts (temporary, 307). Empty when all tracks are active. */
export function inactiveTrackRedirects(): { source: string; destination: string; permanent: false }[] {
  return ALL_TRACKS.filter((t) => !isTrackActive(t)).flatMap((t) =>
    TRACK_PAGES[t].map((source) => ({
      source,
      destination: TRACK_REDIRECT_TARGET[t],
      permanent: false as const,
    }))
  );
}

export function isHiddenTrackPath(pathname: string): boolean {
  return inactiveTrackPages().some((p) => pathname === p || pathname.startsWith(`${p}/`));
}

/**
 * Testimonials: Aman confirmed on 8 Dec 2026 that none of the testimonials on the site are real yet.
 * While this is false, every testimonial card/carousel, the /testimonials page (307 to /),
 * Review schema, testimonial counts and testimonial links are hidden across the site, whatever
 * tracks are active. The testimonial data in content/testimonials.json is kept untouched.
 * Flip to true (or set NEXT_PUBLIC_VERLIN_SHOW_TESTIMONIALS=1 and redeploy) once real, attributable quotes exist.
 */
export const TESTIMONIALS_ENABLED: boolean = process.env.NEXT_PUBLIC_VERLIN_SHOW_TESTIMONIALS === "1";

/** Paths that only exist to show testimonials. */
export const TESTIMONIAL_PAGES: readonly string[] = ["/testimonials", "/case-studies"];

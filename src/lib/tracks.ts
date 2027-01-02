/**
 * The PUBLIC marketing site is schools-only. Retired audience landing pages have
 * been removed and their old URLs permanently redirect (301) to current pages.
 *
 * Existing enrolled learners are unaffected: APIs, dashboards and session pages
 * still read the full track list and the retained course content.
 *
 * This file has no imports on purpose: next.config.ts imports it.
 */

export type TrackSlug = "students" | "engineers" | "professionals" | "corporate";

export const ALL_TRACKS: readonly TrackSlug[] = ["students", "engineers", "professionals", "corporate"];

/** Tracks shown on the public site. Permanently retired adult/professional tracks stay hidden. */
export const ACTIVE_TRACKS: readonly TrackSlug[] = ["students"];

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

/** Retired public pages permanently redirect to current offerings. */
export const TRACK_REDIRECT_TARGET: Record<TrackSlug, string> = {
  students: "/courses",
  engineers: "/courses",
  professionals: "/ai-consultancy",
  corporate: "/ai-consultancy",
};

/** Paths of every inactive track's pages. */
export function inactiveTrackPages(): string[] {
  return ALL_TRACKS.filter((t) => !isTrackActive(t)).flatMap((t) => [...TRACK_PAGES[t]]);
}

/** Redirect rules for next.config.ts (permanent, 301). */
export function inactiveTrackRedirects(): { source: string; destination: string; statusCode: 301 }[] {
  const rules = ALL_TRACKS.filter((t) => !isTrackActive(t)).flatMap((t) =>
    TRACK_PAGES[t].flatMap((source) => {
      const destination =
        source === "/workshops" ? "/schools" : TRACK_REDIRECT_TARGET[t];
      return [
        { source, destination, statusCode: 301 as const },
        { source: source + "/:path+", destination, statusCode: 301 as const },
      ];
    })
  );
  return rules;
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

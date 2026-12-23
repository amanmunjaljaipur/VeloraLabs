/**
 * Switch for the student coding / vibe-coding project showcase page (/student-projects).
 *
 * false (default): /student-projects returns 404 (noindex), is not linked anywhere and is
 * not in sitemap.xml.
 *
 * To turn it on later:
 *   1. Set STUDENT_PROJECT_SHOWCASE_ENABLED to true below and deploy.
 *   2. The page then loads, but stays noindex and out of the sitemap. If it should be
 *      public and indexed, also remove noIndex from its metadata and add it to
 *      STATIC_PAGES in src/lib/site-sitemap.ts, then link it where wanted.
 *   3. Replace the placeholder slots with real student work only with parents' permission.
 */
export const STUDENT_PROJECT_SHOWCASE_ENABLED: boolean = false;

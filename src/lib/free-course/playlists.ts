/** Public YouTube playlists for the free AI Basics course (verified 19 Dec 2026). */
export const FREE_COURSE_ENGLISH_PLAYLIST =
  "https://www.youtube.com/playlist?list=PLDTsVSb3toC8";
export const FREE_COURSE_HINDI_PLAYLIST =
  "https://www.youtube.com/playlist?list=PLAbn-UpFExVA";
/** Lesson 1 "What Is AI?" (English). */
export const FREE_COURSE_LESSON_1_VIDEO_ID = "GTx7eL-7OOs";

export interface CityLink {
  href: string;
  city: string;
}

export const CITY_PAGE_LINKS: readonly CityLink[] = [
  { href: "/ai-classes-pune", city: "Pune" },
  { href: "/ai-classes-ahmedabad", city: "Ahmedabad" },
  { href: "/ai-classes-jaipur", city: "Jaipur" },
];

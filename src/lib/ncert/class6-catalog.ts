/**
 * Class 6 NCERT chapter video catalog.
 *
 * Content model (per chapter):
 * - summary: the existing chapter video, now shown as the "Chapter Summary".
 *   When `summary` is omitted it is derived from the legacy `status`, `driveFileId`
 *   and `duration` fields, so older entries keep working unchanged.
 * - topics: one topic video per NCERT book section (e.g. "7.1"). Titles below were
 *   taken from the numbered section headings of the NCERT 2024-25 Class 6 books
 *   (Curiosity for Science, Ganita Prakash for Mathematics). Chapters whose book
 *   pages have no numbered sections (Science 1 and 9) and books not yet checked
 *   leave `topics` empty, and the UI shows "Topic videos coming soon".
 * - questions: one chapter Questions video solving the exercise questions, with
 *   optional per-question start times.
 *
 * Video pipeline: to publish a topic or questions video, set its `driveFileId`,
 * `durationSec` and `status: "ready"` (see the field docs below).
 */

export type NcertVideoStatus = "ready" | "coming_soon";

export interface NcertSummaryVideo {
  driveFileId: string | null;
  durationSec?: number;
  status: NcertVideoStatus;
}

export interface NcertTopicVideo {
  /** NCERT section number, e.g. "7.1". */
  id: string;
  title: string;
  durationSec?: number;
  driveFileId?: string | null;
  status: NcertVideoStatus;
}

export interface NcertQuestionItem {
  /** Question number as printed, e.g. 1 or "3(b)". */
  num: number | string;
  label: string;
  /** Start time of this question inside the Questions video, in seconds. */
  startSec: number;
}

export interface NcertQuestionsVideo {
  driveFileId?: string | null;
  durationSec?: number;
  status: NcertVideoStatus;
  items?: NcertQuestionItem[];
}

export interface NcertChapter {
  id: string;
  chapterNum: number;
  title: string;
  /** Legacy summary length as "m:ss". Still used when `summary` is omitted. */
  duration?: string;
  anchorStory?: string;
  kidStudioApp?: string;
  /** Legacy summary status. Still used when `summary` is omitted. */
  status: "ready" | "in-production";
  /** Legacy summary Drive file ID. Still used when `summary` is omitted. */
  driveFileId: string | null;
  summary?: NcertSummaryVideo;
  topics?: NcertTopicVideo[];
  questions?: NcertQuestionsVideo;
}

export interface NcertSubject {
  id: string;
  subject: string;
  book: string;
  priority: string;
  chapters: NcertChapter[];
}

export const CLASS6_NCERT_DRIVE_FOLDER_URL =
  "https://drive.google.com/drive/folders/1dwaGkw-7djOqhJIXLcEMpGNyksh2_npd";

export const CLASS6_NCERT_SUBJECTS: NcertSubject[] = [
  {
    id: "science",
    subject: "Science",
    book: "Curiosity",
    priority: "Core STEM",
    chapters: [
      {
        id: "sci-ch01",
        chapterNum: 1,
        title: "The Wonderful World of Science",
        duration: "7:54",
        anchorStory: "Aarav's Morning Kitchen & Broken Torch Mystery",
        kidStudioApp: "Aarav's Science Detective Lab",
        status: "ready",
        driveFileId: "1SE_CbPUFXWHuKts2dKOytNAgeT-TfPkX",
      },
      {
        id: "sci-ch02",
        chapterNum: 2,
        title: "Diversity in the Living World",
        duration: "8:12",
        anchorStory: "Diya's School Botanical Garden Walk",
        kidStudioApp: "Diya's Botanical Garden Explorer",
        status: "ready",
        driveFileId: "1MQVH7wFJ89es3qyUqVmwnekPqk_K_l2V",
      },
      {
        id: "sci-ch03",
        chapterNum: 3,
        title: "Mindful Eating: A Path to a Healthy Body",
        duration: "8:15",
        anchorStory: "Rohan's Cricket Match Tiffin & Sunday Thali",
        kidStudioApp: "Rohan's Balanced Thali Builder",
        status: "ready",
        driveFileId: "1CuqZpVfPmTz-TH6fWLEVrEQe8ZVUiYAJ",
      },
      {
        id: "sci-ch04",
        chapterNum: 4,
        title: "Exploring Magnets",
        duration: "12:59",
        anchorStory: "Kabir's Craft-Room Spill & Sahyadri Trek Compass",
        kidStudioApp: "Kabir's Virtual Magnet Lab",
        status: "ready",
        driveFileId: "1wWMQZsIly_A-9zgeo97WUX9TULiZ2C0X",
      },
      {
        id: "sci-ch05",
        chapterNum: 5,
        title: "Measurement of Length and Motion",
        duration: "8:49",
        anchorStory: "Ananya's School Sports Day Track & Banner",
        kidStudioApp: "Ananya's Sports Day Measure Lab",
        status: "ready",
        driveFileId: "1EuPocOrj163SGktvnn-I0IlzXYO-wmgL",
      },
      {
        id: "sci-ch06",
        chapterNum: 6,
        title: "Materials Around Us",
        duration: "8:14",
        anchorStory: "Vikram's Monsoon School Bag Packing",
        kidStudioApp: "Vikram's Material Property Lab",
        status: "ready",
        driveFileId: "1cO_3ao1Qq4nq0fWNPD0CbzGTClneTaVZ",
      },
      { id: "sci-ch07", chapterNum: 7, title: "Temperature and Its Measurement", duration: "7:47", status: "ready", driveFileId: "1q7RMYh3WGovK69OAPLCxkY9wgP43w8eV" },
      { id: "sci-ch08", chapterNum: 8, title: "A Journey Through States of Water", duration: "8:31", status: "ready", driveFileId: "1aEjibTQd7-a1skhaGCRQjgoemCbZcL3x" },
      { id: "sci-ch09", chapterNum: 9, title: "Methods of Separation in Everyday Life", duration: "7:57", status: "ready", driveFileId: "1vjVBVmZNqbEnlJdxOAA76WD_b7eV_3ig" },
      { id: "sci-ch10", chapterNum: 10, title: "Living Creatures: Exploring their Characteristics", duration: "8:16", status: "ready", driveFileId: "1yQvXLH5ysqXRTMkIOhIW-IpRURPjGy1H" },
      { id: "sci-ch11", chapterNum: 11, title: "Nature's Treasures", duration: "8:05", status: "ready", driveFileId: "1DZgdnDLkubXYqkE2UP-LH3-vSKAIbKi8" },
      { id: "sci-ch12", chapterNum: 12, title: "Beyond Earth", duration: "7:47", status: "ready", driveFileId: "1pAk81URd2_rayHBoenSBEX7k7C4uUqve" },
    ],
  },
  {
    id: "maths",
    subject: "Mathematics",
    book: "Ganita Prakash",
    priority: "Core STEM",
    chapters: [
      {
        id: "math-ch01",
        chapterNum: 1,
        title: "Patterns in Mathematics",
        duration: "9:20",
        anchorStory: "Meera's Diwali Rangoli & Dot-Diya Designs",
        kidStudioApp: "Meera's Diya Pattern Studio",
        status: "ready",
        driveFileId: "1ElA6oi_KzlxDxQa0hYTiGBiMQziBekok",
      },
      {
        id: "math-ch02",
        chapterNum: 2,
        title: "Lines and Angles",
        duration: "12:24",
        anchorStory: "Ayaan's Cricket Pitch & Classroom Wall Clock",
        kidStudioApp: "Ayaan's Angle & Clock Lab",
        status: "ready",
        driveFileId: "1hO-fLiwnZ2LV1r6dDH5TYeRM2k5tKD-s",
      },
      { id: "math-ch03", chapterNum: 3, title: "Number Play", duration: "8:28", status: "ready", driveFileId: "11dt9cmod0VfyoTcIQFy94U89fAH9RLG0" },
      { id: "math-ch04", chapterNum: 4, title: "Data Handling and Presentation", duration: "7:55", status: "ready", driveFileId: "1L-mWLcIDEBuU_M-V9sZ_W5Y5v6ZajSzJ" },
      { id: "math-ch05", chapterNum: 5, title: "Prime Time", duration: "7:52", status: "ready", driveFileId: "18VVhh86ruigH7YoNp9VXRQpBVQYd0qyt" },
      { id: "math-ch06", chapterNum: 6, title: "Perimeter and Area", duration: "7:47", status: "ready", driveFileId: "1yjlxCmRbqPFzyTkPRkBS_0bG0sjqe5mt" },
      { id: "math-ch07", chapterNum: 7, title: "Fractions", duration: "10:01", status: "ready", driveFileId: "1mWCs60x_aeCls0ErPO_E2uVlJhSR3ouS" },
      { id: "math-ch08", chapterNum: 8, title: "Playing with Constructions", duration: "9:44", status: "ready", driveFileId: "1xcwpoHvHxDAU38kmSxS_k9KrGW89a8qe" },
      { id: "math-ch09", chapterNum: 9, title: "Symmetry", duration: "10:16", status: "ready", driveFileId: "1BsD1zpNZweOeG1t_OegWEbDsZexmwiYR" },
      { id: "math-ch10", chapterNum: 10, title: "The Other Side of Zero", duration: "9:38", status: "ready", driveFileId: "1QMxMV8JvnTqJ7ty8ij61vXcE6YcbG9ID" },
    ],
  },
  {
    id: "social-science",
    subject: "Social Science",
    book: "Exploring Society: India and Beyond",
    priority: "Humanities",
    chapters: [
      { id: "sst-ch01", chapterNum: 1, title: "Locating Places on the Earth", status: "in-production", driveFileId: null },
      { id: "sst-ch02", chapterNum: 2, title: "Oceans and Continents", status: "in-production", driveFileId: null },
      { id: "sst-ch03", chapterNum: 3, title: "Landforms and Life", status: "in-production", driveFileId: null },
      { id: "sst-ch04", chapterNum: 4, title: "Timeline and Sources of History", status: "in-production", driveFileId: null },
      { id: "sst-ch05", chapterNum: 5, title: "India, That Is Bharat", status: "in-production", driveFileId: null },
      { id: "sst-ch06", chapterNum: 6, title: "The Beginnings of Indian Civilisation", status: "in-production", driveFileId: null },
      { id: "sst-ch07", chapterNum: 7, title: "India's Cultural Roots", status: "in-production", driveFileId: null },
      { id: "sst-ch08", chapterNum: 8, title: "Unity in Diversity, or 'Many in the One'", status: "in-production", driveFileId: null },
      { id: "sst-ch09", chapterNum: 9, title: "Family and Community", status: "in-production", driveFileId: null },
      { id: "sst-ch10", chapterNum: 10, title: "Grassroots Democracy — Part 1: Governance", status: "in-production", driveFileId: null },
      { id: "sst-ch11", chapterNum: 11, title: "Grassroots Democracy — Part 2: Local Government in Rural Areas", status: "in-production", driveFileId: null },
      { id: "sst-ch12", chapterNum: 12, title: "Grassroots Democracy — Part 3: Local Government in Urban Areas", status: "in-production", driveFileId: null },
      { id: "sst-ch13", chapterNum: 13, title: "The Value of Work", status: "in-production", driveFileId: null },
      { id: "sst-ch14", chapterNum: 14, title: "Economic Activities Around Us", status: "in-production", driveFileId: null },
    ],
  },
  {
    id: "english",
    subject: "English",
    book: "Poorvi",
    priority: "Humanities",
    chapters: [
      { id: "eng-u01", chapterNum: 1, title: "Unit 1: Fables and Folk Tales", status: "in-production", driveFileId: null },
      { id: "eng-u02", chapterNum: 2, title: "Unit 2: Friendship", status: "in-production", driveFileId: null },
      { id: "eng-u03", chapterNum: 3, title: "Unit 3: Nurturing Nature", status: "in-production", driveFileId: null },
      { id: "eng-u04", chapterNum: 4, title: "Unit 4: Sports and Wellness", status: "in-production", driveFileId: null },
      { id: "eng-u05", chapterNum: 5, title: "Unit 5: Culture and Tradition", status: "in-production", driveFileId: null },
    ],
  },
  {
    id: "nep-skills-languages",
    subject: "NEP Skill Books & Languages",
    book: "Kaushal Bodh, Khel Yatra, Kriti-I, Malhar & Deepakam",
    priority: "Skill & Languages",
    chapters: [
      { id: "nep-kb", chapterNum: 1, title: "Kaushal Bodh (Vocational Education — 6 Projects)", status: "in-production", driveFileId: null },
      { id: "nep-ky", chapterNum: 2, title: "Khel Yatra (Physical Education & Well-being — 5 Units)", status: "in-production", driveFileId: null },
      { id: "nep-kr", chapterNum: 3, title: "Kriti-I (Arts — Visual Arts, Music, Dance & Theatre)", status: "in-production", driveFileId: null },
      { id: "lang-hi", chapterNum: 4, title: "Malhar (Hindi — 13 Chapters)", status: "in-production", driveFileId: null },
      { id: "lang-sa", chapterNum: 5, title: "Deepakam (Sanskrit — 16 Chapters)", status: "in-production", driveFileId: null },
    ],
  },
];

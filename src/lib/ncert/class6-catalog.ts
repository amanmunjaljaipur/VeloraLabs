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
        topics: [
          { id: "1.1", title: "What Is Science & How Curiosity Works", durationSec: 557.47, driveFileId: "1AGXa5TuC-Xq0qJWcjFXreRXewF0rB980", status: "ready" },
          { id: "1.2", title: "Observing, Questioning & the Scientific Method", durationSec: 542.04, driveFileId: "1pGY1euGGRDN6-m7bQiUjc8DdM8y43Lcf", status: "ready" },
        ],
        questions: {
          driveFileId: "1WpUsVygtpHZGAh09bEYI7gm_r9KLGaNf",
          durationSec: 251.23,
          status: "ready",
          items: [
            { num: 1, label: "NCERT Activity 1.1 (p. 5)", startSec: 30.84 },
            { num: 2, label: "NCERT Activity 1.2 (p. 6)", startSec: 83.47 },
            { num: 3, label: "NCERT Activity 1.3 (p. 7)", startSec: 137.35 },
            { num: 4, label: "Chapter 1 Core Check (p. 2 & 7)", startSec: 185.14 },
          ],
        },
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
        topics: [
          { id: "1.1", title: "What is Mathematics?", status: "ready", durationSec: 641.4, driveFileId: "13BVSIfUtOCfKfUZ4ohycF3MDFkfVFcZM" },
          { id: "1.2", title: "Patterns in Numbers", status: "ready", durationSec: 627.6, driveFileId: "1emXYHO0HsoSDT0v7kgR5doCwox0lGTaI" },
          { id: "1.3", title: "Visualising Number Sequences", status: "ready", durationSec: 584.09, driveFileId: "14dEvVYO-i5DtHHGxDmsLk0ReRO-cG031" },
          { id: "1.4", title: "Relations among Number Sequences", status: "ready", durationSec: 584.3, driveFileId: "1TLWqAkw7OLBL18NAryUTAdGIlzl2mgOA" },
          { id: "1.5", title: "Patterns in Shapes", status: "ready", durationSec: 539.78, driveFileId: "1ZXAUq986_smBhc_yLAD5gETHuj5CgmIL" },
          { id: "1.6", title: "Relation to Number Sequences", status: "ready", durationSec: 555.67, driveFileId: "18LIP_kHjANwhAB20tQBzOlkKESGD2YU6" },
        ],
        questions: {
          driveFileId: "14E2fWndBwAdCdOZW6KoF9nfSaq7qwYOw",
          durationSec: 542.54,
          status: "ready",
          items: [
            { num: 1, label: "Sec 1.1 • Q1–Q2 (p. 2)", startSec: 33.86 },
            { num: 2, label: "Sec 1.2 • Q1–Q2a (p. 3)", startSec: 81.77 },
            { num: 3, label: "Sec 1.2 • Q1–Q2b (p. 3)", startSec: 123.89 },
            { num: 4, label: "Sec 1.3 • Q1–Q3 (p. 5)", startSec: 175.66 },
            { num: 5, label: "Sec 1.3 • Q4–Q5 (p. 5–6)", startSec: 214.7 },
            { num: 6, label: "Sec 1.4 • Q1–Q2 (p. 7–8)", startSec: 261.67 },
            { num: 7, label: "Sec 1.4 • Q3–Q5 (p. 8)", startSec: 302.09 },
            { num: 8, label: "Sec 1.4 • Q6–Q9 (p. 8–9)", startSec: 356.66 },
            { num: 9, label: "Sec 1.5 • Q1–Q2 (p. 10)", startSec: 415.1 },
            { num: 10, label: "Sec 1.6 • Q1–Q5 (p. 11–12)", startSec: 450.7 },
          ],
        },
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
      { id: "sst-ch01", chapterNum: 1, title: "Locating Places on the Earth", status: "ready", driveFileId: "1ub0jKPSsR2U-r30rd7MdP5_3teP6Onkx", duration: "9:55", summary: { driveFileId: "1ub0jKPSsR2U-r30rd7MdP5_3teP6Onkx", durationSec: 595, status: "ready" } },
      { id: "sst-ch02", chapterNum: 2, title: "Oceans and Continents", status: "ready", driveFileId: "1gCiHeqOVpth9dSULSXr6U_SsYC5Gr_Ov", duration: "9:25", summary: { driveFileId: "1gCiHeqOVpth9dSULSXr6U_SsYC5Gr_Ov", durationSec: 565, status: "ready" } },
      { id: "sst-ch03", chapterNum: 3, title: "Landforms and Life", status: "ready", driveFileId: "1i7ifEF4j8E1rUhPB7smFVi5jy2Aeoe-d", duration: "9:17", summary: { driveFileId: "1i7ifEF4j8E1rUhPB7smFVi5jy2Aeoe-d", durationSec: 557, status: "ready" } },
      { id: "sst-ch04", chapterNum: 4, title: "Timeline and Sources of History", status: "ready", driveFileId: "16bHxeH9BCYdQ1sVhz86Ldy6og5QjymkO", duration: "9:52", summary: { driveFileId: "16bHxeH9BCYdQ1sVhz86Ldy6og5QjymkO", durationSec: 592, status: "ready" } },
      { id: "sst-ch05", chapterNum: 5, title: "India, That Is Bharat", status: "ready", driveFileId: "1berALbiCwPNrxAKDQ0Pe0Dv9gRtT0Cy4", duration: "9:09", summary: { driveFileId: "1berALbiCwPNrxAKDQ0Pe0Dv9gRtT0Cy4", durationSec: 549, status: "ready" } },
      { id: "sst-ch06", chapterNum: 6, title: "The Beginnings of Indian Civilisation", status: "ready", driveFileId: "1CAlMI5dridxj11sRQ8kRmiHrvc4mHJPY", duration: "9:29", summary: { driveFileId: "1CAlMI5dridxj11sRQ8kRmiHrvc4mHJPY", durationSec: 569, status: "ready" } },
      { id: "sst-ch07", chapterNum: 7, title: "India's Cultural Roots", status: "ready", driveFileId: "1BA3Fd3eSfg80hdOB5kbiUvBxKEx15med", duration: "9:10", summary: { driveFileId: "1BA3Fd3eSfg80hdOB5kbiUvBxKEx15med", durationSec: 550, status: "ready" } },
      { id: "sst-ch08", chapterNum: 8, title: "Unity in Diversity, or 'Many in the One'", status: "ready", driveFileId: "1_fEQJxiiXwZgEgTWREL_Xk4m_6shyNYh", duration: "9:12", summary: { driveFileId: "1_fEQJxiiXwZgEgTWREL_Xk4m_6shyNYh", durationSec: 552, status: "ready" } },
      { id: "sst-ch09", chapterNum: 9, title: "Family and Community", status: "ready", driveFileId: "1gXTRJGVf4iRscBFYTpX5kadw3gaOcGBB", duration: "8:33", summary: { driveFileId: "1gXTRJGVf4iRscBFYTpX5kadw3gaOcGBB", durationSec: 513, status: "ready" } },
      { id: "sst-ch10", chapterNum: 10, title: "Grassroots Democracy — Part 1: Governance", status: "ready", driveFileId: "1hsjsbkjfmk3XZqx997BJGDA_7iFsHsIi", duration: "8:45", summary: { driveFileId: "1hsjsbkjfmk3XZqx997BJGDA_7iFsHsIi", durationSec: 525, status: "ready" } },
      { id: "sst-ch11", chapterNum: 11, title: "Grassroots Democracy — Part 2: Local Government in Rural Areas", status: "ready", driveFileId: "1Np1S5DleJlczvPQKF6FWNI2_stJj8q2D", duration: "8:17", summary: { driveFileId: "1Np1S5DleJlczvPQKF6FWNI2_stJj8q2D", durationSec: 497, status: "ready" } },
      { id: "sst-ch12", chapterNum: 12, title: "Grassroots Democracy — Part 3: Local Government in Urban Areas", status: "ready", driveFileId: "1pVsNBHqmP_424JXos0U_OIv_tawI8IjK", duration: "8:52", summary: { driveFileId: "1pVsNBHqmP_424JXos0U_OIv_tawI8IjK", durationSec: 532, status: "ready" } },
      { id: "sst-ch13", chapterNum: 13, title: "The Value of Work", status: "ready", driveFileId: "1twSW03Q-4e_gz6WzIEXhF26q8XE-AXi1", duration: "8:18", summary: { driveFileId: "1twSW03Q-4e_gz6WzIEXhF26q8XE-AXi1", durationSec: 498, status: "ready" } },
      { id: "sst-ch14", chapterNum: 14, title: "Economic Activities Around Us", status: "ready", driveFileId: "11kdkM9oE_QibO42LMK6iA390ciD6pXxt", duration: "8:38", summary: { driveFileId: "11kdkM9oE_QibO42LMK6iA390ciD6pXxt", durationSec: 518, status: "ready" } },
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

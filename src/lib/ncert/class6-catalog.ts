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

export interface NcertQuestionPart {
  /** Part number, starting at 1. */
  part: number;
  title?: string;
  driveFileId?: string | null;
  durationSec?: number;
  status: NcertVideoStatus;
  items?: NcertQuestionItem[];
}

export interface NcertQuestionsVideo {
  driveFileId?: string | null;
  durationSec?: number;
  status: NcertVideoStatus;
  items?: NcertQuestionItem[];
  /** Used when the chapter's Questions video is split into several parts. */
  parts?: NcertQuestionPart[];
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
  /** Optional display label, e.g. "Unit 1" or "1.2". */
  label?: string;
  /** Optional label for the starting video, e.g. "Unit Overview". */
  summaryLabel?: string;
  /** English reading pieces belonging to a unit. Each has its own chapter page. */
  pieces?: NcertChapter[];
  /** Overview-only entries do not show empty topic and question sections. */
  overviewOnly?: boolean;
  /** Optional v4 learning pack. Each slot renders only when present. */
  assets?: NcertChapterAssets;
  /** Optional chapter quiz. Shown only when it has questions. */
  quiz?: NcertQuiz;
  /** Optional short learning goals for the chapter page. */
  learningGoals?: string[];
  /** Optional search keywords and glossary terms. */
  keywords?: string[];
  /** Edition language, when a chapter exists in more than one edition. */
  language?: "en" | "hi" | "bilingual";
}

/** A downloadable chapter resource. Use href for a site path, or driveFileId for a gated Drive file. */
export interface NcertAsset {
  label?: string;
  href?: string;
  driveFileId?: string;
  language?: string;
  format?: string;
}

export interface NcertChapterAssets {
  notes?: NcertAsset;
  mindmap?: NcertAsset;
  mindmapPdf?: NcertAsset;
  worksheet?: NcertAsset;
  answers?: NcertAsset;
  flashcards?: NcertAsset;
  teacherPlan?: NcertAsset;
}

export interface NcertQuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  /** Index of the correct option, starting at 0. */
  answerIndex: number;
  explanation?: string;
  hint?: string;
  /** Topic id this question links back to, e.g. "7.1". */
  topicId?: string;
}

export interface NcertQuiz {
  questions: NcertQuizQuestion[];
}

export interface NcertBookOverview extends NcertSummaryVideo {
  id: string;
  title: string;
}

export interface NcertSubject {
  id: string;
  subject: string;
  book: string;
  priority: string;
  chapters: NcertChapter[];
  /** Grouped overview videos shown above the individual chapters. */
  bookOverviews?: NcertBookOverview[];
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
        topics: [
          { id: "2.1", title: "Diversity in Plants and Animals Around Us", status: "ready", durationSec: 561.5, driveFileId: "1fo5J6ts8Dgca1E35uPoVI3IRwdfuzOX9" },
          { id: "2.2", title: "How to Group Plants and Animals?", status: "ready", durationSec: 586.06, driveFileId: "12AYLBWbgT77M0q0Ws86zs_J-WFWyBIm7" },
          { id: "2.3", title: "Plants and Animals in Different Surroundings", status: "ready", durationSec: 591.94, driveFileId: "1zYo2htSJ46PA7EUxGif3s7W12EBxIZ0e" },
        ],
        questions: {
          driveFileId: "1wuXTUSp1XdWbSOlo-VimqCqaSlxUgtnV",
          durationSec: 302.28,
          status: "ready",
          items: [
            { num: 1, label: "NCERT Q1 (p. 31)", startSec: 28.63 },
            { num: 2, label: "NCERT Q2 (p. 31)", startSec: 51.34 },
            { num: 3, label: "NCERT Q3 (p. 31)", startSec: 78.55 },
            { num: 4, label: "NCERT Q4 (p. 31–32)", startSec: 98.71 },
            { num: 5, label: "NCERT Q5 (p. 32)", startSec: 122.23 },
            { num: 6, label: "NCERT Q6 (p. 32)", startSec: 150.05 },
            { num: 7, label: "NCERT Q7 (p. 32)", startSec: 174.74 },
            { num: 8, label: "NCERT Q8 (p. 32)", startSec: 199.15 },
            { num: 9, label: "NCERT Q9 (p. 33)", startSec: 226.42 },
            { num: 10, label: "NCERT Q10 (p. 33)", startSec: 254.78 },
          ],
        },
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
        topics: [
          { id: "3.1", title: "What Do We Eat?", status: "ready", durationSec: 560.18, driveFileId: "1wXBl0hV7Tv1qRBmmAIk1aAilc_yTzqas" },
          { id: "3.2", title: "What are the Components of Food?", status: "ready", durationSec: 586.8, driveFileId: "1vUJ0oOnC7S1TEV9w2ysvAxeCQr0Cyvba" },
          { id: "3.3", title: "How to Test Different Components of Food?", status: "ready", durationSec: 590.95, driveFileId: "1pM7fXHbOF4chfB0teVDovqTwNg45pAdJ" },
          { id: "3.4", title: "Balanced Diet", status: "ready", durationSec: 574.34, driveFileId: "1qXJ2MMqyHJFYGNwbx6HRDX5ps8GcO-EM" },
          { id: "3.5", title: "Millets: Nutrition-rich Cereals", status: "ready", durationSec: 590.18, driveFileId: "1rsWzp0Vh3XQ4pH7W4xGw3ItEsSWvxJtx" },
          { id: "3.6", title: "Food Miles: From Farm to Our Plate", status: "ready", durationSec: 568.08, driveFileId: "1A9MGLxl7ZrSWFVjef2PxeG7ii47fx2ET" },
        ],
        questions: {
          driveFileId: "1XmF33V1CVOYtjrnnxKzLg0-kVMaJIQ7h",
          durationSec: 253.01,
          status: "ready",
          items: [
            { num: 1, label: "NCERT Q1 (p. 56)", startSec: 28.78 },
            { num: 2, label: "NCERT Q2–Q3 (p. 57)", startSec: 54.22 },
            { num: 3, label: "NCERT Q4–Q5 (p. 57)", startSec: 84.55 },
            { num: 4, label: "NCERT Q6–Q7 (p. 57)", startSec: 112.13 },
            { num: 5, label: "NCERT Q8 (p. 57)", startSec: 137.04 },
            { num: 6, label: "NCERT Q9–Q10 (p. 58)", startSec: 165.17 },
            { num: 7, label: "NCERT Q11–Q13 (p. 58)", startSec: 190.78 },
          ],
        },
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
        topics: [
          { id: "4.1", title: "Magnetic and Non-magnetic Materials", status: "ready", durationSec: 575.45, driveFileId: "1bfp3DqXMhnRuy1cGWY6mjCjcFhotT5AB" },
          { id: "4.2", title: "Poles of Magnet", status: "ready", durationSec: 569.88, driveFileId: "18e2H0PteeWdEF1TpTwBOJfs6n3cPgYuF" },
          { id: "4.3", title: "Finding Directions", status: "ready", durationSec: 586.8, driveFileId: "1syBgAIbQd5Nh0Yx8XjzJrlmGUl26QpSz" },
          { id: "4.4", title: "Attraction and Repulsion between Magnets", status: "ready", durationSec: 609.22, driveFileId: "16AXtTyM7TJlCYFe4FPspRVXUFBUgVSIK" },
          { id: "4.5", title: "Fun with Magnets", status: "ready", durationSec: 569.35, driveFileId: "1bh4YHZfLF_z7DYP3jqFWiFqoLeDILsFY" },
        ],
        questions: {
          driveFileId: "1rUJXMGYA8kuM3fAeOmepBVK5rdltAFHd",
          durationSec: 227.54,
          status: "ready",
          items: [
            { num: 1, label: "NCERT Q1–Q2 (p. 74)", startSec: 24.98 },
            { num: 2, label: "NCERT Q3–Q4 (p. 75)", startSec: 57.05 },
            { num: 3, label: "NCERT Q5–Q6 (p. 75)", startSec: 83.52 },
            { num: 4, label: "NCERT Q7–Q8 (p. 76)", startSec: 108.98 },
            { num: 5, label: "NCERT Q9–Q10 (p. 76)", startSec: 136.9 },
            { num: 6, label: "NCERT Q11 (p. 76)", startSec: 163.44 },
          ],
        },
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
        topics: [
          { id: "5.1", title: "How do we Measure?", status: "ready", durationSec: 571.06, driveFileId: "1ithcEGHsJbXysRDXsl0_bRKWmBufDVdP" },
          { id: "5.2", title: "Standard Units", status: "ready", durationSec: 636.0, driveFileId: "1EkXx9LWEia9X6OUYC45JIJlYg51gJqwK" },
          { id: "5.3", title: "Correct Way of Measuring Length", status: "ready", durationSec: 606.38, driveFileId: "1YJJG4F_DZU3xG13o6d0x_Tyb9gqJDFOy" },
          { id: "5.4", title: "Measuring the Length of a Curved Line", status: "ready", durationSec: 572.83, driveFileId: "1rgNBRSKFUFUQXXGYGc4xgJ0gV5IEjG94" },
          { id: "5.5", title: "Describing Position", status: "ready", durationSec: 561.72, driveFileId: "1CZtae790VVfA-FxIblIhsa7qAT-jrKbv" },
          { id: "5.6", title: "Moving Things", status: "ready", durationSec: 559.1, driveFileId: "19FSPL_C_E08LdQQK8wGQ1aMCzWDMRrtU" },
          { id: "5.7", title: "Types of Motion", status: "ready", durationSec: 592.39, driveFileId: "1yPxa4pjC2iPTtgAa3-Y8rLAcR4KtEPdY" },
        ],
        questions: {
          driveFileId: "1KGa2N4WTyrEaKcwcEl32RLQDBOKCsVEG",
          durationSec: 196.32,
          status: "ready",
          items: [
            { num: 1, label: "NCERT Q1–Q3 (p. 97)", startSec: 25.51 },
            { num: 2, label: "NCERT Q4–Q6 (p. 97–98)", startSec: 58.56 },
            { num: 3, label: "NCERT Q7–Q8 (p. 98)", startSec: 82.27 },
            { num: 4, label: "NCERT Q9–Q10 (p. 98)", startSec: 109.61 },
            { num: 5, label: "NCERT Q11–Q13 (p. 98–99)", startSec: 136.9 },
          ],
        },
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
        topics: [
          { id: "6.1", title: "Observing Objects Around Us", status: "ready", durationSec: 591.77, driveFileId: "1CsOCI6tXA2hvb0gw2QnQ7YDWQujK7Wx6" },
          { id: "6.2", title: "How to Group Materials?", status: "ready", durationSec: 592.54, driveFileId: "1Du7GPf5OO9XIkrGgG9KlAYYEaOUn1YxR" },
          { id: "6.3", title: "What are the Different Properties of Materials?", status: "ready", durationSec: 630.31, driveFileId: "1znKk4sIZuMI36_6fkuvNAUVBfwwYTJ3d" },
          { id: "6.4", title: "What is Matter?", status: "ready", durationSec: 623.98, driveFileId: "1XagyYlwrCB-MvLCE-Phxa0HCQ00u14GY" },
        ],
        questions: {
          driveFileId: "1WwlGcumWktv8OHCiBXioBukX-h18STYl",
          durationSec: 173.28,
          status: "ready",
          items: [
            { num: 1, label: "NCERT Q1–Q3 (p. 119–120)", startSec: 26.28 },
            { num: 2, label: "NCERT Q4–Q5 (p. 120)", startSec: 53.23 },
            { num: 3, label: "NCERT Q6–Q7 (p. 120)", startSec: 85.78 },
            { num: 4, label: "NCERT Q8–Q10 (p. 120–121)", startSec: 109.18 },
          ],
        },
      },
      { id: "sci-ch07", chapterNum: 7, title: "Temperature and Its Measurement", duration: "7:47", status: "ready", driveFileId: "1q7RMYh3WGovK69OAPLCxkY9wgP43w8eV",
        topics: [
          { id: "7.1", title: "Hot or Cold?", status: "ready", durationSec: 664.18, driveFileId: "1eOHwL_xX1QLz571bIH3lEJs8BmViiXzA" },
          { id: "7.2", title: "Temperature & Clinical Thermometers", status: "ready", durationSec: 655.2, driveFileId: "1ZijDps4bjA3_jUn4vVqW5mHyeJfPNldr" },
          { id: "7.3", title: "Laboratory Thermometers & Air Temperature", status: "ready", durationSec: 664.46, driveFileId: "1Fuwgk_9eRgWNCdIvCQ-12zXor_oxh0hU" },
        ],
        questions: {
          driveFileId: "1xqAjUuiirelUWQHKDiVGyKj1lpVClV_x",
          durationSec: 169.61,
          status: "ready",
          items: [
            { num: 1, label: "NCERT Q1–Q4 (p. 137)", startSec: 26.83 },
            { num: 2, label: "NCERT Q5–Q8 (p. 137–138)", startSec: 54.82 },
            { num: 3, label: "NCERT Q9–Q11 (p. 139–140)", startSec: 86.95 },
            { num: 4, label: "NCERT Q12–Q14 (p. 140)", startSec: 115.49 },
          ],
        },
       },
      { id: "sci-ch08", chapterNum: 8, title: "A Journey Through States of Water", duration: "8:31", status: "ready", driveFileId: "1aEjibTQd7-a1skhaGCRQjgoemCbZcL3x",
        topics: [
          { id: "8.1", title: "Investigating Water's Disappearing Act", status: "ready", durationSec: 588.58, driveFileId: "1iicwkBK_oZUhhzCbKDAPOYRhmQ9ref4R" },
          { id: "8.2", title: "Another Mystery (Condensation)", status: "ready", durationSec: 576.12, driveFileId: "1_Cgb_v19mgCZ_C3ly_azP7s5325lRZS_" },
          { id: "8.3", title: "What are the Different States of Water?", status: "ready", durationSec: 591.41, driveFileId: "1cS1UqKa_MHZs65GSpIlyiN0ixS-8P49T" },
          { id: "8.4", title: "How can we Change the States of Water?", status: "ready", durationSec: 595.46, driveFileId: "1nTxltjK5H_9BjHOjoX6gUA6CK_nZhjRH" },
          { id: "8.5", title: "How can Water be Evaporated Faster or Slower?", status: "ready", durationSec: 647.71, driveFileId: "16yNQ2Y05ssY0WniN6qA1B6QeyF3WNUpn" },
          { id: "8.6", title: "Cooling Effect of Evaporation", status: "ready", durationSec: 614.23, driveFileId: "19XKFrd2y_QQzgyhg4G4kQB1GrLl7rIvR" },
          { id: "8.7", title: "How do Clouds Give Us Rain?", status: "ready", durationSec: 626.16, driveFileId: "1jGCqTM72pdkTw0wjkv-DgOka2M1WgnGr" },
        ],
        questions: {
          driveFileId: "1UxSvr49TXLTdh1Anc3kgi1BOD6v-OeD8",
          durationSec: 151.7,
          status: "ready",
          items: [
            { num: 1, label: "NCERT Q1–Q3 (p. 161)", startSec: 27.17 },
            { num: 2, label: "NCERT Q4–Q5 (p. 161)", startSec: 51.02 },
            { num: 3, label: "NCERT Q6–Q7 (p. 161–162)", startSec: 72.72 },
            { num: 4, label: "NCERT Q8–Q10 (p. 162)", startSec: 96.84 },
          ],
        },
       },
      { id: "sci-ch09", chapterNum: 9, title: "Methods of Separation in Everyday Life", duration: "7:57", status: "ready", driveFileId: "1vjVBVmZNqbEnlJdxOAA76WD_b7eV_3ig",
        topics: [
          { id: "9.1", title: "Handpicking, Threshing & Winnowing", durationSec: 607.92, driveFileId: "1JiXGlDCqlARRhBGm7jg7syD2O1mmrYdI", status: "ready" },
          { id: "9.2", title: "Sieving, Sedimentation, Decantation & Filtration", durationSec: 665.18, driveFileId: "15cNHZZiEaSQUNHoI-9GOa8GpuOCcFR11", status: "ready" },
          { id: "9.3", title: "Evaporation, Churning & Magnetic Separation", durationSec: 613.49, driveFileId: "1mq-cNLGybg5TmE_qJVSBK3oOll5iROcG", status: "ready" },
          { id: "9.4", title: "Choosing & Combining Separation Methods", durationSec: 651.26, driveFileId: "1A7OhXraJYHpAuVBhl3K_NpU63iWX70qf", status: "ready" },
        ],
        questions: {
          driveFileId: "1psvXbj0U1io2qlXMFY6Wwe96FT6Z2yIq",
          durationSec: 151.7,
          status: "ready",
          items: [
            { num: 1, label: "NCERT Q1–Q3 (p. 178–179)", startSec: 26.09 },
            { num: 2, label: "NCERT Q4–Q5 (p. 179)", startSec: 40.49 },
            { num: 3, label: "NCERT Q6–Q8 (p. 179)", startSec: 72.53 },
            { num: 4, label: "NCERT Q9–Q10 (p. 180)", startSec: 94.85 },
          ],
        },
       },
      { id: "sci-ch10", chapterNum: 10, title: "Living Creatures: Exploring their Characteristics", duration: "8:16", status: "ready", driveFileId: "1yQvXLH5ysqXRTMkIOhIW-IpRURPjGy1H",
        topics: [
          { id: "10.1", title: "What Sets the Living Apart from the Non-living?", status: "ready", durationSec: 671.38, driveFileId: "1Y_VTicrw55c_3DpbnRvOzIBzoFdE2N5L" },
          { id: "10.2", title: "Essential Conditions for Germination of a Seed", status: "ready", durationSec: 654.0, driveFileId: "1FX_fyOU_PaRmj0fYzrms65tGPO1QufGB" },
          { id: "10.3", title: "Growth and Movement in Plants", status: "ready", durationSec: 617.59, driveFileId: "1CBI315LCb09excYXNZliKWVxhWV-XUad" },
          { id: "10.4", title: "Life Cycle of a Plant", status: "ready", durationSec: 620.95, driveFileId: "1PNZ47rXuruRbYqWGbQRlOwqoniQaZvSv" },
          { id: "10.5", title: "Life Cycles of Animals (Mosquito & Frog)", status: "ready", durationSec: 683.23, driveFileId: "1QrIeHmfJ6JIDM7bVb5pH8FFsPTkpIsAP" },
        ],
        questions: {
          driveFileId: "1M5I-VgU3qUQKG65DZ_eeeIEfTZF2ZpXP",
          durationSec: 154.13,
          status: "ready",
          items: [
            { num: 1, label: "NCERT Q1–Q2 (p. 203–204)", startSec: 25.51 },
            { num: 2, label: "NCERT Q3–Q4 (p. 204)", startSec: 52.37 },
            { num: 3, label: "NCERT Q5–Q6 (p. 204)", startSec: 74.9 },
            { num: 4, label: "NCERT Q7–Q9 (p. 204)", startSec: 100.68 },
          ],
        },
       },
      { id: "sci-ch11", chapterNum: 11, title: "Nature's Treasures", duration: "8:05", status: "ready", driveFileId: "1DZgdnDLkubXYqkE2UP-LH3-vSKAIbKi8",
        topics: [
          { id: "11.1", title: "Air", status: "ready", durationSec: 610.85, driveFileId: "1oeaeWKO-HK4EUz9wy5s5VSdiULllzwnT" },
          { id: "11.2", title: "Water", status: "ready", durationSec: 608.71, driveFileId: "1sXc5SrSeBew_78IjkcHvh3wBZPZCUWbM" },
          { id: "11.3", title: "Energy from the Sun", status: "ready", durationSec: 643.46, driveFileId: "1BL7Th2IgmRgdLIojsj5S7IKMtROUwq4H" },
          { id: "11.4", title: "Forests", status: "ready", durationSec: 646.37, driveFileId: "1JSJOxBgmwgecoKgc0wSPiE2kgUy_NhD8" },
          { id: "11.5", title: "Soil, Rocks and Minerals", status: "ready", durationSec: 615.55, driveFileId: "1zf_CfL3gMqEFjG0ZBGTdLGwkUZYrauRn" },
          { id: "11.6", title: "Fossil Fuels", status: "ready", durationSec: 625.3, driveFileId: "1XiLV6xGEDQ_A7H6W1sp-RIHXxm84lL5w" },
          { id: "11.7", title: "Natural Resources: Renewable and Non-renewable", status: "ready", durationSec: 683.16, driveFileId: "1EEE9uGHIiODtdyLjFkajEdxz_TEnEnG1" },
          { id: "11.8", title: "Resources We Use", status: "ready", durationSec: 620.59, driveFileId: "1g9JvMUaGLVeUZLCYwvKhOHrmyj8JRTaX" },
        ],
        questions: {
          driveFileId: "1pBIc5JyTBRuW_uZZxIMAMnBXdhYX8NV5",
          durationSec: 173.88,
          status: "ready",
          items: [
            { num: 1, label: "NCERT Q1–Q4 (p. 227–228)", startSec: 25.7 },
            { num: 2, label: "NCERT Q5–Q8 (p. 228)", startSec: 55.03 },
            { num: 3, label: "NCERT Q9–Q12 (p. 228)", startSec: 83.4 },
            { num: 4, label: "NCERT Q13–Q16 (p. 229)", startSec: 110.98 },
          ],
        },
       },
      { id: "sci-ch12", chapterNum: 12, title: "Beyond Earth", duration: "7:47", status: "ready", driveFileId: "1pAk81URd2_rayHBoenSBEX7k7C4uUqve",
        topics: [
          { id: "12.1", title: "Stars and Constellations", status: "ready", durationSec: 651.02, driveFileId: "1ONAyq9dQ_E5-BT5l_0KJFlZGSApTqM_2" },
          { id: "12.2", title: "Night Sky Watching", status: "ready", durationSec: 606.72, driveFileId: "1GJwydVLWnIiH_qwD3g0SeYojtGGRcX_v" },
          { id: "12.3", title: "Our Solar System", status: "ready", durationSec: 682.82, driveFileId: "147-XGDu3ZcK7k5zSuIrKCyr93hlFE7K9" },
          { id: "12.4", title: "Natural Satellites, Asteroids & Comets", status: "ready", durationSec: 635.86, driveFileId: "1T57XkEDKxiMUjDY5TK-Z6hoJNw4l__8X" },
          { id: "12.5", title: "The Milky Way Galaxy and the Universe", status: "ready", durationSec: 621.22, driveFileId: "17Zd84GX_1YYZXMe6-dzXqrksIqEJ4_-D" },
        ],
        questions: {
          driveFileId: "1mMEf1hgZheATHKeZnmmMezTrvfJy1HTn",
          durationSec: 146.4,
          status: "ready",
          items: [
            { num: 1, label: "NCERT Q1–Q2 (p. 249)", startSec: 26.21 },
            { num: 2, label: "NCERT Q3–Q5 (p. 249–250)", startSec: 43.73 },
            { num: 3, label: "NCERT Q6–Q8 (p. 250–251)", startSec: 61.56 },
            { num: 4, label: "NCERT Q9–Q11 (p. 251)", startSec: 89.86 },
          ],
        },
       },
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
        topics: [
          { id: "2.1", title: "Point", status: "ready", durationSec: 530.95, driveFileId: "1ghQEPuyngDMocvPAxg1es2_Z9JOOXxyk" },
          { id: "2.2", title: "Line Segment", status: "ready", durationSec: 532.18, driveFileId: "11gxlx5n6RxrDd-nZvwkblJobjsV7TIGt" },
          { id: "2.3", title: "Line", status: "ready", durationSec: 530.78, driveFileId: "1Nx9Pl1bmwrDJTmn8TUNkn-xhJoA0QLd1" },
          { id: "2.4", title: "Ray", status: "ready", durationSec: 552.84, driveFileId: "1bycVvBQwjEHJdoS5RMOSm8T4HB0c4wFo" },
          { id: "2.5", title: "Angle", status: "ready", durationSec: 550.01, driveFileId: "1pntaB86phdvLCEmVzWbjJIXlMwBUCihl" },
          { id: "2.6", title: "Comparing Angles", status: "ready", durationSec: 566.52, driveFileId: "15viZ9Blzxj8AeGblB5JpbeHiBKPV4Yz-" },
          { id: "2.7", title: "Making Rotating Arms", status: "ready", durationSec: 543.05, driveFileId: "18P5zZ_A-dcDmrXrzoT6ZAeDRjynkbe5L" },
          { id: "2.8", title: "Special Types of Angles", status: "ready", durationSec: 572.64, driveFileId: "1G63TjRffRWlcaXr97rRxJ3eVv_b3ixOD" },
          { id: "2.9", title: "Measuring Angles", status: "ready", durationSec: 663.12, driveFileId: "1M5QfuEjPbxvH2nI6EUbQxs35GifaI8Ru" },
          { id: "2.10", title: "Drawing Angles", status: "ready", durationSec: 621.17, driveFileId: "1aoXaqg3oysCAGAcQQOtSbQG1gxiZXdcx" },
          { id: "2.11", title: "Types of Angles and their Measures", status: "ready", durationSec: 714.34, driveFileId: "1uQKrbHMagAvdqd2SLc-HKve1HLJwu8Im" },
        ],
        questions: {
          status: "ready",
          parts: [
            {
              part: 1,
              title: "Sec 2.1–2.8",
              driveFileId: "1XtNzL_y_guNt2ckWMbPi9FdYlFsBTgna",
              durationSec: 310.82,
              status: "ready",
              items: [
                { num: 1, label: "Sec 2.4 • Q1–Q2 (p. 15)", startSec: 32.28 },
                { num: 2, label: "Sec 2.4 • Q3–Q4 (p. 15)", startSec: 65.64 },
                { num: 3, label: "Sec 2.4 • Q5–Q6 (p. 16)", startSec: 98.83 },
                { num: 4, label: "Sec 2.5 • Q1–Q4 (p. 19)", startSec: 135.34 },
                { num: 5, label: "Sec 2.5 • Q5–Q6 (p. 19)", startSec: 164.35 },
                { num: 6, label: "Sec 2.6 • Q1–Q3 (p. 23)", startSec: 199.39 },
                { num: 7, label: "Sec 2.8 • p. 28–29 Q4", startSec: 232.44 },
                { num: 8, label: "Sec 2.8 • p. 31 Q2–Q4", startSec: 257.35 },
              ],
            },
            {
              part: 2,
              title: "Sec 2.9–2.11",
              driveFileId: "1MURjLa3GemGmYgoWRQfEafqjHBQ8OAIy",
              durationSec: 321.94,
              status: "ready",
              items: [
                { num: 1, label: "Sec 2.9 • p. 35–36 Q1", startSec: 29.98 },
                { num: 2, label: "Sec 2.9 • p. 40 Think & Q1–Q4", startSec: 67.22 },
                { num: 3, label: "Sec 2.9 • p. 40 Q5–Q7", startSec: 105.1 },
                { num: 4, label: "Sec 2.9 • p. 45 Q1–Q4", startSec: 146.26 },
                { num: 5, label: "Sec 2.11 • p. 52 Q2 & Explore", startSec: 182.3 },
                { num: 6, label: "Sec 2.11 • p. 53 Q3–Q5", startSec: 217.58 },
                { num: 7, label: "Sec 2.11 • p. 53 Q6–Q7", startSec: 255.34 },
              ],
            },
          ],
        },
      },
      { id: "math-ch03", chapterNum: 3, title: "Number Play", duration: "8:28", status: "ready", driveFileId: "11dt9cmod0VfyoTcIQFy94U89fAH9RLG0",
        topics: [
          { id: "3.1", title: "Numbers can Tell us Things", status: "ready", durationSec: 527.45, driveFileId: "1kr5Vi-NXuaRt1ZYlSyRsNO4Rq8jgkDs0" },
          { id: "3.2", title: "Supercells", status: "ready", durationSec: 528.53, driveFileId: "1veTRkE-CEtE_IAeM4TxBl1ObsXeOnFnC" },
          { id: "3.3", title: "Patterns of Numbers on the Number Line", status: "ready", durationSec: 604.63, driveFileId: "1Cj6_XyR6Tq_c8tQLbM-75ct_jrp_c-dp" },
          { id: "3.4", title: "Playing with Digits", status: "ready", durationSec: 618.6, driveFileId: "1LVaB90BKYOsBpZz73fO0Jgrx2uLC2gW6" },
          { id: "3.5", title: "Pretty Palindromic Patterns", status: "ready", durationSec: 609.77, driveFileId: "1vri5ORHay6K3QRfGqd0oPwRh6W1dXtBp" },
          { id: "3.6", title: "The Magic Number of Kaprekar", status: "ready", durationSec: 643.13, driveFileId: "19sAYJ_UyEEKuw5vdL-Ps9hAdoGODg4mU" },
          { id: "3.7", title: "Clock and Calendar Numbers", status: "ready", durationSec: 566.33, driveFileId: "1RXt-uJAQ0m905fcxmXjKz-0P1Gj7w8mY" },
          { id: "3.8", title: "Mental Math", status: "ready", durationSec: 629.33, driveFileId: "14kULIxlkWH5Gu2ctSVUPgctKMkPl_RtA" },
          { id: "3.9", title: "Playing with Number Patterns", status: "ready", durationSec: 554.71, driveFileId: "1Am0oOvOacvggOLwEG--HwBas8F5JESLH" },
          { id: "3.10", title: "An Unsolved Mystery — the Collatz Conjecture!", status: "ready", durationSec: 592.46, driveFileId: "1CjfiosCJ9kpJn4nwj93xtPZIIaGY6xwc" },
          { id: "3.11", title: "Simple Estimation", status: "ready", durationSec: 572.88, driveFileId: "1YuekVw1mPAvHnYHzYW4TFLkhHlgV7LhX" },
          { id: "3.12", title: "Games and Winning Strategies", status: "ready", durationSec: 599.35, driveFileId: "1_y7msiZN-RFfUqp5EB-HMCOaUBW8LbHA" },
        ],
        questions: {
          status: "ready",
          parts: [
            {
              part: 1,
              title: "Sec 3.1–3.6",
              driveFileId: "1U_PcAm2KVTzrQeWGhytPgfONfX6SSC6m",
              durationSec: 230.76,
              status: "ready",
              items: [
                { num: 1, label: "Sec 3.1 • Q1–Q7 (p. 56)", startSec: 23.78 },
                { num: 2, label: "Sec 3.2 • Q1–Q5 (p. 57)", startSec: 51.65 },
                { num: 3, label: "Sec 3.2 • Q6–Q9 & Table 2 (p. 57–58)", startSec: 77.04 },
                { num: 4, label: "Sec 3.3 • p. 59 Number Lines", startSec: 116.83 },
                { num: 5, label: "Sec 3.4 • p. 60–61 Digit Puzzles", startSec: 147.34 },
                { num: 6, label: "Sec 3.5–3.6 • Palindromes & Kaprekar 495", startSec: 181.44 },
              ],
            },
            {
              part: 2,
              title: "Sec 3.7–3.12",
              driveFileId: "1-Gh3GfEHwfw5EB7rgqIMMFMi9IhUX8ZJ",
              durationSec: 209.06,
              status: "ready",
              items: [
                { num: 1, label: "Sec 3.7 • Q1–Q2 (p. 64)", startSec: 30.46 },
                { num: 2, label: "Sec 3.7 • Q3–Q4 (p. 64–65)", startSec: 65.26 },
                { num: 3, label: "Sec 3.8 • p. 66–67 Token Sums & Q1", startSec: 93.19 },
                { num: 4, label: "Sec 3.8 • Q2 (p. 67)", startSec: 125.11 },
                { num: 5, label: "Sec 3.10–3.12 • Collatz, Estimation & Strategy", startSec: 153.89 },
              ],
            },
          ],
        },
       },
      { id: "math-ch04", chapterNum: 4, title: "Data Handling and Presentation", duration: "7:55", status: "ready", driveFileId: "1L-mWLcIDEBuU_M-V9sZ_W5Y5v6ZajSzJ",
        topics: [
          { id: "4.1", title: "Collecting and Organising Data", status: "ready", durationSec: 573.91, driveFileId: "1ILiZLNY4GL4PQdBtgtee00-vFBrLRKWK" },
          { id: "4.2", title: "Pictographs", status: "ready", durationSec: 580.37, driveFileId: "1hDURbUqrqkObkGCeU2E5dVc2IIrZMo9T" },
          { id: "4.3", title: "Bar Graphs", status: "ready", durationSec: 573.38, driveFileId: "1zHoHf4fQkSqUY6SlGY__trT3L582ZbuH" },
          { id: "4.4", title: "Drawing a Bar Graph", status: "ready", durationSec: 612.94, driveFileId: "1FC6oMS0I1CrCX_WmL4qcEtQcobCvFRuu" },
          { id: "4.5", title: "Artistic and Aesthetic Considerations", status: "ready", durationSec: 585.1, driveFileId: "1KIzcDWiYHd6R4tcZ-VvMjQibjMnj-DkE" },
        ],
        questions: {
          driveFileId: "17ZwN1yOZ9Wp_2JaY1aFQ2G6TQd5gLxNJ",
          durationSec: 222.91,
          status: "ready",
          items: [
            { num: 1, label: "Sec 4.1 • p. 75–77 (Games, Sweets & Shoes)", startSec: 23.5 },
            { num: 2, label: "Sec 4.2 • p. 83 Q1–Q2 (Library & Kites)", startSec: 61.13 },
            { num: 3, label: "Sec 4.3–4.4 • p. 86–93 (Absentees, Cars & Budget)", startSec: 91.99 },
            { num: 4, label: "Sec 4.4 • Q2 & Q3 (Bhopal Tickets & Road Traffic)", startSec: 128.33 },
            { num: 5, label: "Sec 4.4 • Q5 & Q6 (Bumrah's Wickets & Village Tractors)", startSec: 158.5 },
          ],
        },
       },
      { id: "math-ch05", chapterNum: 5, title: "Prime Time", duration: "7:52", status: "ready", driveFileId: "18VVhh86ruigH7YoNp9VXRQpBVQYd0qyt",
        topics: [
          { id: "5.1", title: "Common Multiples and Common Factors", status: "ready", durationSec: 644.9, driveFileId: "11ixuEiKiMwkpGxQHG2mqnn2Z4PWYoOo3" },
          { id: "5.2", title: "Prime Numbers", status: "ready", durationSec: 638.09, driveFileId: "1Z7vP31sm3kHcxnGec99bR2ffJaXNPBrz" },
          { id: "5.3", title: "Co-prime Numbers for Safekeeping Treasures", status: "ready", durationSec: 642.84, driveFileId: "1LVF-3bGygdBw7HEMDo2bFWaGnARA_3rk" },
          { id: "5.4", title: "Prime Factorisation", status: "ready", durationSec: 651.48, driveFileId: "1IA3MQIuDXG-GAUZgqbCI1ff2P5cLWVAN" },
          { id: "5.5", title: "Divisibility Tests", status: "ready", durationSec: 641.81, driveFileId: "1UFJ15NrqVXjyv1EFjDAdRNhJfGnlFiQS" },
          { id: "5.6", title: "Fun with Numbers", status: "ready", durationSec: 608.86, driveFileId: "1j0fIYvEXaIH6wTbhbQ0a3XzvjAEx1qZ9" },
        ],
        questions: {
          driveFileId: "14qgQVHY1pjuYjxLDSKHDMUe69veYDOZz",
          durationSec: 243.98,
          status: "ready",
          items: [
            { num: 1, label: "Sec 5.1 • p. 108–110 Q1–Q5", startSec: 25.08 },
            { num: 2, label: "Sec 5.1 • p. 110 Q5–Q10", startSec: 62.33 },
            { num: 3, label: "Sec 5.2 • p. 114 Q1–Q8 (Primes & Twins)", startSec: 98.78 },
            { num: 4, label: "Sec 5.2 • p. 114 Q9–Q12", startSec: 123.62 },
            { num: 5, label: "Sec 5.3 • p. 115–116 (Co-Prime Treasures)", startSec: 160.63 },
            { num: 6, label: "Sec 5.4 • p. 120–122 (Prime Factorisation & Divisibility)", startSec: 184.99 },
          ],
        },
       },
      { id: "math-ch06", chapterNum: 6, title: "Perimeter and Area", duration: "7:47", status: "ready", driveFileId: "1yjlxCmRbqPFzyTkPRkBS_0bG0sjqe5mt",
        topics: [
          { id: "6.1", title: "Perimeter", status: "ready", durationSec: 656.16, driveFileId: "1erGiAH_yhiGDHZ7FKmxmVXJGGTty4lir" },
          { id: "6.2", title: "Area", status: "ready", durationSec: 659.57, driveFileId: "1C8HL9a7Tw4cwOPj7WNgEnfzFnPb5LG7_" },
          { id: "6.3", title: "Area of a Triangle", status: "ready", durationSec: 626.14, driveFileId: "1NaaQJ00I5qo77I-mRqyGXbHIWLD2Sz8R" },
        ],
        questions: {
          status: "ready",
          parts: [
            {
              part: 1,
              title: "Ch 6 Perimeter & Area: NCERT Exercises Part 1 (Sec 6.1)",
              driveFileId: "17tJAZMSbtLxK0FOTpPelULeOCbOLijsg",
              durationSec: 148.58,
              status: "ready",
              items: [
                { num: 1, label: "Sec 6.1 • p. 132 Q1–Q3", startSec: 22.78 },
                { num: 2, label: "Sec 6.1 • p. 132 Q4–Q6", startSec: 49.37 },
                { num: 3, label: "Sec 6.1 • p. 133 Q1–Q2 (Akshi & Toshi)", startSec: 73.56 },
                { num: 4, label: "Sec 6.1 • p. 134–135 (Deep Dive & Diagonals)", startSec: 93.98 },
              ],
            },
            {
              part: 2,
              title: "Ch 6 Perimeter & Area: NCERT Exercises Part 2 (Sec 6.2–6.3)",
              driveFileId: "1Q-kO1E5L5QQDasiayfTnpDe4BZodvpOZ",
              durationSec: 137.74,
              status: "ready",
              items: [
                { num: 1, label: "Sec 6.2 • p. 138 Q1–Q3", startSec: 20.54 },
                { num: 2, label: "Sec 6.2 • p. 138 Q4 & p. 140", startSec: 46.56 },
                { num: 3, label: "Sec 6.3 • p. 144–148 (Triangles & Tangrams)", startSec: 68.47 },
                { num: 4, label: "Ch 6 Synthesis • Same Perimeter vs. Same Area", startSec: 91.56 },
              ],
            },
          ],
        },
       },
      { id: "math-ch07", chapterNum: 7, title: "Fractions", duration: "10:01", status: "ready", driveFileId: "1mWCs60x_aeCls0ErPO_E2uVlJhSR3ouS",
        topics: [
          { id: "7.1", title: "Fractional Units and Equal Shares", status: "ready", durationSec: 604.58, driveFileId: "1zCE5xQHXm9nxZ-c9YWr9GjMILzHvkZ48" },
          { id: "7.2", title: "Fractions as Parts of a Whole", status: "ready", durationSec: 593.62, driveFileId: "11fO3IlAOkJ3D2v9Ew68--uY3ViRtOVBM" },
          { id: "7.3", title: "Measuring Using Fractional Units", status: "ready", durationSec: 596.18, driveFileId: "1RmyGWapHlQiifQVJhlwANn3t4sfR79gx" },
          { id: "7.4", title: "Marking Fraction Lengths on the Number Line", status: "ready", durationSec: 613.61, driveFileId: "1PM3GPZZkioVNYGItFPq1uqy2FU9UKjyb" },
          { id: "7.5", title: "Mixed Fractions", status: "ready", durationSec: 594.98, driveFileId: "1maOvDr84n5qc5dVMSolWBHdrQEzFy4KT" },
          { id: "7.6", title: "Equivalent Fractions", status: "ready", durationSec: 631.51, driveFileId: "1WyGVfqop6FozXxOSCxIMbGjXPv0OB_6D" },
          { id: "7.7", title: "Comparing Fractions", status: "ready", durationSec: 612.82, driveFileId: "14ejCsWTA3Ec2AKxV2CvF22d82EGwv0M8" },
          { id: "7.8", title: "Addition and Subtraction of Fractions", status: "ready", durationSec: 648.24, driveFileId: "1nPC2hhWXxnUhyG62tygeAtYblWhwykJa" },
          { id: "7.9", title: "A Pinch of History", status: "ready", durationSec: 615.6, driveFileId: "1-ohBTltCemsD7vAkRL-FW-igKk7Woaks" },
        ],
        questions: {
          status: "ready",
          parts: [
            {
              part: 1,
              title: "Ch 7 Fractions: NCERT Exercises Part 1 (Sec 7.1–7.5)",
              driveFileId: "1-fov_DmsipNIU0huC1-7Q-OITzpvFL3Q",
              durationSec: 127.97,
              status: "ready",
              items: [
                { num: 1, label: "Sec 7.1 • p. 152 Q1–Q5 (Equal Shares)", startSec: 22.25 },
                { num: 2, label: "Sec 7.2–7.3 • Parts of Whole & Fractional Units", startSec: 45.94 },
                { num: 3, label: "Sec 7.4 • Fractions on the Number Line", startSec: 64.7 },
                { num: 4, label: "Sec 7.5 • Mixed <-> Improper Conversions", startSec: 85.94 },
              ],
            },
            {
              part: 2,
              title: "Ch 7 Fractions: NCERT Exercises Part 2 (Sec 7.6–7.9)",
              driveFileId: "1b-B3UxOXMHryj1fE7TRc26lzcmj6wUe1",
              durationSec: 131.74,
              status: "ready",
              items: [
                { num: 1, label: "Sec 7.6 • Equivalent Fractions & Lowest Terms", startSec: 21.17 },
                { num: 2, label: "Sec 7.7 • Comparing & Ordering Fractions", startSec: 42.6 },
                { num: 3, label: "Sec 7.8 • Brahmagupta's Addition & Subtraction", startSec: 62.66 },
                { num: 4, label: "Sec 7.9 • Egyptian Unit-Fraction Sums", startSec: 85.61 },
              ],
            },
          ],
        },
       },
      { id: "math-ch08", chapterNum: 8, title: "Playing with Constructions", duration: "9:44", status: "ready", driveFileId: "1xcwpoHvHxDAU38kmSxS_k9KrGW89a8qe",
        topics: [
          { id: "8.1", title: "Artwork (Using a Compass)", status: "ready", durationSec: 612.6, driveFileId: "1D5xvjOd0OSuYmlPvT1etxgiMLBoTjWSy" },
          { id: "8.2", title: "Squares and Rectangles", status: "ready", durationSec: 640.49, driveFileId: "1yqv0jizQMxd196m55Sxtdy1N4v7DISUV" },
          { id: "8.3", title: "Constructing Squares and Rectangles", status: "ready", durationSec: 657.12, driveFileId: "1_Am0dw9z-iGpGjXtZqDrWGXmECb1fC0R" },
          { id: "8.4", title: "An Exploration in Rectangles", status: "ready", durationSec: 655.27, driveFileId: "1gJa3IphwB1D4uE10qTWHRXbg4VNp3hGh" },
          { id: "8.5", title: "Exploring Diagonals of Rectangles and Squares", status: "ready", durationSec: 669.86, driveFileId: "1YgxySBpKvaigCPaeYvPbG-7A2GieNnOv" },
          { id: "8.6", title: "Points Equidistant from Two Given Points", status: "ready", durationSec: 638.06, driveFileId: "1GzxStUV5Kl8fjQb7k5gWoZ2AshpfQecH" },
        ],
        questions: {
          driveFileId: "16M_Roo5Sj1Od1aIizZxiH0bHoQU6Ahib",
          durationSec: 152.52,
          status: "ready",
          items: [
            { num: 1, label: "Sec 8.1 • p. 188 & p. 191 (Circles & Waves)", startSec: 24.02 },
            { num: 2, label: "Sec 8.2 • p. 193–194 (Naming & Dot-Grid Squares)", startSec: 48.17 },
            { num: 3, label: "Sec 8.3 • p. 197 Q1–Q3 (Constructing Rectangles)", startSec: 70.56 },
            { num: 4, label: "Sec 8.4–8.6 • Tables, Diagonals & Equidistant Arcs", startSec: 94.9 },
          ],
        },
       },
      { id: "math-ch09", chapterNum: 9, title: "Symmetry", duration: "10:16", status: "ready", driveFileId: "1BsD1zpNZweOeG1t_OegWEbDsZexmwiYR",
        topics: [
          { id: "9.1", title: "Line of Symmetry", status: "ready", durationSec: 657.7, driveFileId: "1UVQ-AmuQqgrK9UtDenbSwvnkCXqhCxuJ" },
          { id: "9.2", title: "Rotational Symmetry", status: "ready", durationSec: 745.03, driveFileId: "1grFG5I6EJWe0TIiiTZWXmbaPBd6dG0GE" },
        ],
        questions: {
          driveFileId: "1PSz_Okg-1ubTN1XZW6KppDmgfJ0dMmqa",
          durationSec: 142.94,
          status: "ready",
          items: [
            { num: 1, label: "Sec 9.1 • p. 219–222 (Mirror Lines & Reflections)", startSec: 22.94 },
            { num: 2, label: "Sec 9.1 • p. 223 Q1–Q5 (Paper-Fold & Cutout Holes)", startSec: 49.18 },
            { num: 3, label: "Sec 9.1 • Q6–Q9 (Polygons & Triangles)", startSec: 69.62 },
            { num: 4, label: "Sec 9.2 • Rotational Symmetry (Angles & Divisors of 360°)", startSec: 90.46 },
          ],
        },
       },
      { id: "math-ch10", chapterNum: 10, title: "The Other Side of Zero", duration: "9:38", status: "ready", driveFileId: "1QMxMV8JvnTqJ7ty8ij61vXcE6YcbG9ID",
        topics: [
          { id: "10.1", title: "Bela's Building of Fun (Negative Numbers)", status: "ready", durationSec: 689.09, driveFileId: "185qgjGTHi9OggUl9m_kIAp2j0fzFBImZ" },
          { id: "10.2", title: "The Token Model", status: "ready", durationSec: 671.57, driveFileId: "1bUDe20EPXOcU5f11ee7f0JvBVCzxQzut" },
          { id: "10.3", title: "Integers in Other Places", status: "ready", durationSec: 690.29, driveFileId: "1ewhzt7ZYg8peUAluRmcD4NwG6As-VAGP" },
          { id: "10.4", title: "Explorations with Integers", status: "ready", durationSec: 678.94, driveFileId: "14BrLx9OG0i561iLuCtKD6rCa2cqNytM3" },
          { id: "10.5", title: "A Pinch of History (Brahmagupta's Rules)", status: "ready", durationSec: 651.55, driveFileId: "1kkdzSPr2Av8zB7wNDQsyWhvMEIIAivhf" },
        ],
        questions: {
          status: "ready",
          parts: [
            {
              part: 1,
              title: "Ch 10 The Other Side of Zero: NCERT Exercises Part 1 (Sec 10.1)",
              driveFileId: "1KnFGbKl_l3Fokh-7YiM-4WwksjdAfm9H",
              durationSec: 145.73,
              status: "ready",
              items: [
                { num: 1, label: "Sec 10.1 • p. 243–245 Q1–Q2", startSec: 22.39 },
                { num: 2, label: "Sec 10.1 • p. 245 Q3 & p. 246 (Multi-Step & Inverses)", startSec: 44.26 },
                { num: 3, label: "Sec 10.1 • p. 247 Q1–Q2 (Comparing Integers)", startSec: 70.1 },
                { num: 4, label: "Sec 10.1 • p. 247–248 Q4 (Marking Floors on Number Line)", startSec: 101.47 },
              ],
            },
            {
              part: 2,
              title: "Ch 10 The Other Side of Zero: NCERT Exercises Part 2 (Sec 10.2–10.5)",
              driveFileId: "1AUuARHBfzkkDtpVIcpOKhIo3n6MqLzE0",
              durationSec: 133.97,
              status: "ready",
              items: [
                { num: 1, label: "Sec 10.2 • Token Addition & Subtraction", startSec: 22.22 },
                { num: 2, label: "Sec 10.3 • Banks, Sea Level & Temperatures", startSec: 44.71 },
                { num: 3, label: "Sec 10.4 • Patterns, Opposite Pairs & Hollow Grids", startSec: 67.2 },
                { num: 4, label: "Sec 10.5 • Brahmagupta's 628 CE Fortune & Debt Rules", startSec: 88.39 },
              ],
            },
          ],
        },
       },
    ],
  },
  {
    id: "social-science",
    subject: "Social Science",
    book: "Exploring Society: India and Beyond",
    priority: "Humanities",
    chapters: [
      { id: "sst-ch01", chapterNum: 1, title: "Locating Places on the Earth", status: "ready", driveFileId: "1ub0jKPSsR2U-r30rd7MdP5_3teP6Onkx", duration: "9:55", summary: { driveFileId: "1ub0jKPSsR2U-r30rd7MdP5_3teP6Onkx", durationSec: 595, status: "ready" },
        topics: [
          { id: "1.1", title: "A Map and Its Components", durationSec: 711.05, driveFileId: "1rmWiheFmQbH0Lc_Pe4ilDEAvSPIIT6cW", status: "ready" },
          { id: "1.2", title: "Mapping the Earth: Latitudes, Longitudes & Coordinates", durationSec: 745.78, driveFileId: "1n5JzJts9E89VajxMNGW4bY4IvT-y35Vt", status: "ready" },
          { id: "1.3", title: "Time Zones, Indian Standard Time & the Date Line", durationSec: 773.62, driveFileId: "1YqWJDxGl7THUoSdH28aYUKYx-aBcqwMQ", status: "ready" },
        ],
        questions: {
          driveFileId: "1MnivhN3Cj-EHqaTSjMJjaXSM9RUsnrDQ",
          durationSec: 334.87,
          status: "ready",
          items: [
            { num: 1, label: "NCERT Ch 1 • Q1", startSec: 24.89 },
            { num: 2, label: "NCERT Ch 1 • Q2", startSec: 67.75 },
            { num: 3, label: "NCERT Ch 1 • Q3", startSec: 104.88 },
            { num: 4, label: "NCERT Ch 1 • Q4", startSec: 143.81 },
            { num: 5, label: "NCERT Ch 1 • Q5", startSec: 182.95 },
            { num: 6, label: "NCERT Ch 1 • Q6", startSec: 209.86 },
            { num: 7, label: "NCERT Ch 1 • Q7", startSec: 243.41 },
            { num: 8, label: "NCERT Ch 1 • Q8", startSec: 275.9 },
          ],
        },
       },
      { id: "sst-ch02", chapterNum: 2, title: "Oceans and Continents", status: "ready", driveFileId: "1gCiHeqOVpth9dSULSXr6U_SsYC5Gr_Ov", duration: "9:25", summary: { driveFileId: "1gCiHeqOVpth9dSULSXr6U_SsYC5Gr_Ov", durationSec: 565, status: "ready" },
        topics: [
          { id: "2.1", title: "The Blue Planet: Water & Land Distribution", durationSec: 730.06, driveFileId: "19QIFkmwEcZ2VfPIt9KpjCSk_yUo1gYzV", status: "ready" },
          { id: "2.2", title: "The Five Oceans: Life, Monsoon & Hazards", durationSec: 714.6, driveFileId: "1maPb6PqeAPiqOCaBcCGsTiPSF29U-FB0", status: "ready" },
          { id: "2.3", title: "The Seven Continents & India's Island Chains", durationSec: 719.45, driveFileId: "1x7uPMbApGkznEqRTYW6n91cljVq4qYmU", status: "ready" },
        ],
        questions: {
          driveFileId: "12-CaYH1hmuRaHvDPF_HOkXPoxAjxaRAz",
          durationSec: 251.06,
          status: "ready",
          items: [
            { num: 1, label: "NCERT Ch 2 • Q1", startSec: 22.7 },
            { num: 2, label: "NCERT Ch 2 • Q2", startSec: 55.49 },
            { num: 3, label: "NCERT Ch 2 • Q3", startSec: 83.21 },
            { num: 4, label: "NCERT Ch 2 • Q4", startSec: 112.54 },
            { num: 5, label: "NCERT Ch 2 • Q5", startSec: 145.42 },
            { num: 6, label: "NCERT Ch 2 • Q6", startSec: 176.28 },
            { num: 7, label: "NCERT Ch 2 • Q7", startSec: 205.49 },
          ],
        },
       },
      { id: "sst-ch03", chapterNum: 3, title: "Landforms and Life", status: "ready", driveFileId: "1i7ifEF4j8E1rUhPB7smFVi5jy2Aeoe-d", duration: "9:17", summary: { driveFileId: "1i7ifEF4j8E1rUhPB7smFVi5jy2Aeoe-d", durationSec: 557, status: "ready" },
        topics: [
          { id: "3.1", title: "Mountains: Peaks, Terrace Farming & Mountain Life", durationSec: 737.88, driveFileId: "1sz7Fs0o3vsT1kKIWjVXABqBwP05kCbCk", status: "ready" },
          { id: "3.2", title: "Plateaus: Storehouses of Minerals & Waterfalls", durationSec: 717.0, driveFileId: "1iiGkNRksNAr0TqZBfzwJeH6IxKIp6fAu", status: "ready" },
          { id: "3.3", title: "Plains & Deserts: Fertile Floodplains & Human Resilience", durationSec: 758.64, driveFileId: "1PH7bKk2KDT8gXMFzqMmu4dY4VHmkbLif", status: "ready" },
        ],
        questions: {
          driveFileId: "19H6X2sNVsMLCgoSdnBjIxV3wnWRW91xj",
          durationSec: 215.69,
          status: "ready",
          items: [
            { num: 1, label: "NCERT Ch 3 • Q1", startSec: 20.23 },
            { num: 2, label: "NCERT Ch 3 • Q2", startSec: 54.31 },
            { num: 3, label: "NCERT Ch 3 • Q3", startSec: 78.38 },
            { num: 4, label: "NCERT Ch 3 • Q4", startSec: 100.49 },
            { num: 5, label: "NCERT Ch 3 • Q5", startSec: 124.97 },
            { num: 6, label: "NCERT Ch 3 • Q6", startSec: 150.89 },
            { num: 7, label: "NCERT Ch 3 • Q7", startSec: 172.54 },
          ],
        },
       },
      { id: "sst-ch04", chapterNum: 4, title: "Timeline and Sources of History", status: "ready", driveFileId: "16bHxeH9BCYdQ1sVhz86Ldy6og5QjymkO", duration: "9:52", summary: { driveFileId: "16bHxeH9BCYdQ1sVhz86Ldy6og5QjymkO", durationSec: 592, status: "ready" },
        topics: [
          { id: "4.1", title: "Measuring Historical Time: BCE, CE, Centuries & Millennia", durationSec: 790.22, driveFileId: "1cguOgpYaXqYbR5Roeb8xERy2rjiZYyP4", status: "ready" },
          { id: "4.2", title: "Sources of History & Specialists of the Past", durationSec: 717.94, driveFileId: "1BlpElKDJMFH-yS2egq6jJ83A6yq8sdXA", status: "ready" },
          { id: "4.3", title: "The Beginnings of Human History: Ice Age to Early Villages", durationSec: 757.18, driveFileId: "14yqzJt3ruMRvkdixe9FrncAimUGn9yPO", status: "ready" },
        ],
        questions: {
          driveFileId: "1KWBKGO26GEuQ-NUcd07WCMbbQHudeh1B",
          durationSec: 227.18,
          status: "ready",
          items: [
            { num: 1, label: "NCERT Ch 4 • Q1", startSec: 22.1 },
            { num: 2, label: "NCERT Ch 4 • Q2", startSec: 51.86 },
            { num: 3, label: "NCERT Ch 4 • Q3", startSec: 85.92 },
            { num: 4, label: "NCERT Ch 4 • Q4", startSec: 112.56 },
            { num: 5, label: "NCERT Ch 4 • Q5", startSec: 138.55 },
            { num: 6, label: "NCERT Ch 4 • Q6", startSec: 160.1 },
            { num: 7, label: "NCERT Ch 4 • Q7", startSec: 185.54 },
          ],
        },
       },
      { id: "sst-ch05", chapterNum: 5, title: "India, That Is Bharat", status: "ready", driveFileId: "1berALbiCwPNrxAKDQ0Pe0Dv9gRtT0Cy4", duration: "9:09", summary: { driveFileId: "1berALbiCwPNrxAKDQ0Pe0Dv9gRtT0Cy4", durationSec: 549, status: "ready" },
        topics: [
          { id: "5.1", title: "Ancient Names Within India: Sapta Sindhu, Bharata & Jambudvipa", durationSec: 744.65, driveFileId: "1VntR8jUzbXq8W37kZu-SWW8deIGASVKx", status: "ready" },
          { id: "5.2", title: "How Foreigners Named India: Hind, Indoi, Tianzhu & Hindustan", durationSec: 772.08, driveFileId: "1mTnbSiSvywso4HvE5mfiLYosXVMlxNit", status: "ready" },
        ],
        questions: {
          driveFileId: "1naN65wriPG2-j9O78Squ7h1dRvn3Ofhj",
          durationSec: 185.66,
          status: "ready",
          items: [
            { num: 1, label: "NCERT Ch 5 • Q1", startSec: 21.86 },
            { num: 2, label: "NCERT Ch 5 • Q2", startSec: 47.35 },
            { num: 3, label: "NCERT Ch 5 • Q3", startSec: 70.15 },
            { num: 4, label: "NCERT Ch 5 • Q4", startSec: 95.81 },
            { num: 5, label: "NCERT Ch 5 • Q5", startSec: 119.52 },
            { num: 6, label: "NCERT Ch 5 • Q6", startSec: 144.34 },
          ],
        },
       },
      { id: "sst-ch06", chapterNum: 6, title: "The Beginnings of Indian Civilisation", status: "ready", driveFileId: "1CAlMI5dridxj11sRQ8kRmiHrvc4mHJPY", duration: "9:29", summary: { driveFileId: "1CAlMI5dridxj11sRQ8kRmiHrvc4mHJPY", durationSec: 569, status: "ready" },
        topics: [
          { id: "6.1", title: "What Is a Civilisation & The Sindhu-Sarasvati Cities", durationSec: 754.13, driveFileId: "12nfktKjx6PmcZqfgkeFEk7jeGHzLOxLY", status: "ready" },
          { id: "6.2", title: "Harappan Town Planning, Drainage & Water Management", durationSec: 746.9, driveFileId: "1u6f1YzBqxh7lxEdRnhjtbDp1EHXvcMbu", status: "ready" },
          { id: "6.3", title: "Harappan Crafts, Trade, Daily Life & Decline", durationSec: 795.86, driveFileId: "1rwuxa5KRV_KE4XTiocFT_SE71YGeFtrk", status: "ready" },
        ],
        questions: {
          driveFileId: "1Xf7h_lw6wybQHnWw6rU8dbG7F98icW_Q",
          durationSec: 235.2,
          status: "ready",
          items: [
            { num: 1, label: "NCERT Ch 6 • Q1", startSec: 20.54 },
            { num: 2, label: "NCERT Ch 6 • Q2", startSec: 47.35 },
            { num: 3, label: "NCERT Ch 6 • Q3", startSec: 67.03 },
            { num: 4, label: "NCERT Ch 6 • Q4", startSec: 90.74 },
            { num: 5, label: "NCERT Ch 6 • Q5", startSec: 119.88 },
            { num: 6, label: "NCERT Ch 6 • Q6", startSec: 144.24 },
            { num: 7, label: "NCERT Ch 6 • Q7", startSec: 168.91 },
            { num: 8, label: "NCERT Ch 6 • Q8", startSec: 194.23 },
          ],
        },
       },
      { id: "sst-ch07", chapterNum: 7, title: "India's Cultural Roots", status: "ready", driveFileId: "1BA3Fd3eSfg80hdOB5kbiUvBxKEx15med", duration: "9:10", summary: { driveFileId: "1BA3Fd3eSfg80hdOB5kbiUvBxKEx15med", durationSec: 550, status: "ready" },
        topics: [
          { id: "7.1", title: "The Vedas & Early Vedic Society", durationSec: 747.55, driveFileId: "1-cgiIWy_UL1bGRJjDpjbeLVmyYRqgEvP", status: "ready" },
          { id: "7.2", title: "Upanishads, Buddhism & Jainism", durationSec: 791.5, driveFileId: "1EVqoB9QPb6XZGXWcx3j1M4YHqy4OqaEC", status: "ready" },
          { id: "7.3", title: "Folk & Tribal Traditions: India's Cultural Banyan Tree", durationSec: 783.55, driveFileId: "1G2q71o9JKf_9OGTBQ2qS8CoIDjxZUFZ8", status: "ready" },
        ],
        questions: {
          driveFileId: "1UdbcEsQmaSYnO5e8ajA-CV2II3ymhnNT",
          durationSec: 196.9,
          status: "ready",
          items: [
            { num: 1, label: "NCERT Ch 7 • Q1", startSec: 19.42 },
            { num: 2, label: "NCERT Ch 7 • Q2", startSec: 45.91 },
            { num: 3, label: "NCERT Ch 7 • Q3", startSec: 68.64 },
            { num: 4, label: "NCERT Ch 7 • Q4", startSec: 91.08 },
            { num: 5, label: "NCERT Ch 7 • Q5", startSec: 114.02 },
            { num: 6, label: "NCERT Ch 7 • Q6", startSec: 134.09 },
            { num: 7, label: "NCERT Ch 7 • Q7", startSec: 156.36 },
          ],
        },
       },
      { id: "sst-ch08", chapterNum: 8, title: "Unity in Diversity, or 'Many in the One'", status: "ready", driveFileId: "1_fEQJxiiXwZgEgTWREL_Xk4m_6shyNYh", duration: "9:12", summary: { driveFileId: "1_fEQJxiiXwZgEgTWREL_Xk4m_6shyNYh", durationSec: 552, status: "ready" },
        topics: [
          { id: "8.1", title: "Diversity in Food Grains, Spices & Indian Textiles", durationSec: 797.98, driveFileId: "1vnprXmtEHCaQLOFIKb12bdDkf4nXW5SY", status: "ready" },
          { id: "8.2", title: "Harvest Festivals Across India & Our Shared Epics", durationSec: 817.3, driveFileId: "1JbtNbp-4g9lZuF__AqnYf5wBUPQvNWVT", status: "ready" },
        ],
        questions: {
          driveFileId: "1AnzzFyLgRpOkXa3xQj2auaVe5RVw-b6k",
          durationSec: 183.53,
          status: "ready",
          items: [
            { num: 1, label: "NCERT Ch 8 • Q1", startSec: 20.38 },
            { num: 2, label: "NCERT Ch 8 • Q2", startSec: 55.56 },
            { num: 3, label: "NCERT Ch 8 • Q3", startSec: 80.02 },
            { num: 4, label: "NCERT Ch 8 • Q4", startSec: 105.26 },
            { num: 5, label: "NCERT Ch 8 • Q5", startSec: 127.46 },
            { num: 6, label: "NCERT Ch 8 • Q6", startSec: 148.06 },
          ],
        },
       },
      { id: "sst-ch09", chapterNum: 9, title: "Family and Community", status: "ready", driveFileId: "1gXTRJGVf4iRscBFYTpX5kadw3gaOcGBB", duration: "8:33", summary: { driveFileId: "1gXTRJGVf4iRscBFYTpX5kadw3gaOcGBB", durationSec: 513, status: "ready" },
        topics: [
          { id: "9.1", title: "Types of Families, Kinship and Shared Values", durationSec: 610.7, driveFileId: "1_B_HNkvDNKWHdvaij8LboAehyel6JN9e", status: "ready" },
          { id: "9.2", title: "Community Life, Interdependence and Helping Together", durationSec: 588.84, driveFileId: "1gCBDi1JGbZB76JiDDERt59Nrfc6Z7g_7", status: "ready" },
        ],
        questions: {
          driveFileId: "1ApyLHrPr3ydwbPmvkBUZh0-AykgOieX2",
          durationSec: 147.55,
          status: "ready",
          items: [
            { num: 1, label: "NCERT Ch 9 • Q1", startSec: 17.09 },
            { num: 2, label: "NCERT Ch 9 • Q2", startSec: 43.39 },
            { num: 3, label: "NCERT Ch 9 • Q3", startSec: 64.94 },
            { num: 4, label: "NCERT Ch 9 • Q4", startSec: 81.89 },
            { num: 5, label: "NCERT Ch 9 • Q5", startSec: 99.29 },
            { num: 6, label: "NCERT Ch 9 • Q6", startSec: 113.4 },
          ],
        },
       },
      { id: "sst-ch10", chapterNum: 10, title: "Grassroots Democracy — Part 1: Governance", status: "ready", driveFileId: "1hsjsbkjfmk3XZqx997BJGDA_7iFsHsIi", duration: "8:45", summary: { driveFileId: "1hsjsbkjfmk3XZqx997BJGDA_7iFsHsIi", durationSec: 525, status: "ready" },
        topics: [
          { id: "10.1", title: "Why Governance Matters and the Three Organs of Government", durationSec: 573.17, driveFileId: "1kwgBB1JAS2uom6t29r-Uzrz2Sk8br_63", status: "ready" },
          { id: "10.2", title: "Three Tiers of Government and the Meaning of Democracy", durationSec: 573.6, driveFileId: "1ciqB_7kEErabsnHC2waNO9DHS2d9mxaK", status: "ready" },
        ],
        questions: {
          driveFileId: "161pF45lERROyrg1f4rrfGbDXFabw3nc_",
          durationSec: 120.6,
          status: "ready",
          items: [
            { num: 1, label: "NCERT Ch 10 • Q1", startSec: 12.67 },
            { num: 2, label: "NCERT Ch 10 • Q2", startSec: 28.78 },
            { num: 3, label: "NCERT Ch 10 • Q3", startSec: 42.14 },
            { num: 4, label: "NCERT Ch 10 • Q4", startSec: 55.39 },
            { num: 5, label: "NCERT Ch 10 • Q5", startSec: 75.14 },
            { num: 6, label: "NCERT Ch 10 • Q6", startSec: 88.85 },
          ],
        },
       },
      { id: "sst-ch11", chapterNum: 11, title: "Grassroots Democracy — Part 2: Local Government in Rural Areas", status: "ready", driveFileId: "1Np1S5DleJlczvPQKF6FWNI2_stJj8q2D", duration: "8:17", summary: { driveFileId: "1Np1S5DleJlczvPQKF6FWNI2_stJj8q2D", durationSec: 497, status: "ready" },
        topics: [
          { id: "11.1", title: "Gram Sabha and Gram Panchayat", durationSec: 527.83, driveFileId: "1bZpIdYWZtuQc0zzIST7Ybh8xCGJY0V70", status: "ready" },
          { id: "11.2", title: "The Three-Tier Panchayati Raj System", durationSec: 518.83, driveFileId: "1973fxoS2zf35QoCT94XGSGLDRxNLPFDM", status: "ready" },
        ],
        questions: {
          driveFileId: "1S0k3OdaWxNJ9CgzLLduahAoJq8hqw9iL",
          durationSec: 108.6,
          status: "ready",
          items: [
            { num: 1, label: "NCERT Ch 11 • Q1", startSec: 12.29 },
            { num: 2, label: "NCERT Ch 11 • Q2", startSec: 31.9 },
            { num: 3, label: "NCERT Ch 11 • Q3", startSec: 45.34 },
            { num: 4, label: "NCERT Ch 11 • Q4", startSec: 58.66 },
            { num: 5, label: "NCERT Ch 11 • Q5", startSec: 68.62 },
            { num: 6, label: "NCERT Ch 11 • Q6", startSec: 82.03 },
          ],
        },
       },
      { id: "sst-ch12", chapterNum: 12, title: "Grassroots Democracy — Part 3: Local Government in Urban Areas", status: "ready", driveFileId: "1pVsNBHqmP_424JXos0U_OIv_tawI8IjK", duration: "8:52", summary: { driveFileId: "1pVsNBHqmP_424JXos0U_OIv_tawI8IjK", durationSec: 532, status: "ready" },
        topics: [
          { id: "12.1", title: "Urban Local Bodies, Wards and Daily Services", durationSec: 542.26, driveFileId: "10TgYwbTPePn0oRayB6q2SpJ7VarSI57G", status: "ready" },
          { id: "12.2", title: "Municipal Funding, Citizen Duties and Clean Cities", durationSec: 517.82, driveFileId: "1tjQjBou1oNdeQK7Xx5VYflJ490SPeHUr", status: "ready" },
        ],
        questions: {
          driveFileId: "1O2IPpR2QvWyMbs05f-n6ULe5JCfTgC6B",
          durationSec: 98.4,
          status: "ready",
          items: [
            { num: 1, label: "NCERT Ch 12 • Q1", startSec: 13.39 },
            { num: 2, label: "NCERT Ch 12 • Q2", startSec: 27.94 },
            { num: 3, label: "NCERT Ch 12 • Q3", startSec: 37.87 },
            { num: 4, label: "NCERT Ch 12 • Q4", startSec: 49.94 },
            { num: 5, label: "NCERT Ch 12 • Q5", startSec: 59.86 },
            { num: 6, label: "NCERT Ch 12 • Q6", startSec: 71.14 },
          ],
        },
       },
      { id: "sst-ch13", chapterNum: 13, title: "The Value of Work", status: "ready", driveFileId: "1twSW03Q-4e_gz6WzIEXhF26q8XE-AXi1", duration: "8:18", summary: { driveFileId: "1twSW03Q-4e_gz6WzIEXhF26q8XE-AXi1", durationSec: 498, status: "ready" },
        topics: [
          { id: "13.1", title: "Economic and Non-Economic Activities and Types of Payment", durationSec: 566.66, driveFileId: "1AHoAzgLciz1iepH6fZn_2szz7tf5w-Xo", status: "ready" },
          { id: "13.2", title: "Value Addition and the Importance of Community Service", durationSec: 575.28, driveFileId: "1NyxADAX-ig6U94PbFLz7Eq1CYqlMIsaY", status: "ready" },
        ],
        questions: {
          driveFileId: "1IV4frCBCJgIHHPOu8wlE9sqUFk_xlaH6",
          durationSec: 186.31,
          status: "ready",
          items: [
            { num: 1, label: "NCERT Ch 13 • Q1", startSec: 20.59 },
            { num: 2, label: "NCERT Ch 13 • Q2", startSec: 47.74 },
            { num: 3, label: "NCERT Ch 13 • Q3", startSec: 70.99 },
            { num: 4, label: "NCERT Ch 13 • Q4", startSec: 98.62 },
            { num: 5, label: "NCERT Ch 13 • Q5", startSec: 124.22 },
            { num: 6, label: "NCERT Ch 13 • Q6", startSec: 148.92 },
          ],
        },
       },
      { id: "sst-ch14", chapterNum: 14, title: "Economic Activities Around Us", status: "ready", driveFileId: "11kdkM9oE_QibO42LMK6iA390ciD6pXxt", duration: "8:38", summary: { driveFileId: "11kdkM9oE_QibO42LMK6iA390ciD6pXxt", durationSec: 518, status: "ready" },
        topics: [
          { id: "14.1", title: "Primary, Secondary and Tertiary Sectors of the Economy", durationSec: 529.8, driveFileId: "1Ozx7DZNdit_wkHMfM-Ia0ICYhnlmRqwv", status: "ready" },
          { id: "14.2", title: "Interdependence of Sectors and the AMUL Cooperative Story", durationSec: 535.7, driveFileId: "1tV50O3xYg57nhvkdtpD-YFK_ErnbsbRL", status: "ready" },
        ],
        questions: {
          driveFileId: "1xJf_t7TZK3_u37xK_Ww1o4TF7yRHLDRd",
          durationSec: 180.29,
          status: "ready",
          items: [
            { num: 1, label: "NCERT Ch 14 • Q1", startSec: 19.85 },
            { num: 2, label: "NCERT Ch 14 • Q2", startSec: 47.81 },
            { num: 3, label: "NCERT Ch 14 • Q3", startSec: 67.78 },
            { num: 4, label: "NCERT Ch 14 • Q4", startSec: 87.77 },
            { num: 5, label: "NCERT Ch 14 • Q5", startSec: 117.31 },
            { num: 6, label: "NCERT Ch 14 • Q6", startSec: 139.2 },
          ],
        },
       },
    ],
  },
  {
    id: "english",
    subject: "English",
    book: "Poorvi",
    priority: "Humanities",
    chapters: [
      { id: "eng-u01", chapterNum: 1, title: "Fables and Folk Tales", label: "Unit 1", summaryLabel: "Unit Overview", overviewOnly: true, status: "ready", driveFileId: "1Fcx-OF_0uOxHwcflcQD4uD3WNtpfHSit", duration: "8:46", summary: { driveFileId: "1Fcx-OF_0uOxHwcflcQD4uD3WNtpfHSit", durationSec: 526.29, status: "ready" }, pieces: [
          { id: "eng-u01-p01", chapterNum: 1, title: "A Bottle of Dew", label: "1.1", status: "ready", driveFileId: "1lCUzdU0XWPEyLKiMacPH9QXnkaQblozl", duration: "11:58", summary: { driveFileId: "1lCUzdU0XWPEyLKiMacPH9QXnkaQblozl", durationSec: 718.99, status: "ready" },
            questions: {
              driveFileId: "1VZeUTafzCU5tMidKTy7vsQfix_noXwbH",
              durationSec: 289.39,
              status: "ready",
              items: [
                { num: 1, label: "Let us discuss • 1", startSec: 41.09 },
                { num: 2, label: "Let us discuss • 2", startSec: 69.86 },
                { num: 3, label: "Think and reflect", startSec: 94.9 },
                { num: 4, label: "Think and reflect • order", startSec: 116.33 },
                { num: 5, label: "Let us learn • vocabulary", startSec: 139.7 },
                { num: 6, label: "Let us learn • homophones", startSec: 167.21 },
                { num: 7, label: "Let us speak", startSec: 210.29 },
                { num: 8, label: "Let us write", startSec: 242.69 },
              ],
            },
           },
          { id: "eng-u01-p02", chapterNum: 2, title: "The Raven and the Fox", label: "1.2", status: "ready", driveFileId: "1Z7G0Q9np481SPavywbDCIUujXHhjLXbL", duration: "11:50", summary: { driveFileId: "1Z7G0Q9np481SPavywbDCIUujXHhjLXbL", durationSec: 710.92, status: "ready" },
            questions: {
              driveFileId: "1qtIrtVJTu1xZOINOQflC7ykRAa-R3QB6",
              durationSec: 270.96,
              status: "ready",
              items: [
                { num: 1, label: "Let us discuss", startSec: 40.49 },
                { num: 2, label: "Let us discuss • meanings", startSec: 58.56 },
                { num: 3, label: "Think and reflect", startSec: 82.46 },
                { num: 4, label: "Think and reflect • pride", startSec: 104.4 },
                { num: 5, label: "Let us learn • rhyme", startSec: 123.02 },
                { num: 6, label: "Let us learn • alliteration", startSec: 148.15 },
                { num: 7, label: "Let us speak", startSec: 184.7 },
                { num: 8, label: "Let us write", startSec: 216.77 },
              ],
            },
           },
          { id: "eng-u01-p03", chapterNum: 3, title: "Rama to the Rescue", label: "1.3", status: "ready", driveFileId: "1goag1jQUNEj5fWyXlS3ByG6CZ7N3SSlZ", duration: "11:34", summary: { driveFileId: "1goag1jQUNEj5fWyXlS3ByG6CZ7N3SSlZ", durationSec: 694.41, status: "ready" },
            questions: {
              driveFileId: "1X39oh_7PBp8Y0FGmGaPqwayQE3SCnSkS",
              durationSec: 234.43,
              status: "ready",
              items: [
                { num: 1, label: "Let us discuss", startSec: 39.91 },
                { num: 2, label: "Think and reflect", startSec: 62.78 },
                { num: 3, label: "Let us learn • contractions", startSec: 85.2 },
                { num: 4, label: "Let us learn • present progressive", startSec: 123.98 },
                { num: 5, label: "Let us learn • adverbs", startSec: 143.47 },
                { num: 6, label: "Let us speak", startSec: 159.58 },
                { num: 7, label: "Let us write", startSec: 184.39 },
              ],
            },
           },
        ] },
      { id: "eng-u02", chapterNum: 2, title: "Friendship", label: "Unit 2", summaryLabel: "Unit Overview", overviewOnly: true, status: "ready", driveFileId: "1B8HMgUTYNT0ntp2fBN9gYB5aKMuzwNx3", duration: "7:43", summary: { driveFileId: "1B8HMgUTYNT0ntp2fBN9gYB5aKMuzwNx3", durationSec: 462.6, status: "ready" }, pieces: [
          { id: "eng-u02-p01", chapterNum: 1, title: "The Unlikely Best Friends", label: "2.1", status: "ready", driveFileId: "1Ek5yeZLNz9l-tzASRKUvWL7Y_Qf7xs2_", duration: "11:21", summary: { driveFileId: "1Ek5yeZLNz9l-tzASRKUvWL7Y_Qf7xs2_", durationSec: 681.03, status: "ready" },
            questions: {
              driveFileId: "1Omc_agc3ZKAq1LfGkl3NrpxFslVUHxvF",
              durationSec: 219.34,
              status: "ready",
              items: [
                { num: 1, label: "Let us discuss", startSec: 40.34 },
                { num: 2, label: "Think and reflect", startSec: 59.06 },
                { num: 3, label: "Let us learn • opposites", startSec: 82.49 },
                { num: 4, label: "Let us learn • past tense", startSec: 100.99 },
                { num: 5, label: "Let us learn • neither nor", startSec: 140.62 },
                { num: 6, label: "Let us speak", startSec: 155.04 },
                { num: 7, label: "Let us write", startSec: 173.04 },
              ],
            },
           },
          { id: "eng-u02-p02", chapterNum: 2, title: "A Friend's Prayer", label: "2.2", status: "ready", driveFileId: "1lONy6-CiDfg8cL9u-uVTZC98rlh-hwi8", duration: "11:33", summary: { driveFileId: "1lONy6-CiDfg8cL9u-uVTZC98rlh-hwi8", durationSec: 693.81, status: "ready" },
            questions: {
              driveFileId: "1Ov5mozXAkakun1L6B_TNVglbGwuCDZr4",
              durationSec: 223.44,
              status: "ready",
              items: [
                { num: 1, label: "Let us discuss", startSec: 37.7 },
                { num: 2, label: "Think and reflect • summary", startSec: 57.41 },
                { num: 3, label: "Think and reflect • lines", startSec: 79.54 },
                { num: 4, label: "Think and reflect • prayer", startSec: 103.63 },
                { num: 5, label: "Let us learn • vocabulary", startSec: 121.08 },
                { num: 6, label: "Let us speak", startSec: 154.15 },
                { num: 7, label: "Let us write", startSec: 174.22 },
              ],
            },
           },
          { id: "eng-u02-p03", chapterNum: 3, title: "The Chair", label: "2.3", status: "ready", driveFileId: "1bRPvX6pk7oXFuhJO6aeVSM-avQNZFJLg", duration: "11:22", summary: { driveFileId: "1bRPvX6pk7oXFuhJO6aeVSM-avQNZFJLg", durationSec: 682.46, status: "ready" },
            questions: {
              driveFileId: "1xUNz9raHUexLyrvY-4yVnQJaSqX8RfIM",
              durationSec: 225.86,
              status: "ready",
              items: [
                { num: 1, label: "Let us discuss", startSec: 38.59 },
                { num: 2, label: "Think and reflect", startSec: 62.86 },
                { num: 3, label: "Think and reflect • meaning", startSec: 89.21 },
                { num: 4, label: "Let us learn • suffixes", startSec: 106.97 },
                { num: 5, label: "Let us learn • adjectives", startSec: 121.87 },
                { num: 6, label: "Let us speak", startSec: 154.32 },
                { num: 7, label: "Let us write", startSec: 181.08 },
              ],
            },
           },
        ] },
      { id: "eng-u03", chapterNum: 3, title: "Nurturing Nature", label: "Unit 3", summaryLabel: "Unit Overview", overviewOnly: true, status: "ready", driveFileId: "1k9Zth8LsEOdjC4MctsZiyvgN-2wT8wlO", duration: "7:44", summary: { driveFileId: "1k9Zth8LsEOdjC4MctsZiyvgN-2wT8wlO", durationSec: 464.24, status: "ready" }, pieces: [
          { id: "eng-u03-p01", chapterNum: 1, title: "Neem Baba", label: "3.1", status: "ready", driveFileId: "1M38WpQx3pSOTyBVdJHLUQEr8yUy30mox", duration: "11:01", summary: { driveFileId: "1M38WpQx3pSOTyBVdJHLUQEr8yUy30mox", durationSec: 661.61, status: "ready" },
            questions: {
              driveFileId: "1UkYotX9wQoTOZSePy62Djw2VXAhCRUub",
              durationSec: 240.55,
              status: "ready",
              items: [
                { num: 1, label: "Let us discuss", startSec: 38.14 },
                { num: 2, label: "Think and reflect", startSec: 66.0 },
                { num: 3, label: "Let us learn • compounds", startSec: 98.11 },
                { num: 4, label: "Let us learn • past tense", startSec: 115.85 },
                { num: 5, label: "Let us learn • personification", startSec: 160.2 },
                { num: 6, label: "Let us speak", startSec: 173.9 },
                { num: 7, label: "Let us write", startSec: 197.62 },
              ],
            },
           },
          { id: "eng-u03-p02", chapterNum: 2, title: "What a Bird Thought", label: "3.2", status: "ready", driveFileId: "1annF-jrq37WJktoVh63tTpz549Hpdn6e", duration: "11:11", summary: { driveFileId: "1annF-jrq37WJktoVh63tTpz549Hpdn6e", durationSec: 671.56, status: "ready" },
            questions: {
              driveFileId: "1r27pjdP1cd_qL0fF9gUd6bh9Bjpl4fXi",
              durationSec: 233.42,
              status: "ready",
              items: [
                { num: 1, label: "Let us discuss", startSec: 40.42 },
                { num: 2, label: "Let us discuss • words", startSec: 57.17 },
                { num: 3, label: "Think and reflect", startSec: 69.22 },
                { num: 4, label: "Think and reflect • flight", startSec: 93.79 },
                { num: 5, label: "Let us learn • rhyme", startSec: 111.86 },
                { num: 6, label: "Let us learn • describing words", startSec: 126.43 },
                { num: 7, label: "Let us speak", startSec: 160.42 },
                { num: 8, label: "Let us write", startSec: 186.67 },
              ],
            },
           },
          { id: "eng-u03-p03", chapterNum: 3, title: "Spices that Heal Us", label: "3.3", status: "ready", driveFileId: "1SO6RxOxVytXBX5xbq0aczaJ-9Ku7HK7F", duration: "11:29", summary: { driveFileId: "1SO6RxOxVytXBX5xbq0aczaJ-9Ku7HK7F", durationSec: 689.84, status: "ready" },
            questions: {
              driveFileId: "1QdItUlI5jcMCZZHV96kvLK8xRHo2TZU_",
              durationSec: 222.17,
              status: "ready",
              items: [
                { num: 1, label: "Think and reflect", startSec: 39.96 },
                { num: 2, label: "Think and reflect • spices", startSec: 64.32 },
                { num: 3, label: "Think and reflect • why", startSec: 86.18 },
                { num: 4, label: "Let us learn • modals", startSec: 103.8 },
                { num: 5, label: "Let us speak", startSec: 145.27 },
                { num: 6, label: "Let us write", startSec: 169.39 },
              ],
            },
           },
        ] },
      { id: "eng-u04", chapterNum: 4, title: "Sports and Wellness", label: "Unit 4", summaryLabel: "Unit Overview", overviewOnly: true, status: "ready", driveFileId: "1klCDriz_Xj7gpRh9-4Mq_O3aY-y_otWw", duration: "7:51", summary: { driveFileId: "1klCDriz_Xj7gpRh9-4Mq_O3aY-y_otWw", durationSec: 471.17, status: "ready" }, pieces: [
          { id: "eng-u04-p01", chapterNum: 1, title: "Change of Heart", label: "4.1", status: "ready", driveFileId: "1VMx8ejsIhbu_A-cRCUU_5343tCDpUONo", duration: "11:14", summary: { driveFileId: "1VMx8ejsIhbu_A-cRCUU_5343tCDpUONo", durationSec: 674.15, status: "ready" },
            questions: {
              driveFileId: "1sf2p5XSVJGeD-33RNABj3NSUTB1bf7jb",
              durationSec: 230.04,
              status: "ready",
              items: [
                { num: 1, label: "Let us discuss", startSec: 39.94 },
                { num: 2, label: "Let us discuss • Surya", startSec: 59.06 },
                { num: 3, label: "Think and reflect", startSec: 77.62 },
                { num: 4, label: "Let us learn • past perfect", startSec: 114.98 },
                { num: 5, label: "Let us speak", startSec: 152.42 },
                { num: 6, label: "Let us write", startSec: 176.71 },
              ],
            },
           },
          { id: "eng-u04-p02", chapterNum: 2, title: "The Winner", label: "4.2", status: "ready", driveFileId: "13Dw5C_fyMHIKvQYSHYqRboetO2kqs5RL", duration: "10:55", summary: { driveFileId: "13Dw5C_fyMHIKvQYSHYqRboetO2kqs5RL", durationSec: 655.99, status: "ready" },
            questions: {
              driveFileId: "1DTUszXN59SeLnw-gpemQ5eER77sEfnQT",
              durationSec: 213.53,
              status: "ready",
              items: [
                { num: 1, label: "Let us discuss", startSec: 39.17 },
                { num: 2, label: "Let us discuss • summary", startSec: 63.79 },
                { num: 3, label: "Think and reflect", startSec: 83.14 },
                { num: 4, label: "Let us learn • personification", startSec: 104.76 },
                { num: 5, label: "Let us speak", startSec: 137.14 },
                { num: 6, label: "Let us write", startSec: 162.31 },
              ],
            },
           },
          { id: "eng-u04-p03", chapterNum: 3, title: "Yoga—A Way of Life", label: "4.3", status: "ready", driveFileId: "1AFfsZHDOVQiguhWq0Liz1_6UAD15wLl-", duration: "11:21", summary: { driveFileId: "1AFfsZHDOVQiguhWq0Liz1_6UAD15wLl-", durationSec: 681.19, status: "ready" },
            questions: {
              driveFileId: "1W1si0_UkWD6qky116Y013_xP74NvJZVO",
              durationSec: 194.28,
              status: "ready",
              items: [
                { num: 1, label: "Let us discuss", startSec: 41.14 },
                { num: 2, label: "Think and reflect", startSec: 60.05 },
                { num: 3, label: "Let us learn • practice", startSec: 83.9 },
                { num: 4, label: "Let us speak", startSec: 118.46 },
                { num: 5, label: "Let us write", startSec: 140.86 },
              ],
            },
           },
        ] },
      { id: "eng-u05", chapterNum: 5, title: "Culture and Tradition", label: "Unit 5", summaryLabel: "Unit Overview", overviewOnly: true, status: "ready", driveFileId: "1M0v_FU51IkZEuHIH1rE14Hf-QRC8gqqt", duration: "7:47", summary: { driveFileId: "1M0v_FU51IkZEuHIH1rE14Hf-QRC8gqqt", durationSec: 466.68, status: "ready" }, pieces: [
          { id: "eng-u05-p01", chapterNum: 1, title: "Hamara Bharat—Incredible India!", label: "5.1", status: "ready", driveFileId: "1Rccqqkudra7W28VZrwOqNib0d1B1dQCF", duration: "11:13", summary: { driveFileId: "1Rccqqkudra7W28VZrwOqNib0d1B1dQCF", durationSec: 673.17, status: "ready" },
            questions: {
              driveFileId: "1LvTs4hISSKEogi4jxcVS1gQWpZyYGhc6",
              durationSec: 240.53,
              status: "ready",
              items: [
                { num: 1, label: "Let us discuss", startSec: 42.53 },
                { num: 2, label: "Let us discuss • table", startSec: 62.02 },
                { num: 3, label: "Think and reflect", startSec: 83.45 },
                { num: 4, label: "Let us learn • sequence", startSec: 114.1 },
                { num: 5, label: "Let us learn • present tense", startSec: 132.86 },
                { num: 6, label: "Let us speak", startSec: 168.67 },
                { num: 7, label: "Let us write", startSec: 197.11 },
              ],
            },
           },
          { id: "eng-u05-p02", chapterNum: 2, title: "The Kites", label: "5.2", status: "ready", driveFileId: "1RFbVOBES8zORrP303xKx8LkpUvkXsy_e", duration: "11:12", summary: { driveFileId: "1RFbVOBES8zORrP303xKx8LkpUvkXsy_e", durationSec: 672.01, status: "ready" },
            questions: {
              driveFileId: "1SWiDHYgiRFelZhZ3E86ZEsYjhFN1P3_K",
              durationSec: 217.54,
              status: "ready",
              items: [
                { num: 1, label: "Let us discuss", startSec: 38.66 },
                { num: 2, label: "Let us discuss • simile", startSec: 57.55 },
                { num: 3, label: "Let us discuss • alliteration", startSec: 77.14 },
                { num: 4, label: "Think and reflect", startSec: 110.57 },
                { num: 5, label: "Let us learn • kite parts", startSec: 137.35 },
                { num: 6, label: "Let us speak", startSec: 150.38 },
                { num: 7, label: "Let us write", startSec: 171.41 },
              ],
            },
           },
          { id: "eng-u05-p03", chapterNum: 3, title: "Ila Sachani: Embroidering Dreams with her Feet", label: "5.3", status: "ready", driveFileId: "1XDblit4IMyFRcZ1OZeS9LHUQxjAmj73Z", duration: "11:04", summary: { driveFileId: "1XDblit4IMyFRcZ1OZeS9LHUQxjAmj73Z", durationSec: 664.75, status: "ready" },
            questions: {
              driveFileId: "1NdTR5wkpRQLCxqpkaDiYawlHUOzM6u7k",
              durationSec: 235.54,
              status: "ready",
              items: [
                { num: 1, label: "Let us discuss", startSec: 41.57 },
                { num: 2, label: "Think and reflect", startSec: 61.54 },
                { num: 3, label: "Think and reflect • exhibition", startSec: 85.68 },
                { num: 4, label: "Let us learn • synonyms", startSec: 110.74 },
                { num: 5, label: "Let us learn • quantity", startSec: 129.31 },
                { num: 6, label: "Let us speak", startSec: 166.3 },
                { num: 7, label: "Let us write", startSec: 185.66 },
              ],
            },
           },
          { id: "eng-u05-p04", chapterNum: 4, title: "National War Memorial", label: "5.4", status: "ready", driveFileId: "1s7DpbQSpXHScgaPRFEhIVAiKtCvuJFlJ", duration: "11:22", summary: { driveFileId: "1s7DpbQSpXHScgaPRFEhIVAiKtCvuJFlJ", durationSec: 682.65, status: "ready" },
            questions: {
              driveFileId: "13HpeYc4erjVkRvtjOST7_cUYpLTsE4Nt",
              durationSec: 183.02,
              status: "ready",
              items: [
                { num: 1, label: "Poem understanding • 1", startSec: 40.01 },
                { num: 2, label: "Poem understanding • 2", startSec: 55.87 },
                { num: 3, label: "Poem understanding • 3", startSec: 71.3 },
                { num: 4, label: "Let us learn • rhyme", startSec: 83.98 },
                { num: 5, label: "Activities", startSec: 116.52 },
                { num: 6, label: "Let us explore", startSec: 137.23 },
              ],
            },
           },
        ] },
    ],
  },
  {
    id: "hindi",
    subject: "Hindi",
    book: "Malhar",
    priority: "Languages",
    bookOverviews: [
      { id: "hindi-overview-1", title: "Malhar Overview Part 1: Chapters 1–3", driveFileId: "1loJ1sqIQQo48cAmkdvV95PddeH5p6wgT", status: "ready", durationSec: 470.07 },
      { id: "hindi-overview-2", title: "Malhar Overview Part 2: Chapters 4–7", driveFileId: "1-qLlbtgw-TC62dyfiyiJwrIDWg43Nhs_", status: "ready", durationSec: 489.69 },
      { id: "hindi-overview-3", title: "Malhar Overview Part 3: Chapters 8–10", driveFileId: "1YBqhRpjevhVCQPxjTa2rRHF2E0YRaGgx", status: "ready", durationSec: 476.21 },
      { id: "hindi-overview-4", title: "Malhar Overview Part 4: Chapters 11–13", driveFileId: "1t951yQvlZma1BKP6SCGQVFHbYXmLUQWF", status: "ready", durationSec: 419.46 },
    ],
    chapters: [
      { id: "hindi-ch01", chapterNum: 1, title: "मातृभूमि", status: "ready", driveFileId: "160A5nOy_hqaBgFLSg_qX2lMkAucAN4lt", duration: "11:53", summary: { driveFileId: "160A5nOy_hqaBgFLSg_qX2lMkAucAN4lt", durationSec: 713.89, status: "ready" },
        questions: {
          driveFileId: "1uTHrUJhknfQx60VphbZBrw-Ux1t6p4bI",
          durationSec: 322.25,
          status: "ready",
          items: [
            { num: 1, label: "मेरी समझ से • 1", startSec: 50.38 },
            { num: 2, label: "मेरी समझ से • 2", startSec: 81.12 },
            { num: 3, label: "मिलकर करें मिलान", startSec: 104.86 },
            { num: 4, label: "सोच-विचार के लिए", startSec: 146.54 },
            { num: 5, label: "पंक्तियों पर चर्चा", startSec: 177.43 },
            { num: 6, label: "शब्दों के रूप", startSec: 204.26 },
            { num: 7, label: "आपकी बात", startSec: 268.68 },
          ],
        },
       },
      { id: "hindi-ch02", chapterNum: 2, title: "गोल", status: "ready", driveFileId: "1sttl77iOiPOCEsRQATsrVJz5U-dqoa9F", duration: "11:59", summary: { driveFileId: "1sttl77iOiPOCEsRQATsrVJz5U-dqoa9F", durationSec: 719.97, status: "ready" },
        questions: {
          driveFileId: "1rfdvqviF7Rr-WyUgNf0xzZLFT0w3Zd5M",
          durationSec: 289.03,
          status: "ready",
          items: [
            { num: 1, label: "मेरी समझ से • 1", startSec: 51.96 },
            { num: 2, label: "मेरी समझ से • 2", startSec: 81.1 },
            { num: 3, label: "मिलकर करें मिलान", startSec: 101.18 },
            { num: 4, label: "सोच-विचार के लिए", startSec: 140.18 },
            { num: 5, label: "पंक्तियों पर चर्चा", startSec: 166.92 },
            { num: 6, label: "बात पर बल देना", startSec: 189.7 },
            { num: 7, label: "आपकी बात", startSec: 239.93 },
          ],
        },
       },
      { id: "hindi-ch03", chapterNum: 3, title: "पहली बूँद", status: "ready", driveFileId: "189eQVOm-mx0bi0Fv3SQ9wyQROKxT-WlJ", duration: "11:35", summary: { driveFileId: "189eQVOm-mx0bi0Fv3SQ9wyQROKxT-WlJ", durationSec: 695.86, status: "ready" },
        questions: {
          driveFileId: "1zxdfJ5-1uDuggDeFluieaMe3snCexwbu",
          durationSec: 249.86,
          status: "ready",
          items: [
            { num: 1, label: "मेरी समझ से • 1", startSec: 52.13 },
            { num: 2, label: "मेरी समझ से • 2", startSec: 73.63 },
            { num: 3, label: "मिलकर करें मिलान", startSec: 95.02 },
            { num: 4, label: "सोच-विचार के लिए", startSec: 121.08 },
            { num: 5, label: "शब्द एक अर्थ अनेक", startSec: 146.54 },
            { num: 6, label: "आपकी बात", startSec: 199.66 },
          ],
        },
       },
      { id: "hindi-ch04", chapterNum: 4, title: "हार की जीत", status: "ready", driveFileId: "1XsmA6qtmWJITq-Ltb-eD0cqoD_DMzBui", duration: "11:03", summary: { driveFileId: "1XsmA6qtmWJITq-Ltb-eD0cqoD_DMzBui", durationSec: 663.09, status: "ready" },
        questions: {
          driveFileId: "14eNxgPpo5O5TJVhAYSnTzXQNbbFhDQW8",
          durationSec: 287.9,
          status: "ready",
          items: [
            { num: 1, label: "मेरी समझ से • 1", startSec: 57.62 },
            { num: 2, label: "मेरी समझ से • 2", startSec: 80.81 },
            { num: 3, label: "शीर्षक", startSec: 108.12 },
            { num: 4, label: "सोच-विचार के लिए", startSec: 141.46 },
            { num: 5, label: "मुहावरे और विशेषण", startSec: 172.87 },
            { num: 6, label: "सुलतान की कहानी", startSec: 231.1 },
          ],
        },
       },
      { id: "hindi-ch05", chapterNum: 5, title: "रहीम के दोहे", status: "ready", driveFileId: "1TWzw4S9luF9T43FuBWCeqQIhaC5TfY6_", duration: "11:33", summary: { driveFileId: "1TWzw4S9luF9T43FuBWCeqQIhaC5TfY6_", durationSec: 693.78, status: "ready" },
        questions: {
          driveFileId: "1VneuAXjZGinx-6zPyWX1MbylCpsZFIUf",
          durationSec: 262.54,
          status: "ready",
          items: [
            { num: 1, label: "मेरी समझ से • 1", startSec: 54.34 },
            { num: 2, label: "मेरी समझ से • 2", startSec: 80.54 },
            { num: 3, label: "मिलकर करें मिलान", startSec: 100.18 },
            { num: 4, label: "सोच-विचार के लिए", startSec: 130.06 },
            { num: 5, label: "शब्दों की बात", startSec: 161.47 },
            { num: 6, label: "आपकी बात", startSec: 212.21 },
          ],
        },
       },
      { id: "hindi-ch06", chapterNum: 6, title: "मेरी माँ", status: "ready", driveFileId: "14IgHqoEyvPmoUnP39RrdKbnZKDoS40xO", duration: "11:20", summary: { driveFileId: "14IgHqoEyvPmoUnP39RrdKbnZKDoS40xO", durationSec: 680.95, status: "ready" },
        questions: {
          driveFileId: "1S5dxPwRia8qGi5WBCIpFvf2vdgdkIZzL",
          durationSec: 251.59,
          status: "ready",
          items: [
            { num: 1, label: "मेरी समझ से • 1", startSec: 57.26 },
            { num: 2, label: "मेरी समझ से • 2", startSec: 78.38 },
            { num: 3, label: "मिलकर करें मिलान", startSec: 94.51 },
            { num: 4, label: "सोच-विचार के लिए", startSec: 122.11 },
            { num: 5, label: "पंक्तियों पर चर्चा", startSec: 143.62 },
            { num: 6, label: "शब्द-प्रयोग", startSec: 165.7 },
            { num: 7, label: "आपकी बात", startSec: 204.79 },
          ],
        },
       },
      { id: "hindi-ch07", chapterNum: 7, title: "जलाते चलो", status: "ready", driveFileId: "1CASrEwNHTKemgsDkbO11EyrfYpAWyuwf", duration: "11:57", summary: { driveFileId: "1CASrEwNHTKemgsDkbO11EyrfYpAWyuwf", durationSec: 717.46, status: "ready" },
        questions: {
          driveFileId: "171wv9HSxYS5KdutJlsij1a5YKpL076pj",
          durationSec: 243.96,
          status: "ready",
          items: [
            { num: 1, label: "मेरी समझ से • 1", startSec: 56.78 },
            { num: 2, label: "मेरी समझ से • 2", startSec: 79.42 },
            { num: 3, label: "मिलकर करें मिलान", startSec: 98.54 },
            { num: 4, label: "प्रतीक", startSec: 127.2 },
            { num: 5, label: "सा, सी, से", startSec: 146.88 },
            { num: 6, label: "आपकी बात", startSec: 193.03 },
          ],
        },
       },
      { id: "hindi-ch08", chapterNum: 8, title: "सत्रिया और बिहू नृत्य", status: "ready", driveFileId: "14td8cePaU_w7CVhHpjiOqbwDD6VLjh6X", duration: "11:39", summary: { driveFileId: "14td8cePaU_w7CVhHpjiOqbwDD6VLjh6X", durationSec: 699.76, status: "ready" },
        questions: {
          driveFileId: "1sHGJxXtZBFh9rt_z4B-sbmeIpN4VgAYg",
          durationSec: 265.61,
          status: "ready",
          items: [
            { num: 1, label: "मेरी समझ से • 1", startSec: 58.1 },
            { num: 2, label: "मेरी समझ से • 2", startSec: 77.95 },
            { num: 3, label: "मिलकर करें मिलान", startSec: 101.86 },
            { num: 4, label: "सोच-विचार के लिए", startSec: 132.43 },
            { num: 5, label: "तीन बिहू", startSec: 160.06 },
            { num: 6, label: "आपकी बात", startSec: 212.33 },
          ],
        },
       },
      { id: "hindi-ch09", chapterNum: 9, title: "मैया मैं नहिं माखन खायो", status: "ready", driveFileId: "1iNXTcQaalI7MP7kkwSdu6ZS7Lj7xDICU", duration: "11:37", summary: { driveFileId: "1iNXTcQaalI7MP7kkwSdu6ZS7Lj7xDICU", durationSec: 697.52, status: "ready" },
        questions: {
          driveFileId: "1F3xuPyf-EDXD30RXA3MxTwnKzxoq2SGl",
          durationSec: 255.05,
          status: "ready",
          items: [
            { num: 1, label: "मेरी समझ से • 1", startSec: 57.17 },
            { num: 2, label: "मेरी समझ से • 2", startSec: 79.9 },
            { num: 3, label: "मिलकर करें मिलान", startSec: 102.26 },
            { num: 4, label: "सोच-विचार के लिए", startSec: 129.29 },
            { num: 5, label: "शब्दों के रूप", startSec: 155.4 },
            { num: 6, label: "आपकी बात", startSec: 199.87 },
          ],
        },
       },
      { id: "hindi-ch10", chapterNum: 10, title: "परीक्षा", status: "ready", driveFileId: "1MOZY9wVdGBtHGmjgevtx5eqjiPWaNYLk", duration: "11:03", summary: { driveFileId: "1MOZY9wVdGBtHGmjgevtx5eqjiPWaNYLk", durationSec: 663.87, status: "ready" },
        questions: {
          driveFileId: "1iRYV26RkOV8pz9C2TqYuiZmifEDHT65O",
          durationSec: 252.36,
          status: "ready",
          items: [
            { num: 1, label: "मेरी समझ से • 1", startSec: 59.16 },
            { num: 2, label: "मेरी समझ से • 2", startSec: 77.88 },
            { num: 3, label: "सोच-विचार के लिए", startSec: 96.96 },
            { num: 4, label: "विपरीतार्थक शब्द", startSec: 125.04 },
            { num: 5, label: "कहावतें", startSec: 167.35 },
            { num: 6, label: "आपकी बात", startSec: 198.65 },
          ],
        },
       },
      { id: "hindi-ch11", chapterNum: 11, title: "चेतक की वीरता", status: "ready", driveFileId: "1UUyllMRQDLpMA3dbP3SVP0JwNi4VI9di", duration: "11:40", summary: { driveFileId: "1UUyllMRQDLpMA3dbP3SVP0JwNi4VI9di", durationSec: 700.08, status: "ready" },
        questions: {
          driveFileId: "164JXHf8rZJ8eA_5s-5lYZq1pzw6KtmEp",
          durationSec: 218.04,
          status: "ready",
          items: [
            { num: 1, label: "मेरी समझ से • 1", startSec: 55.61 },
            { num: 2, label: "मेरी समझ से • 2", startSec: 71.74 },
            { num: 3, label: "पंक्तियों पर चर्चा", startSec: 89.78 },
            { num: 4, label: "मिलकर करें मिलान", startSec: 111.29 },
            { num: 5, label: "समानार्थी शब्द", startSec: 128.14 },
            { num: 6, label: "शीर्षक", startSec: 170.23 },
          ],
        },
       },
      { id: "hindi-ch12", chapterNum: 12, title: "हिंद महासागर में छोटा-सा हिंदुस्तान", status: "ready", driveFileId: "1L7lJGQuOjtxqbu_DhgvuQT0iDRG4J7_7", duration: "11:57", summary: { driveFileId: "1L7lJGQuOjtxqbu_DhgvuQT0iDRG4J7_7", durationSec: 717.93, status: "ready" },
        questions: {
          driveFileId: "10vwDUoPUnZOBn3nts9w46vf-x1c-0f7R",
          durationSec: 235.01,
          status: "ready",
          items: [
            { num: 1, label: "मेरी समझ से • 1", startSec: 56.14 },
            { num: 2, label: "मेरी समझ से • 2", startSec: 77.74 },
            { num: 3, label: "सोच-विचार के लिए", startSec: 98.59 },
            { num: 4, label: "मिलकर करें मिलान", startSec: 121.44 },
            { num: 5, label: "संज्ञा के स्थान पर", startSec: 143.54 },
            { num: 6, label: "आपकी बात", startSec: 182.35 },
          ],
        },
       },
      { id: "hindi-ch13", chapterNum: 13, title: "पेड़ की बात", status: "ready", driveFileId: "1IAQRnhGEYDPaNUkQZi-_Ky5ZWpP9FWp9", duration: "11:40", summary: { driveFileId: "1IAQRnhGEYDPaNUkQZi-_Ky5ZWpP9FWp9", durationSec: 700.17, status: "ready" },
        questions: {
          driveFileId: "1YgsE6JxtYpanWU6fmjumBEaBqFF4XI-M",
          durationSec: 244.2,
          status: "ready",
          items: [
            { num: 1, label: "मेरी समझ से • 1", startSec: 57.29 },
            { num: 2, label: "मेरी समझ से • 2", startSec: 78.43 },
            { num: 3, label: "मिलकर करें मिलान", startSec: 97.13 },
            { num: 4, label: "सोच-विचार के लिए", startSec: 120.34 },
            { num: 5, label: "शब्दों के रूप", startSec: 147.41 },
            { num: 6, label: "लेख की रचना", startSec: 183.53 },
          ],
        },
       },
    ],
  },
  {
    id: "sanskrit",
    subject: "Sanskrit",
    book: "Deepakam",
    priority: "Languages",
    chapters: [
      { id: "sanskrit-ch01", chapterNum: 1, title: "वयं वर्णमालां पठामः", status: "ready", driveFileId: "1WRVlS9C6uRbREGIRkxr_VEW_TWYAoYdT", duration: "8:18", summary: { driveFileId: "1WRVlS9C6uRbREGIRkxr_VEW_TWYAoYdT", durationSec: 497.7, status: "ready" },
        questions: {
          driveFileId: "1MX8tOcQPXZou7e0CeJrk81_oKcR9zDZI",
          durationSec: 210.79,
          status: "ready",
          items: [
            { num: 1, label: "अभ्यास • चित्र", startSec: 50.59 },
            { num: 2, label: "अभ्यास • वर्णसमूह", startSec: 70.44 },
            { num: 3, label: "अभ्यास • प्रथम वर्ण", startSec: 86.26 },
            { num: 4, label: "शब्दार्थ", startSec: 108.82 },
            { num: 5, label: "उच्चारण-स्थान", startSec: 126.89 },
            { num: 6, label: "परिवार के नाम", startSec: 165.82 },
          ],
        },
       },
      { id: "sanskrit-ch02", chapterNum: 2, title: "संयुक्त-व्यञ्जनानि", status: "ready", driveFileId: "178M7fd5wt9HsfnTsxXRDag_C3k3mAWhx", duration: "7:47", summary: { driveFileId: "178M7fd5wt9HsfnTsxXRDag_C3k3mAWhx", durationSec: 466.72, status: "ready" },
        questions: {
          driveFileId: "1mhC6msCd939DPiaaCzwF3annE5Dt09Hb",
          durationSec: 177.34,
          status: "ready",
          items: [
            { num: 1, label: "वर्ण-वियोग", startSec: 48.84 },
            { num: 2, label: "वर्ण-संयोग", startSec: 68.54 },
            { num: 3, label: "शब्दार्थ", startSec: 87.53 },
            { num: 4, label: "और संयोग", startSec: 106.25 },
            { num: 5, label: "परियोजना", startSec: 138.74 },
          ],
        },
       },
      { id: "sanskrit-ch03", chapterNum: 3, title: "एषः कः? एषा का? एतत् किम्?", status: "ready", driveFileId: "1Jza218I6djsGAdDmo03RATasiB_ez4S2", duration: "7:44", summary: { driveFileId: "1Jza218I6djsGAdDmo03RATasiB_ez4S2", durationSec: 464.33, status: "ready" },
        questions: {
          driveFileId: "1VHCTbjHreljqApoqGSD1rh-iCCAtZ7yj",
          durationSec: 194.18,
          status: "ready",
          items: [
            { num: 1, label: "लिंग पहचान", startSec: 50.47 },
            { num: 2, label: "वचन", startSec: 68.38 },
            { num: 3, label: "वाक्य", startSec: 84.07 },
            { num: 4, label: "सम्बद्ध पद", startSec: 102.43 },
            { num: 5, label: "प्रश्न निर्माण", startSec: 119.69 },
            { num: 6, label: "अकारान्त शब्द", startSec: 150.12 },
          ],
        },
       },
      { id: "sanskrit-ch04", chapterNum: 4, title: "अहं च त्वं च", status: "ready", driveFileId: "1PNs7A7Z0LE5vzMWhHD6ktOA21_XelAh1", duration: "7:46", summary: { driveFileId: "1PNs7A7Z0LE5vzMWhHD6ktOA21_XelAh1", durationSec: 466.3, status: "ready" },
        questions: {
          driveFileId: "1dHdKdnb2ykC4sbXXtnr7JHkKHpFZjvFn",
          durationSec: 156.14,
          status: "ready",
          items: [
            { num: 1, label: "पुरुष", startSec: 47.98 },
            { num: 2, label: "वचन बदलना", startSec: 62.62 },
            { num: 3, label: "त्वम् के रूप", startSec: 79.63 },
            { num: 4, label: "प्रश्न निर्माण", startSec: 92.88 },
            { num: 5, label: "अनुस्वार", startSec: 117.1 },
          ],
        },
       },
      { id: "sanskrit-ch05", chapterNum: 5, title: "संख्यागणना ननु सरला", status: "ready", driveFileId: "1JQI8JvwOMkQ9WljTefvSP08uQBbK834K", duration: "8:02", summary: { driveFileId: "1JQI8JvwOMkQ9WljTefvSP08uQBbK834K", durationSec: 481.76, status: "ready" },
        questions: {
          driveFileId: "1An_DMSsnFCzXPdr94IOhBUQgTqkn79-1",
          durationSec: 177.17,
          status: "ready",
          items: [
            { num: 1, label: "एकपदेन उत्तर", startSec: 49.75 },
            { num: 2, label: "उचित संख्या", startSec: 72.6 },
            { num: 3, label: "संख्या और संख्यापद", startSec: 93.94 },
            { num: 4, label: "उपस्थिति पत्र", startSec: 107.93 },
            { num: 5, label: "संख्या प्रसिद्धि", startSec: 137.9 },
          ],
        },
       },
      { id: "sanskrit-ch06", chapterNum: 6, title: "अहं प्रातः उत्तिष्ठामि", status: "ready", driveFileId: "1rdgiNk9gLU9DlyKtf-CDOuuLGqRbpP8J", duration: "8:12", summary: { driveFileId: "1rdgiNk9gLU9DlyKtf-CDOuuLGqRbpP8J", durationSec: 491.64, status: "ready" },
        questions: {
          driveFileId: "1EAOy5OXZ1YHjxtBJkQsN2pZBHga3c-Lz",
          durationSec: 191.45,
          status: "ready",
          items: [
            { num: 1, label: "शिष्टाचार के पद", startSec: 49.18 },
            { num: 2, label: "समय संख्या में", startSec: 69.36 },
            { num: 3, label: "समय अक्षरों में", startSec: 100.13 },
            { num: 4, label: "प्रश्न निर्माण", startSec: 114.55 },
            { num: 5, label: "दिनचर्या", startSec: 145.2 },
          ],
        },
       },
      { id: "sanskrit-ch07", chapterNum: 7, title: "शूराः वयं धीराः वयम्", status: "ready", driveFileId: "1IQTZ7sSadH5g1Mb9Rx-2yusHDHndChU7", duration: "7:49", summary: { driveFileId: "1IQTZ7sSadH5g1Mb9Rx-2yusHDHndChU7", durationSec: 468.68, status: "ready" },
        questions: {
          driveFileId: "10ldMYKOM-2jX32NGEDLv7N1-UrZnQluc",
          durationSec: 192.07,
          status: "ready",
          items: [
            { num: 1, label: "एकपदेन उत्तर", startSec: 53.09 },
            { num: 2, label: "स्थान", startSec: 78.02 },
            { num: 3, label: "वचन परिवर्तन", startSec: 94.85 },
            { num: 4, label: "शब्दार्थ", startSec: 127.34 },
            { num: 5, label: "गीत का भाव", startSec: 146.47 },
          ],
        },
       },
      { id: "sanskrit-ch08", chapterNum: 8, title: "सः एव महान् चित्रकारः", status: "ready", driveFileId: "1in9YV_GxrR9mfBpCtOMZrnd4MJBp_ha8", duration: "7:54", summary: { driveFileId: "1in9YV_GxrR9mfBpCtOMZrnd4MJBp_ha8", durationSec: 473.83, status: "ready" },
        questions: {
          driveFileId: "1AaAvqwLloWnoP_dsx7_FNZTWyQZdDZri",
          durationSec: 170.62,
          status: "ready",
          items: [
            { num: 1, label: "एकपदेन उत्तर", startSec: 52.49 },
            { num: 2, label: "पूर्णवाक्य", startSec: 72.46 },
            { num: 3, label: "राष्ट्रध्वज", startSec: 87.6 },
            { num: 4, label: "रंग पहचान", startSec: 100.87 },
            { num: 5, label: "शब्दार्थ", startSec: 128.54 },
          ],
        },
       },
      { id: "sanskrit-ch09", chapterNum: 9, title: "अतिथिदेवो भव", status: "ready", driveFileId: "13o0-KzSVoaUrYQ4Od5G7zRxinakyrD31", duration: "7:50", summary: { driveFileId: "13o0-KzSVoaUrYQ4Od5G7zRxinakyrD31", durationSec: 469.91, status: "ready" },
        questions: {
          driveFileId: "1kFhO76R0bL0YltJjHSYVEUAxxFhXZgZa",
          durationSec: 174.84,
          status: "ready",
          items: [
            { num: 1, label: "एकपदेन उत्तर", startSec: 50.69 },
            { num: 2, label: "पूर्णवाक्य", startSec: 72.29 },
            { num: 3, label: "प्रश्न बनाना", startSec: 90.74 },
            { num: 4, label: "अव्यय", startSec: 102.12 },
            { num: 5, label: "भोजनशाला", startSec: 131.95 },
          ],
        },
       },
      { id: "sanskrit-ch10", chapterNum: 10, title: "बुद्धिः सर्वार्थसाधिका", status: "ready", driveFileId: "1urRALriohm-QvvlW5-hopkLuTfXk7d85", duration: "7:56", summary: { driveFileId: "1urRALriohm-QvvlW5-hopkLuTfXk7d85", durationSec: 475.78, status: "ready" },
        questions: {
          driveFileId: "1EQP0rk5NykL4laxAur-Oz4a-gqFV5o3H",
          durationSec: 172.85,
          status: "ready",
          items: [
            { num: 1, label: "एकपदेन उत्तर", startSec: 53.98 },
            { num: 2, label: "पूर्णवाक्य", startSec: 75.46 },
            { num: 3, label: "धातु", startSec: 91.58 },
            { num: 4, label: "पुरुष और वचन", startSec: 109.94 },
            { num: 5, label: "धातुरूप", startSec: 134.4 },
          ],
        },
       },
      { id: "sanskrit-ch11", chapterNum: 11, title: "यः जानाति सः पण्डितः", status: "ready", driveFileId: "1fgVMr7EN4XxFUpTqCVN_eJm5G91-XnZp", duration: "8:02", summary: { driveFileId: "1fgVMr7EN4XxFUpTqCVN_eJm5G91-XnZp", durationSec: 481.51, status: "ready" },
        questions: {
          driveFileId: "16JvaxHq5L2t5Yeb23pDLtYzs52RcoNNb",
          durationSec: 177.46,
          status: "ready",
          items: [
            { num: 1, label: "एकपदेन उत्तर", startSec: 50.02 },
            { num: 2, label: "पूर्णवाक्य", startSec: 72.29 },
            { num: 3, label: "षष्ठी विभक्ति", startSec: 90.1 },
            { num: 4, label: "सम्बन्ध", startSec: 108.14 },
            { num: 5, label: "गुरु और शिष्य", startSec: 138.46 },
          ],
        },
       },
      { id: "sanskrit-ch12", chapterNum: 12, title: "त्वम् आपणं गच्छ", status: "ready", driveFileId: "1cTEQyVtfaZIv5pVzk6pREj6wjrUb6_Km", duration: "7:55", summary: { driveFileId: "1cTEQyVtfaZIv5pVzk6pREj6wjrUb6_Km", durationSec: 475.36, status: "ready" },
        questions: {
          driveFileId: "1nFXWwFSUCnM7E8P8YFbK2ORiRE_6pXq0",
          durationSec: 163.78,
          status: "ready",
          items: [
            { num: 1, label: "लोट् लकार", startSec: 48.34 },
            { num: 2, label: "सुभाषित", startSec: 67.61 },
            { num: 3, label: "बहुवचन", startSec: 83.47 },
            { num: 4, label: "वाक्य पूर्ति", startSec: 109.42 },
            { num: 5, label: "विराम चिह्न", startSec: 121.9 },
          ],
        },
       },
      { id: "sanskrit-ch13", chapterNum: 13, title: "पृथिव्यां त्रीणि रत्नानि", status: "ready", driveFileId: "1tVCPufw7-29mss5PpkRfqUyJAbtct6E7", duration: "7:55", summary: { driveFileId: "1tVCPufw7-29mss5PpkRfqUyJAbtct6E7", durationSec: 474.94, status: "ready" },
        questions: {
          driveFileId: "1w9hzEDrpI8B9pnMQECHCZbfkn0GAlXQ_",
          durationSec: 170.45,
          status: "ready",
          items: [
            { num: 1, label: "एकपदेन उत्तर", startSec: 53.3 },
            { num: 2, label: "तीन रत्न", startSec: 70.58 },
            { num: 3, label: "परिश्रम", startSec: 84.6 },
            { num: 4, label: "जन्मभूमि", startSec: 103.13 },
            { num: 5, label: "हाँ या नहीं", startSec: 130.18 },
          ],
        },
       },
      { id: "sanskrit-ch14", chapterNum: 14, title: "आलस्यं हि मनुष्याणां शरीरस्थः महान् रिपुः", status: "ready", driveFileId: "1XYjMSt98zg84TR_TerrBqDCCMAibUGSP", duration: "7:49", summary: { driveFileId: "1XYjMSt98zg84TR_TerrBqDCCMAibUGSP", durationSec: 469.05, status: "ready" },
        questions: {
          driveFileId: "1ny_5Z_rszFH-KpZSFqFAG6X9RqTgEGXM",
          durationSec: 170.06,
          status: "ready",
          items: [
            { num: 1, label: "एकपदेन उत्तर", startSec: 54.58 },
            { num: 2, label: "हाँ या नहीं", startSec: 73.99 },
            { num: 3, label: "द्वितीया विभक्ति", startSec: 90.84 },
            { num: 4, label: "रूप", startSec: 101.35 },
            { num: 5, label: "श्लोक का भाव", startSec: 127.7 },
          ],
        },
       },
      { id: "sanskrit-ch15", chapterNum: 15, title: "माधवस्य प्रियम् अङ्गम्", status: "ready", driveFileId: "1vclBgDPrnUMltqtt4OmHD8MAHIfTGS0J", duration: "7:52", summary: { driveFileId: "1vclBgDPrnUMltqtt4OmHD8MAHIfTGS0J", durationSec: 472.34, status: "ready" },
        questions: {
          driveFileId: "1OdPnx_2832XoQpzNtlhRuZiAtdiqv5i8",
          durationSec: 183.46,
          status: "ready",
          items: [
            { num: 1, label: "अंग का कार्य", startSec: 56.09 },
            { num: 2, label: "संख्या", startSec: 84.41 },
            { num: 3, label: "अंगों के नाम", startSec: 101.3 },
            { num: 4, label: "प्रिय अंग", startSec: 125.47 },
            { num: 5, label: "वाक्य", startSec: 145.51 },
          ],
        },
       },
      { id: "sanskrit-ch16", chapterNum: 16, title: "वृक्षाः सत्पुरुषाः इव", status: "ready", driveFileId: "1EOJFMg8osyTIqMxsUYiQXFegGZwc02BA", duration: "7:53", summary: { driveFileId: "1EOJFMg8osyTIqMxsUYiQXFegGZwc02BA", durationSec: 472.57, status: "ready" },
        questions: {
          driveFileId: "1Qgnp2ka4PAhj7JfndBjWR35g0GsTECzm",
          durationSec: 172.13,
          status: "ready",
          items: [
            { num: 1, label: "एकपदेन उत्तर", startSec: 54.96 },
            { num: 2, label: "पूर्णवाक्य", startSec: 74.18 },
            { num: 3, label: "वचन", startSec: 90.55 },
            { num: 4, label: "कः किं ददाति", startSec: 118.18 },
            { num: 5, label: "लट् रूप", startSec: 136.32 },
          ],
        },
       },
    ],
  },
  {
    id: "nep-skills-languages",
    subject: "Skill Books",
    book: "Kaushal Bodh, Khel Yatra & Kriti-I",
    priority: "NEP Skills",
    chapters: [
      { id: "nep-kb", chapterNum: 1, title: "Kaushal Bodh", label: "Book Overview", summaryLabel: "Book Overview", overviewOnly: true, status: "ready", driveFileId: "1RLxMy-lhmfAn_5hjg2MhlUvtiD1YDogK", duration: "7:45", summary: { driveFileId: "1RLxMy-lhmfAn_5hjg2MhlUvtiD1YDogK", durationSec: 464.54, status: "ready" } },
      { id: "nep-ky", chapterNum: 2, title: "Khel Yatra", label: "Book Overview", summaryLabel: "Book Overview", overviewOnly: true, status: "ready", driveFileId: "1THhsTyS5gDv_eVAlyqwvXrwnwK695h5h", duration: "8:00", summary: { driveFileId: "1THhsTyS5gDv_eVAlyqwvXrwnwK695h5h", durationSec: 479.87, status: "ready" } },
      { id: "nep-kr", chapterNum: 3, title: "Kriti-I", label: "Book Overview", summaryLabel: "Book Overview", overviewOnly: true, status: "ready", driveFileId: "1Kar9YzPRMtXyv7OYS7yOW9unmLgED3P-", duration: "7:47", summary: { driveFileId: "1Kar9YzPRMtXyv7OYS7yOW9unmLgED3P-", durationSec: 467.37, status: "ready" } },
    ],
  },
];

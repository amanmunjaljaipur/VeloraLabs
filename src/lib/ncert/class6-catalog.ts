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

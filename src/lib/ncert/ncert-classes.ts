import type { NcertSubject } from "@/lib/ncert/class6-catalog";
import {
  getClass6Chapter,
  getClass6Library,
  getClass6PublicLibrary,
  type LibraryChapter,
  type LibrarySubject,
  type PublicSubject,
} from "@/lib/ncert/class6-library";

/**
 * Multi-class NCERT library registry (Classes 6–10).
 *
 * Class 6 uses the existing CLASS6_NCERT_SUBJECTS catalog.
 * Classes 7–10 start empty. A publisher adds subjects and chapters to the
 * matching exported array below, using the same NcertSubject shape as Class 6.
 * Empty classes are shown as "Coming soon" and never list placeholder chapters.
 *
 * Optional v4 fields on a chapter (assets, quiz, learningGoals, keywords,
 * language) are read when present and hidden when absent.
 */

export const NCERT_CLASS_NUMBERS = [6, 7, 8, 9, 10] as const;
export type NcertClassNumber = (typeof NCERT_CLASS_NUMBERS)[number];

export const CLASS7_NCERT_SUBJECTS: NcertSubject[] = [
  {
    id: "maths",
    subject: "Maths",
    book: "Ganita Prakash (Part I)",
    priority: "Core STEM",
    chapters: [
      {
        id: "c7-math-ch01",
        chapterNum: 1,
        title: "Large Numbers Around Us",
        duration: "11:00",
        status: "ready",
        driveFileId: "1kD53q2PJN4hmtvjbcgXDi74zG2fxHm78",
        summary: {
          driveFileId: "1kD53q2PJN4hmtvjbcgXDi74zG2fxHm78",
          durationSec: 660.86,
          status: "ready"
        },
        topics: [
          {
            id: "1.1",
            title: "A Lakh Varieties, Ten Lakhs & Crores",
            driveFileId: "1Xx2qIs6GLKKW2B15B0oUE2qCS5H2B5sH",
            durationSec: 340.21,
            status: "ready"
          },
          {
            id: "1.2",
            title: "Indian vs International Place-Value Systems",
            driveFileId: "136e7OVcGhCDjVVd_57xmKK6dkWWtOQ5c",
            durationSec: 356.58,
            status: "ready"
          },
          {
            id: "1.3",
            title: "Land of Tens & Button-Click Expressions",
            driveFileId: "1cntlI863xtKjHHSKaBalWiaUPNzZ9dNK",
            durationSec: 351.54,
            status: "ready"
          },
          {
            id: "1.4",
            title: "Reading, Comparing & Rounding Large Numbers",
            driveFileId: "1PaWdQw8MVWrw-75rOKRy5sUk_8Meqf-y",
            durationSec: 349.8,
            status: "ready"
          },
          {
            id: "1.5",
            title: "Creative Multiplications & Fun Estimation",
            driveFileId: "1TmUaeNLjRMb5eRfRFEGSwc3-Nb3MpNnH",
            durationSec: 350.28,
            status: "ready"
          }
        ],
        anchorStory: "Aarav's India Rail & Cricket Stadium Crowd Counter",
        questions: {
          driveFileId: "1gHTzFpAZHumGmUdYohiFujikNHIRIBiL",
          durationSec: 456.03,
          status: "ready",
          items: [
            {
              num: 1,
              label: "In-Text Q1–Q2 (Rice Varieties)",
              startSec: 28.75
            },
            {
              num: 2,
              label: "In-Text Q3 (Days in y Years)",
              startSec: 94.44
            },
            {
              num: 3,
              label: "Figure it Out Q1–Q3 (Chintamani Population)",
              startSec: 143.62
            },
            {
              num: 4,
              label: "Figure it Out Q4–Q7 (Somu's Building, Statue of Unity & Kunchikal Waterfall)",
              startSec: 209.59
            },
            {
              num: 5,
              label: "Figure it Out (Button-Click Expressions)",
              startSec: 288.82
            },
            {
              num: 6,
              label: "Indian vs International Conversions & Estimation",
              startSec: 335.95
            }
          ]
        },
        assets: {
          notes: {
            label: "Notes PDF",
            href: "/my-course/ncert-assets/7/c7-math-ch01/notes.pdf",
            format: "PDF",
            language: "English"
          },
          mindmap: {
            label: "Mind map",
            href: "/my-course/ncert-assets/7/c7-math-ch01/mindmap.png",
            format: "PNG",
            language: "English"
          },
          mindmapPdf: {
            label: "Mind map (printable)",
            href: "/my-course/ncert-assets/7/c7-math-ch01/mindmap.pdf",
            format: "PDF",
            language: "English"
          },
          worksheet: {
            label: "Worksheet",
            href: "/my-course/ncert-assets/7/c7-math-ch01/worksheet.pdf",
            format: "PDF",
            language: "English"
          },
          answers: {
            label: "Worksheet answers",
            href: "/my-course/ncert-assets/7/c7-math-ch01/answers.pdf",
            format: "PDF",
            language: "English"
          },
          flashcards: {
            label: "Flashcards",
            href: "/my-course/ncert-assets/7/c7-math-ch01/flashcards.html",
            format: "HTML",
            language: "English"
          },
          teacherPlan: {
            label: "Teacher plan",
            href: "/my-course/ncert-assets/7/c7-math-ch01/teacher-plan.pdf",
            format: "PDF",
            language: "English"
          }
        },
        quiz: {
          questions: [
            {
              id: "c7-math-ch01-quiz-q01",
              prompt: "How many lakhs make 1 crore?",
              options: [
                "10",
                "100",
                "1,000",
                "10,000"
              ],
              answerIndex: 1,
              explanation: "100 lakhs = 1 crore.",
              hint: "1 crore = 1,00,00,000; 1 lakh = 1,00,000.",
              topicId: "1.1"
            },
            {
              id: "c7-math-ch01-quiz-q02",
              prompt: "1 million in the Indian place-value system is:",
              options: [
                "1 lakh",
                "10 lakhs",
                "1 crore",
                "10 thousands"
              ],
              answerIndex: 1,
              explanation: "10,00,000 = 10 lakhs = 1 million.",
              hint: "Count the zeros: 1,000,000 has 6 zeros.",
              topicId: "1.2"
            },
            {
              id: "c7-math-ch01-quiz-q03",
              prompt: "How many crores make 1 billion?",
              options: [
                "10 crores",
                "100 crores",
                "1,000 crores",
                "1 crore"
              ],
              answerIndex: 1,
              explanation: "1 billion = 100 crores.",
              hint: "1 billion has 9 zeros; 1 crore has 7 zeros.",
              topicId: "1.2"
            },
            {
              id: "c7-math-ch01-quiz-q04",
              prompt: "Eating 3 varieties of rice per day for 100 years (365 days/year) lets you taste:",
              options: [
                "73,000 varieties",
                "1,09,500 varieties",
                "36,500 varieties",
                "99,500 varieties"
              ],
              answerIndex: 1,
              explanation: "100 × 365 × 3 = 1,09,500 (> 1 lakh).",
              hint: "36,500 × 3 = ?",
              topicId: "1.1"
            },
            {
              id: "c7-math-ch01-quiz-q05",
              prompt: "Which button-click expression equals 5,072?",
              options: [
                "(50 × 100) + (7 × 10) + (2 × 1)",
                "(5 × 100) + (7 × 10) + (2 × 1)",
                "(5 × 1,000) + (7 × 100) + (2 × 1)",
                "507 × 10 + 20"
              ],
              answerIndex: 0,
              explanation: "5,000 + 70 + 2 = 5,072.",
              hint: "50 × 100 = 5,000!",
              topicId: "1.3"
            },
            {
              id: "c7-math-ch01-quiz-q06",
              prompt: "Round 7,49,800 to the nearest lakh:",
              options: [
                "7,00,000",
                "8,00,000",
                "7,50,000",
                "7,40,000"
              ],
              answerIndex: 0,
              explanation: "Since the ten-thousands digit is 4 (< 5), round down to 7,00,000.",
              hint: "Check the ten-thousands digit (4 < 5)!",
              topicId: "1.4"
            },
            {
              id: "c7-math-ch01-quiz-q07",
              prompt: "Using friendly pairs, 125 × 64 equals:",
              options: [
                "6,400",
                "8,000",
                "800",
                "80,000"
              ],
              answerIndex: 1,
              explanation: "125 × 8 × 8 = 1,000 × 8 = 8,000.",
              hint: "64 = 8 × 8, and 125 × 8 = 1,000!",
              topicId: "1.5"
            },
            {
              id: "c7-math-ch01-quiz-q08",
              prompt: "A building has 4 m per floor. Roughly how many floors would match Kunchikal Waterfall (450 m)?",
              options: [
                "About 45 floors",
                "About 90 floors",
                "About 113 floors",
                "About 180 floors"
              ],
              answerIndex: 2,
              explanation: "450 ÷ 4 = 112.5 → about 113 floors.",
              hint: "Divide 450 by 4!",
              topicId: "1.4"
            }
          ]
        },
        keywords: [
          "large numbers",
          "lakh",
          "crore",
          "million",
          "billion",
          "Indian place value",
          "International place value",
          "estimation",
          "rounding"
        ],
        language: "en"
      },
      {
        id: "c7-math-ch02",
        chapterNum: 2,
        title: "Arithmetic Expressions",
        duration: "8:42",
        status: "ready",
        driveFileId: "1hcir1kN5Lw3i03esBfz1-z77AsYx_fE4",
        summary: {
          driveFileId: "1hcir1kN5Lw3i03esBfz1-z77AsYx_fE4",
          durationSec: 522.51,
          status: "ready"
        },
        topics: [
          {
            id: "2.1",
            title: "Simple Expressions & Comparing Values",
            driveFileId: "1EODVvVxvrX_6uHNam8zQer1vWbQAFCUu",
            durationSec: 403.8,
            status: "ready"
          },
          {
            id: "2.2",
            title: "Brackets, Order of Operations & Terms",
            driveFileId: "1t2lvRpk5GGyoUaKGSm-lLBLBFEx2G1nI",
            durationSec: 381.99,
            status: "ready"
          },
          {
            id: "2.3",
            title: "Swapping, Grouping & Smart Mental Calculation",
            driveFileId: "1R1wjvAc9RQ_o3Mmrovo6puZpGw1R7zJ0",
            durationSec: 403.89,
            status: "ready"
          }
        ],
        anchorStory: "Mallika's School Canteen & Sports-Day Kit Bill",
        questions: {
          driveFileId: "1gJbAwiUmC0ikh5ctj6Ez3weOoA9R6RPp",
          durationSec: 359.69,
          status: "ready",
          items: [
            {
              num: 1,
              label: "Example 1 (Mallika's Weekly Lunch)",
              startSec: 26.66
            },
            {
              num: 2,
              label: "Figure it Out Q1 (Balance the Blanks)",
              startSec: 73.9
            },
            {
              num: 3,
              label: "Figure it Out Q2 (Ascending Order)",
              startSec: 142.49
            },
            {
              num: 4,
              label: "Brackets & Order of Operations",
              startSec: 201.55
            },
            {
              num: 5,
              label: "Distributive & Smart Grouping",
              startSec: 249.48
            }
          ]
        },
        assets: {
          notes: {
            label: "Notes PDF",
            href: "/my-course/ncert-assets/7/c7-math-ch02/notes.pdf",
            format: "PDF",
            language: "English"
          },
          mindmap: {
            label: "Mind map",
            href: "/my-course/ncert-assets/7/c7-math-ch02/mindmap.png",
            format: "PNG",
            language: "English"
          },
          mindmapPdf: {
            label: "Mind map (printable)",
            href: "/my-course/ncert-assets/7/c7-math-ch02/mindmap.pdf",
            format: "PDF",
            language: "English"
          },
          worksheet: {
            label: "Worksheet",
            href: "/my-course/ncert-assets/7/c7-math-ch02/worksheet.pdf",
            format: "PDF",
            language: "English"
          },
          answers: {
            label: "Worksheet answers",
            href: "/my-course/ncert-assets/7/c7-math-ch02/answers.pdf",
            format: "PDF",
            language: "English"
          },
          flashcards: {
            label: "Flashcards",
            href: "/my-course/ncert-assets/7/c7-math-ch02/flashcards.html",
            format: "HTML",
            language: "English"
          },
          teacherPlan: {
            label: "Teacher plan",
            href: "/my-course/ncert-assets/7/c7-math-ch02/teacher-plan.pdf",
            format: "PDF",
            language: "English"
          }
        },
        quiz: {
          questions: [
            {
              id: "c7-math-ch02-quiz-q01",
              prompt: "What fills the blank in 8 × ___ = 64 ÷ 2?",
              options: [
                "2",
                "4",
                "8",
                "16"
              ],
              answerIndex: 1,
              explanation: "8 × 4 = 32.",
              hint: "64 ÷ 2 = 32.",
              topicId: "2.1"
            },
            {
              id: "c7-math-ch02-quiz-q02",
              prompt: "Evaluate 5 + 3 × 4:",
              options: [
                "32",
                "17",
                "23",
                "12"
              ],
              answerIndex: 1,
              explanation: "3 × 4 = 12, then 5 + 12 = 17.",
              hint: "Multiply before adding!",
              topicId: "2.2"
            },
            {
              id: "c7-math-ch02-quiz-q03",
              prompt: "Which equals 80 − (25 + 15)?",
              options: [
                "80 − 25 + 15",
                "80 − 25 − 15",
                "80 + 25 − 15",
                "40 + 15"
              ],
              answerIndex: 1,
              explanation: "80 − 40 = 40 = 80 − 25 − 15.",
              hint: "Subtract both parts inside the bracket!",
              topicId: "2.2"
            },
            {
              id: "c7-math-ch02-quiz-q04",
              prompt: "Using the distributive law, 23 × 7 + 23 × 3 equals:",
              options: [
                "230",
                "460",
                "161",
                "233"
              ],
              answerIndex: 0,
              explanation: "23 × 10 = 230.",
              hint: "23 × (7 + 3)!",
              topicId: "2.3"
            },
            {
              id: "c7-math-ch02-quiz-q05",
              prompt: "Evaluate 60 − 15 + 5:",
              options: [
                "40",
                "50",
                "70",
                "45"
              ],
              answerIndex: 1,
              explanation: "60 − 15 = 45; 45 + 5 = 50.",
              hint: "Terms are +60, −15, +5.",
              topicId: "2.2"
            },
            {
              id: "c7-math-ch02-quiz-q06",
              prompt: "Compute 99 × 12 using brackets:",
              options: [
                "1,188",
                "1,212",
                "1,199",
                "1,088"
              ],
              answerIndex: 0,
              explanation: "1,200 − 12 = 1,188.",
              hint: "(100 − 1) × 12 = 1,200 − 12!",
              topicId: "2.3"
            },
            {
              id: "c7-math-ch02-quiz-q07",
              prompt: "Which expression is SMALLER: 90 − 24 or 90 − 19?",
              options: [
                "90 − 24",
                "90 − 19",
                "Equal",
                "Cannot compare"
              ],
              answerIndex: 0,
              explanation: "90 − 24 = 66 < 71.",
              hint: "Subtracting MORE leaves LESS!",
              topicId: "2.1"
            },
            {
              id: "c7-math-ch02-quiz-q08",
              prompt: "What is 2 × (8 + 3 × 2)?",
              options: [
                "44",
                "28",
                "22",
                "20"
              ],
              answerIndex: 1,
              explanation: "2 × (8 + 6) = 2 × 14 = 28.",
              hint: "3 × 2 = 6 first, then + 8 = 14, then × 2!",
              topicId: "2.2"
            }
          ]
        },
        keywords: [
          "arithmetic expressions",
          "brackets",
          "order of operations",
          "terms",
          "distributive property",
          "comparing expressions"
        ],
        language: "en"
      },
      {
        id: "c7-math-ch03",
        chapterNum: 3,
        title: "A Peek Beyond the Point",
        duration: "9:37",
        status: "ready",
        driveFileId: "1s_PtKXy7gAmNPhny8j4qi-TAbYEcuGuo",
        summary: {
          driveFileId: "1s_PtKXy7gAmNPhny8j4qi-TAbYEcuGuo",
          durationSec: 577.27,
          status: "ready"
        },
        topics: [
          {
            id: "3.1",
            title: "Tenths, Hundredths & Decimal Place Value",
            driveFileId: "1R-vm0swv9Rwmab2u7QQ13FZEVBkMvnmI",
            durationSec: 396.75,
            status: "ready"
          },
          {
            id: "3.2",
            title: "Comparing, Ordering & Unit Conversions",
            driveFileId: "1pQ7BB4r05x9utgMKJa909ymuNeJCc4aW",
            durationSec: 418.46,
            status: "ready"
          },
          {
            id: "3.3",
            title: "Adding & Subtracting Decimals",
            driveFileId: "1LRUQ2oHDlt8_VTdUbSL8P_S1e0Yu9LPu",
            durationSec: 403.53,
            status: "ready"
          }
        ],
        anchorStory: "Meera's Tailoring Tape & Cricket Run-Rate Scoreboard",
        questions: {
          driveFileId: "1DIjQhRHtYABOaw2z7lwkA_asngkEEjjK",
          durationSec: 372.8,
          status: "ready",
          items: [
            {
              num: 1,
              label: "Q1 (Tenths & Hundredths Expanded Form)",
              startSec: 27.29
            },
            {
              num: 2,
              label: "Q2 (Compare & Order Decimals)",
              startSec: 84.48
            },
            {
              num: 3,
              label: "Q3 (Unit Conversions)",
              startSec: 142.15
            },
            {
              num: 4,
              label: "Q4 (Decimal Addition & Subtraction)",
              startSec: 203.45
            },
            {
              num: 5,
              label: "Q5 (Meera's Cloth Problem)",
              startSec: 255.19
            }
          ]
        },
        assets: {
          notes: {
            label: "Notes PDF",
            href: "/my-course/ncert-assets/7/c7-math-ch03/notes.pdf",
            format: "PDF",
            language: "English"
          },
          mindmap: {
            label: "Mind map",
            href: "/my-course/ncert-assets/7/c7-math-ch03/mindmap.png",
            format: "PNG",
            language: "English"
          },
          mindmapPdf: {
            label: "Mind map (printable)",
            href: "/my-course/ncert-assets/7/c7-math-ch03/mindmap.pdf",
            format: "PDF",
            language: "English"
          },
          worksheet: {
            label: "Worksheet",
            href: "/my-course/ncert-assets/7/c7-math-ch03/worksheet.pdf",
            format: "PDF",
            language: "English"
          },
          answers: {
            label: "Worksheet answers",
            href: "/my-course/ncert-assets/7/c7-math-ch03/answers.pdf",
            format: "PDF",
            language: "English"
          },
          flashcards: {
            label: "Flashcards",
            href: "/my-course/ncert-assets/7/c7-math-ch03/flashcards.html",
            format: "HTML",
            language: "English"
          },
          teacherPlan: {
            label: "Teacher plan",
            href: "/my-course/ncert-assets/7/c7-math-ch03/teacher-plan.pdf",
            format: "PDF",
            language: "English"
          }
        },
        quiz: {
          questions: [
            {
              id: "c7-math-ch03-quiz-q01",
              prompt: "Which decimal represents 7/100?",
              options: [
                "0.7",
                "0.07",
                "0.007",
                "7.0"
              ],
              answerIndex: 1,
              explanation: "7/100 = 0.07.",
              hint: "Hundredths is the second place after the point!",
              topicId: "3.1"
            },
            {
              id: "c7-math-ch03-quiz-q02",
              prompt: "Which is larger: 0.8 or 0.79?",
              options: [
                "0.8",
                "0.79",
                "Equal",
                "Neither"
              ],
              answerIndex: 0,
              explanation: "0.80 > 0.79.",
              hint: "0.8 = 0.80!",
              topicId: "3.2"
            },
            {
              id: "c7-math-ch03-quiz-q03",
              prompt: "Express 9 cm in metres:",
              options: [
                "0.9 m",
                "0.09 m",
                "0.009 m",
                "9.0 m"
              ],
              answerIndex: 1,
              explanation: "9 ÷ 100 = 0.09 m.",
              hint: "100 cm = 1 m!",
              topicId: "3.2"
            },
            {
              id: "c7-math-ch03-quiz-q04",
              prompt: "Compute 8.4 + 2.65:",
              options: [
                "11.05",
                "10.69",
                "11.15",
                "10.05"
              ],
              answerIndex: 0,
              explanation: "8.40 + 2.65 = 11.05.",
              hint: "8.40 + 2.65!",
              topicId: "3.3"
            },
            {
              id: "c7-math-ch03-quiz-q05",
              prompt: "Compute 20 − 4.25:",
              options: [
                "16.25",
                "15.75",
                "15.25",
                "16.75"
              ],
              answerIndex: 1,
              explanation: "15.75 + 4.25 = 20.00.",
              hint: "20.00 − 4.25!",
              topicId: "3.3"
            },
            {
              id: "c7-math-ch03-quiz-q06",
              prompt: "Convert 5 kg 40 g to kg:",
              options: [
                "5.4 kg",
                "5.04 kg",
                "5.004 kg",
                "54 kg"
              ],
              answerIndex: 1,
              explanation: "5 + 0.040 = 5.04 kg.",
              hint: "40 g = 40/1000 kg = 0.040 kg!",
              topicId: "3.2"
            }
          ]
        },
        keywords: [
          "decimals",
          "tenths",
          "hundredths",
          "place value",
          "decimal number line",
          "unit conversion",
          "adding decimals",
          "subtracting decimals"
        ],
        language: "en"
      },
      {
        id: "c7-math-ch04",
        chapterNum: 4,
        title: "Expressions using Letter-Numbers",
        duration: "8:25",
        status: "ready",
        driveFileId: "11vyLnZ-lAekDue6hdEKVj6xH-JpIvz-_",
        summary: {
          driveFileId: "11vyLnZ-lAekDue6hdEKVj6xH-JpIvz-_",
          durationSec: 505.58,
          status: "ready"
        },
        topics: [
          {
            id: "4.1",
            title: "Letter-Numbers & Writing Expressions from Patterns",
            driveFileId: "1KpnejmHMI-5hiVlmEhQq3HDtyaOD1Vyo",
            durationSec: 378.4,
            status: "ready"
          },
          {
            id: "4.2",
            title: "Simplifying Like Terms & Evaluating Expressions",
            driveFileId: "1M2fVcdYW-u5ewVuMOMy0b2rKhLe7AlEu",
            durationSec: 376.8,
            status: "ready"
          }
        ],
        anchorStory: "Kabir's Matchstick Bridge & Diwali Garland Patterns",
        questions: {
          driveFileId: "1DLxmuNhA6pzeLDEsNp9sVtICZITGmWHS",
          durationSec: 297.72,
          status: "ready",
          items: [
            {
              num: 1,
              label: "Q1 (Matchstick Square Pattern)",
              startSec: 27.48
            },
            {
              num: 2,
              label: "Q2 (Translating Word Statements)",
              startSec: 87.41
            },
            {
              num: 3,
              label: "Q3 (Simplifying Algebraic Expressions)",
              startSec: 133.44
            },
            {
              num: 4,
              label: "Q4 (Evaluating Expressions)",
              startSec: 178.51
            }
          ]
        },
        assets: {
          notes: {
            label: "Notes PDF",
            href: "/my-course/ncert-assets/7/c7-math-ch04/notes.pdf",
            format: "PDF",
            language: "English"
          },
          mindmap: {
            label: "Mind map",
            href: "/my-course/ncert-assets/7/c7-math-ch04/mindmap.png",
            format: "PNG",
            language: "English"
          },
          mindmapPdf: {
            label: "Mind map (printable)",
            href: "/my-course/ncert-assets/7/c7-math-ch04/mindmap.pdf",
            format: "PDF",
            language: "English"
          },
          worksheet: {
            label: "Worksheet",
            href: "/my-course/ncert-assets/7/c7-math-ch04/worksheet.pdf",
            format: "PDF",
            language: "English"
          },
          answers: {
            label: "Worksheet answers",
            href: "/my-course/ncert-assets/7/c7-math-ch04/answers.pdf",
            format: "PDF",
            language: "English"
          },
          flashcards: {
            label: "Flashcards",
            href: "/my-course/ncert-assets/7/c7-math-ch04/flashcards.html",
            format: "HTML",
            language: "English"
          },
          teacherPlan: {
            label: "Teacher plan",
            href: "/my-course/ncert-assets/7/c7-math-ch04/teacher-plan.pdf",
            format: "PDF",
            language: "English"
          }
        },
        quiz: {
          questions: [
            {
              id: "c7-math-ch04-quiz-q01",
              prompt: "In 7x + 4, the letter x is called a:",
              options: [
                "Constant",
                "Variable (letter-number)",
                "Product",
                "Bracket"
              ],
              answerIndex: 1,
              explanation: "x is a letter-number (variable); 4 is a constant.",
              hint: "Its value can vary!",
              topicId: "4.1"
            },
            {
              id: "c7-math-ch04-quiz-q02",
              prompt: "Simplify 6k + 2k − 3k:",
              options: [
                "5k",
                "11k",
                "5",
                "4k"
              ],
              answerIndex: 0,
              explanation: "(6 + 2 − 3)k = 5k.",
              hint: "6 + 2 − 3 = 5!",
              topicId: "4.2"
            },
            {
              id: "c7-math-ch04-quiz-q03",
              prompt: "Which expression is equivalent to 5(x + 2)?",
              options: [
                "5x + 2",
                "5x + 10",
                "7x",
                "x + 10"
              ],
              answerIndex: 1,
              explanation: "5 × x + 5 × 2 = 5x + 10.",
              hint: "Multiply BOTH terms by 5!",
              topicId: "4.2"
            },
            {
              id: "c7-math-ch04-quiz-q04",
              prompt: "Value of 3m + 7 when m = 5:",
              options: [
                "42",
                "22",
                "15",
                "35"
              ],
              answerIndex: 1,
              explanation: "15 + 7 = 22.",
              hint: "3 × 5 + 7!",
              topicId: "4.2"
            },
            {
              id: "c7-math-ch04-quiz-q05",
              prompt: "A taxi charges ₹30 fixed + ₹12 per km. Fare for d km is:",
              options: [
                "30d + 12",
                "12d + 30",
                "42d",
                "30 + 12 + d"
              ],
              answerIndex: 1,
              explanation: "₹12 × d + ₹30 = 12d + 30.",
              hint: "Only ₹12 multiplies every km d!",
              topicId: "4.1"
            }
          ]
        },
        keywords: [
          "letter-numbers",
          "algebraic expressions",
          "variables",
          "like terms",
          "simplifying expressions",
          "substitution",
          "matchstick patterns"
        ],
        language: "en"
      },
      {
        id: "c7-math-ch05",
        chapterNum: 5,
        title: "Parallel and Intersecting Lines",
        duration: "10:07",
        status: "ready",
        driveFileId: "10b_l2j7ilgQ6gJ3dj2PPzyhQvM1Uptf0",
        summary: {
          driveFileId: "10b_l2j7ilgQ6gJ3dj2PPzyhQvM1Uptf0",
          durationSec: 607.07,
          status: "ready"
        },
        topics: [
          {
            id: "5.1",
            title: "Intersecting, Perpendicular & Parallel Lines; Linear Pairs & Vertically Opposite Angles",
            driveFileId: "1PR1ulDtOnPemRls_NEy3jW0VbtyewDdl",
            durationSec: 416.99,
            status: "ready"
          },
          {
            id: "5.2",
            title: "Transversals: Corresponding, Alternate & Co-Interior Angles",
            driveFileId: "13Zd-bYmVW15z1rPJRzOwwYkkqQ2FUKLN",
            durationSec: 411.19,
            status: "ready"
          },
          {
            id: "5.3",
            title: "Proving Lines Parallel & Drawing Parallel Lines with Set-Square",
            driveFileId: "1wkSTgZYUmowEpneNl3EDW7cDLCGmE5_5",
            durationSec: 420.6,
            status: "ready"
          }
        ],
        anchorStory: "Ananya's Railway Track & City Flyover Map",
        questions: {
          driveFileId: "1pC_14MfX2kll7Biaeg81Tv0k9wQaFcna",
          durationSec: 363.22,
          status: "ready",
          items: [
            {
              num: 1,
              label: "Q1 (Intersecting Lines & Linear Pair)",
              startSec: 27.5
            },
            {
              num: 2,
              label: "Q2 (Railway Track & Flyover — All 8 Angles)",
              startSec: 87.89
            },
            {
              num: 3,
              label: "Q3 (Algebra on Parallel Lines)",
              startSec: 154.42
            },
            {
              num: 4,
              label: "Q4 (Proving Lines Parallel)",
              startSec: 213.77
            }
          ]
        },
        assets: {
          notes: {
            label: "Notes PDF",
            href: "/my-course/ncert-assets/7/c7-math-ch05/notes.pdf",
            format: "PDF",
            language: "English"
          },
          mindmap: {
            label: "Mind map",
            href: "/my-course/ncert-assets/7/c7-math-ch05/mindmap.png",
            format: "PNG",
            language: "English"
          },
          mindmapPdf: {
            label: "Mind map (printable)",
            href: "/my-course/ncert-assets/7/c7-math-ch05/mindmap.pdf",
            format: "PDF",
            language: "English"
          },
          worksheet: {
            label: "Worksheet",
            href: "/my-course/ncert-assets/7/c7-math-ch05/worksheet.pdf",
            format: "PDF",
            language: "English"
          },
          answers: {
            label: "Worksheet answers",
            href: "/my-course/ncert-assets/7/c7-math-ch05/answers.pdf",
            format: "PDF",
            language: "English"
          },
          flashcards: {
            label: "Flashcards",
            href: "/my-course/ncert-assets/7/c7-math-ch05/flashcards.html",
            format: "HTML",
            language: "English"
          },
          teacherPlan: {
            label: "Teacher plan",
            href: "/my-course/ncert-assets/7/c7-math-ch05/teacher-plan.pdf",
            format: "PDF",
            language: "English"
          }
        },
        quiz: {
          questions: [
            {
              id: "c7-math-ch05-quiz-q01",
              prompt: "Two angles forming a linear pair always add up to:",
              options: [
                "90°",
                "180°",
                "360°",
                "270°"
              ],
              answerIndex: 1,
              explanation: "Angles on a straight line sum to 180°.",
              hint: "Linear pair sits on a straight line.",
              topicId: "5.1"
            },
            {
              id: "c7-math-ch05-quiz-q02",
              prompt: "Vertically opposite angles formed by two intersecting lines are always:",
              options: [
                "Supplementary",
                "Complementary",
                "Equal",
                "Right angles"
              ],
              answerIndex: 2,
              explanation: "Vertically opposite angles are always equal.",
              hint: "Think of open scissors!",
              topicId: "5.1"
            },
            {
              id: "c7-math-ch05-quiz-q03",
              prompt: "If l ∥ m and one interior angle is 82°, the co-interior angle on the same side of the transversal is:",
              options: [
                "82°",
                "98°",
                "8°",
                "164°"
              ],
              answerIndex: 1,
              explanation: "180° − 82° = 98°.",
              hint: "Co-interior (C-shape) angles sum to 180°.",
              topicId: "5.2"
            },
            {
              id: "c7-math-ch05-quiz-q04",
              prompt: "Which letter shape helps remember Alternate Interior Angles?",
              options: [
                "F-shape",
                "Z-shape",
                "C-shape",
                "L-shape"
              ],
              answerIndex: 1,
              explanation: "Alternate interior angles trace a Z-shape.",
              hint: "Look at opposite sides of the transversal inside the parallel lines.",
              topicId: "5.2"
            },
            {
              id: "c7-math-ch05-quiz-q05",
              prompt: "A transversal cuts lines a and b making corresponding angles 74° and 76°. Then a and b are:",
              options: [
                "Parallel",
                "Perpendicular",
                "Intersecting (not parallel)",
                "Coincident"
              ],
              answerIndex: 2,
              explanation: "74° ≠ 76°, so the lines are not parallel and will intersect.",
              hint: "Parallel lines require EQUAL corresponding angles.",
              topicId: "5.3"
            },
            {
              id: "c7-math-ch05-quiz-q06",
              prompt: "If l ∥ m and co-interior angles are (2x + 15)° and (3x − 10)°, find x:",
              options: [
                "35",
                "37",
                "25",
                "40"
              ],
              answerIndex: 0,
              explanation: "5x = 175 → x = 35.",
              hint: "Sum equals 180: 5x + 5 = 180.",
              topicId: "5.2"
            }
          ]
        },
        keywords: [
          "parallel lines",
          "intersecting lines",
          "perpendicular lines",
          "vertically opposite angles",
          "linear pair",
          "transversal",
          "corresponding angles",
          "alternate interior angles"
        ],
        language: "en"
      },
      {
        id: "c7-math-ch06",
        chapterNum: 6,
        title: "Number Play",
        duration: "9:26",
        status: "ready",
        driveFileId: "1xikOp3_fYASqEX6DfJVvBHijvZNuiCSN",
        summary: {
          driveFileId: "1xikOp3_fYASqEX6DfJVvBHijvZNuiCSN",
          durationSec: 566.89,
          status: "ready"
        },
        topics: [
          {
            id: "6.1",
            title: "Parity: Odd & Even Sums, Products & Algebraic Proofs",
            driveFileId: "1f37N4dZK7NvS87JnoTykRUCtN8BBl_iF",
            durationSec: 372.0,
            status: "ready"
          },
          {
            id: "6.2",
            title: "Divisibility Shortcuts, Place Value & Cryptarithm Puzzles",
            driveFileId: "1JzBtt3bDsdYf30ok55CfYwsC_UbpIeCh",
            durationSec: 432.68,
            status: "ready"
          },
          {
            id: "6.3",
            title: "Magic Squares, Virahanka–Fibonacci Numbers & Number Grids",
            driveFileId: "1f5ZCpaVMfkbZHy-dhrFjx-IlEjfav-Tk",
            durationSec: 454.48,
            status: "ready"
          }
        ],
        anchorStory: "Rohan's Puzzle Club & Locker Code Mystery",
        questions: {
          driveFileId: "1SNnmBumZnrDxYi9NJK1Gfydeqqbtn0dQ",
          durationSec: 305.54,
          status: "ready",
          items: [
            {
              num: 1,
              label: "Q1 (Parity Proof)",
              startSec: 25.42
            },
            {
              num: 2,
              label: "Q2 (Solve Cryptarithm)",
              startSec: 77.5
            },
            {
              num: 3,
              label: "Q3 (Complete a 3×3 Magic Square)",
              startSec: 126.12
            },
            {
              num: 4,
              label: "Q4 (Virahanka Rhythm Count)",
              startSec: 191.47
            }
          ]
        },
        assets: {
          notes: {
            label: "Notes PDF",
            href: "/my-course/ncert-assets/7/c7-math-ch06/notes.pdf",
            format: "PDF",
            language: "English"
          },
          mindmap: {
            label: "Mind map",
            href: "/my-course/ncert-assets/7/c7-math-ch06/mindmap.png",
            format: "PNG",
            language: "English"
          },
          mindmapPdf: {
            label: "Mind map (printable)",
            href: "/my-course/ncert-assets/7/c7-math-ch06/mindmap.pdf",
            format: "PDF",
            language: "English"
          },
          worksheet: {
            label: "Worksheet",
            href: "/my-course/ncert-assets/7/c7-math-ch06/worksheet.pdf",
            format: "PDF",
            language: "English"
          },
          answers: {
            label: "Worksheet answers",
            href: "/my-course/ncert-assets/7/c7-math-ch06/answers.pdf",
            format: "PDF",
            language: "English"
          },
          flashcards: {
            label: "Flashcards",
            href: "/my-course/ncert-assets/7/c7-math-ch06/flashcards.html",
            format: "HTML",
            language: "English"
          },
          teacherPlan: {
            label: "Teacher plan",
            href: "/my-course/ncert-assets/7/c7-math-ch06/teacher-plan.pdf",
            format: "PDF",
            language: "English"
          }
        },
        quiz: {
          questions: [
            {
              id: "c7-math-ch06-quiz-q01",
              prompt: "Odd + Odd + Odd is always:",
              options: [
                "Even",
                "Odd",
                "Zero",
                "Prime"
              ],
              answerIndex: 1,
              explanation: "Odd + Odd = Even; Even + Odd = Odd.",
              hint: "Count the odd terms: 3 (an odd count).",
              topicId: "6.1"
            },
            {
              id: "c7-math-ch06-quiz-q02",
              prompt: "For any integer n, 2n + 1 always represents an:",
              options: [
                "Even number",
                "Odd number",
                "Prime number",
                "Multiple of 3"
              ],
              answerIndex: 1,
              explanation: "Even + 1 is always odd.",
              hint: "2n is even; add 1!",
              topicId: "6.1"
            },
            {
              id: "c7-math-ch06-quiz-q03",
              prompt: "The sum of any 2-digit number and its digit-reversal is always divisible by:",
              options: [
                "9",
                "11",
                "7",
                "5"
              ],
              answerIndex: 1,
              explanation: "Always a multiple of 11.",
              hint: "(10a+b) + (10b+a) = 11(a+b).",
              topicId: "6.2"
            },
            {
              id: "c7-math-ch06-quiz-q04",
              prompt: "In a 3×3 magic square with centre 8, the magic sum is:",
              options: [
                "16",
                "24",
                "32",
                "15"
              ],
              answerIndex: 1,
              explanation: "3 × 8 = 24.",
              hint: "Magic Sum = 3 × Centre.",
              topicId: "6.3"
            },
            {
              id: "c7-math-ch06-quiz-q05",
              prompt: "Which number follows 5, 8, 13, 21 in the Virahanka sequence?",
              options: [
                "29",
                "34",
                "35",
                "42"
              ],
              answerIndex: 1,
              explanation: "13 + 21 = 34.",
              hint: "13 + 21 = ?",
              topicId: "6.3"
            },
            {
              id: "c7-math-ch06-quiz-q06",
              prompt: "If 5x28 is divisible by 3, which of these CANNOT be x?",
              options: [
                "0",
                "3",
                "6",
                "4"
              ],
              answerIndex: 3,
              explanation: "x must be 0, 3, 6, or 9; x = 4 gives sum 19 (not divisible by 3).",
              hint: "5 + 2 + 8 = 15 (already a multiple of 3!).",
              topicId: "6.2"
            }
          ]
        },
        keywords: [
          "parity",
          "even and odd",
          "divisibility rules",
          "cryptarithms",
          "magic squares",
          "number puzzles",
          "2n and 2n+1",
          "generalisation"
        ],
        language: "en"
      }
    ]
  },
  {
    id: "science",
    subject: "Science",
    book: "Curiosity",
    priority: "Core STEM",
    chapters: [
      {
        id: "c7-sci-ch01",
        chapterNum: 1,
        title: "The Ever-Evolving World of Science",
        duration: "8:42",
        status: "ready",
        driveFileId: "1nzwT4aNgwt3Q1LUCaF87Q2WY7XF8rdFe",
        summary: {
          driveFileId: "1nzwT4aNgwt3Q1LUCaF87Q2WY7XF8rdFe",
          durationSec: 522.41,
          status: "ready"
        },
        topics: [
          {
            id: "1.1",
            title: "Science as Curiosity, Observation & Questioning",
            driveFileId: "1j9jHr6B3jyDZ_E0uyjM_uSdmmD2mQU3L",
            durationSec: 356.81,
            status: "ready"
          },
          {
            id: "1.2",
            title: "Interconnected Sciences & Responsibility Toward Nature",
            driveFileId: "1MWsTug8PXvpfpUWEDJER4_stOWA3aOWu",
            durationSec: 373.29,
            status: "ready"
          }
        ],
        anchorStory: "Aarav's Kitchen-to-Sky Question Notebook",
        questions: {
          driveFileId: "1n8YTXl2SHXIafPg8TrJmTpE2IUtdSyBu",
          durationSec: 346.64,
          status: "ready",
          items: [
            {
              num: 1,
              label: "Activity 1.1 Q1 ('Just add some milk.')",
              startSec: 28.94
            },
            {
              num: 2,
              label: "Activity 1.1 Q2 ('Because the cat's teeth were crooked.')",
              startSec: 82.8
            },
            {
              num: 3,
              label: "Activity 1.1 Q3 ('Don't panic, I have my towel.')",
              startSec: 129.67
            },
            {
              num: 4,
              label: "Activity 1.1 Q4 ('42')",
              startSec: 185.23
            },
            {
              num: 5,
              label: "Reflection Q5 (Ever-Evolving Science & Responsibility)",
              startSec: 237.82
            }
          ]
        },
        assets: {
          notes: {
            label: "Notes PDF",
            href: "/my-course/ncert-assets/7/c7-sci-ch01/notes.pdf",
            format: "PDF",
            language: "English"
          },
          mindmap: {
            label: "Mind map",
            href: "/my-course/ncert-assets/7/c7-sci-ch01/mindmap.png",
            format: "PNG",
            language: "English"
          },
          mindmapPdf: {
            label: "Mind map (printable)",
            href: "/my-course/ncert-assets/7/c7-sci-ch01/mindmap.pdf",
            format: "PDF",
            language: "English"
          },
          worksheet: {
            label: "Worksheet",
            href: "/my-course/ncert-assets/7/c7-sci-ch01/worksheet.pdf",
            format: "PDF",
            language: "English"
          },
          answers: {
            label: "Worksheet answers",
            href: "/my-course/ncert-assets/7/c7-sci-ch01/answers.pdf",
            format: "PDF",
            language: "English"
          },
          flashcards: {
            label: "Flashcards",
            href: "/my-course/ncert-assets/7/c7-sci-ch01/flashcards.html",
            format: "HTML",
            language: "English"
          },
          teacherPlan: {
            label: "Teacher plan",
            href: "/my-course/ncert-assets/7/c7-sci-ch01/teacher-plan.pdf",
            format: "PDF",
            language: "English"
          }
        },
        quiz: {
          questions: [
            {
              id: "c7-sci-ch01-quiz-q01",
              prompt: "Which statement best describes science?",
              options: [
                "A fixed list of facts to memorise for exams",
                "A way of thinking that asks questions, observes, and tests ideas",
                "A subject that only happens inside university laboratories",
                "A set of rules that never changes"
              ],
              answerIndex: 1,
              explanation: "Science is an active, evolving process of questioning, observing, and investigating.",
              hint: "Think about what Aarav does with his Question Notebook at home.",
              topicId: "1.1"
            },
            {
              id: "c7-sci-ch01-quiz-q02",
              prompt: "An answer begins with 'Because...'. Which question word should start the matching question?",
              options: [
                "Where",
                "When",
                "Why",
                "Which"
              ],
              answerIndex: 2,
              explanation: "Reasons and causes answer 'Why' questions.",
              hint: "'Because' always gives a reason or cause.",
              topicId: "1.1"
            },
            {
              id: "c7-sci-ch01-quiz-q03",
              prompt: "Which of the following questions can be answered through a scientific investigation?",
              options: [
                "Does warm water dissolve sugar faster than cold water?",
                "Which song is the best ever made?",
                "Is blue nicer than green?",
                "Which movie deserves an award?"
              ],
              answerIndex: 0,
              explanation: "Dissolving time in warm vs cold water can be measured fairly in a simple experiment.",
              hint: "Look for a question you can test and time!",
              topicId: "1.1"
            },
            {
              id: "c7-sci-ch01-quiz-q04",
              prompt: "Why does a dry folded cotton towel help you lift a hot cooking pan safely?",
              options: [
                "Cotton is a good conductor of heat",
                "Dry cotton is a poor conductor (insulator) of heat",
                "Cotton makes the pan lighter",
                "Cotton freezes the metal"
              ],
              answerIndex: 1,
              explanation: "Dry cotton slows heat transfer from the hot handle to your hand.",
              hint: "Does heat pass quickly or slowly through dry cloth?",
              topicId: "1.1"
            },
            {
              id: "c7-sci-ch01-quiz-q05",
              prompt: "In nature, Physics, Chemistry, Biology, and Earth Science are:",
              options: [
                "Completely unrelated",
                "Interconnected — one phenomenon often involves several branches",
                "Only useful in Class 12",
                "Used only by astronauts"
              ],
              answerIndex: 1,
              explanation: "Real-world phenomena combine physical, chemical, biological, and Earth processes.",
              hint: "Think about sunlight, sea breeze, and plant growth.",
              topicId: "1.2"
            },
            {
              id: "c7-sci-ch01-quiz-q06",
              prompt: "Which term means using natural resources wisely so nature can continue supporting life in the future?",
              options: [
                "Conductivity",
                "Sustainability",
                "Reflection",
                "Neutralisation"
              ],
              answerIndex: 1,
              explanation: "Sustainability means meeting present needs without harming ecosystems for future generations.",
              hint: "It comes from 'sustain' — keeping nature healthy over time.",
              topicId: "1.2"
            },
            {
              id: "c7-sci-ch01-quiz-q07",
              prompt: "What supplies the evidence that helps a scientist test an idea?",
              options: [
                "Careful observation and measurement",
                "Guessing without checking",
                "Ignoring results that surprise you",
                "Copying a friend's notebook"
              ],
              answerIndex: 0,
              explanation: "Careful observation using our senses or instruments provides reliable evidence.",
              hint: "How do scientists check if their prediction is right?",
              topicId: "1.1"
            },
            {
              id: "c7-sci-ch01-quiz-q08",
              prompt: "An iron balcony gate rusts faster during monsoon than in dry summer. Which branches of science explain this?",
              options: [
                "Chemistry (iron + oxygen + water reaction) and Earth Science (monsoon humidity)",
                "Only Astronomy",
                "Only Music",
                "Neither science nor weather"
              ],
              answerIndex: 0,
              explanation: "Monsoon air has high moisture (Earth Science/weather), which speeds up the chemical reaction of rusting (Chemistry).",
              hint: "Rusting is a chemical change sped up by moist air!",
              topicId: "1.2"
            }
          ]
        },
        keywords: [
          "scientific method",
          "curiosity",
          "observation",
          "investigation",
          "interconnected science",
          "sustainability"
        ],
        language: "en"
      },
      {
        id: "c7-sci-ch02",
        chapterNum: 2,
        title: "Exploring Substances: Acidic, Basic, and Neutral",
        duration: "9:22",
        status: "ready",
        driveFileId: "1RweCBsRN2VOBkaZuH9DQjH_rqw51p_1w",
        summary: {
          driveFileId: "1RweCBsRN2VOBkaZuH9DQjH_rqw51p_1w",
          durationSec: 562.48,
          status: "ready"
        },
        topics: [
          {
            id: "2.1",
            title: "Natural Indicators: Litmus, Turmeric & China Rose",
            driveFileId: "1NcMjDhbu-Y0ZYgH7efUrFtZU9zhHr-Vc",
            durationSec: 360.87,
            status: "ready"
          },
          {
            id: "2.2",
            title: "Acids, Bases & Neutral Substances Around Us",
            driveFileId: "1YtKFe9Q6n-qwFUVp-fKmpriszMPeUWVy",
            durationSec: 392.05,
            status: "ready"
          },
          {
            id: "2.3",
            title: "Neutralisation in Daily Life",
            driveFileId: "1BOszZI0qwcGZT3NBzAPDL5GhwdaXpdCz",
            durationSec: 359.77,
            status: "ready"
          }
        ],
        anchorStory: "Meera's Haldi-Stain Shirt & Kitchen Indicator Lab",
        questions: {
          driveFileId: "1wnAWf3ExALEAAjtICYg4Ej3T2plmceJU",
          durationSec: 358.0,
          status: "ready",
          items: [
            {
              num: 1,
              label: "Q1 (Haldi Stain Mystery)",
              startSec: 28.32
            },
            {
              num: 2,
              label: "Q2 (Litmus Identification)",
              startSec: 81.46
            },
            {
              num: 3,
              label: "Q3 (Match Everyday Acids & Bases)",
              startSec: 135.43
            },
            {
              num: 4,
              label: "Q4 (Neutralisation in Daily Life)",
              startSec: 189.82
            },
            {
              num: 5,
              label: "Q5 (Factory Waste & Soil Treatment)",
              startSec: 247.27
            }
          ]
        },
        assets: {
          notes: {
            label: "Notes PDF",
            href: "/my-course/ncert-assets/7/c7-sci-ch02/notes.pdf",
            format: "PDF",
            language: "English"
          },
          mindmap: {
            label: "Mind map",
            href: "/my-course/ncert-assets/7/c7-sci-ch02/mindmap.png",
            format: "PNG",
            language: "English"
          },
          mindmapPdf: {
            label: "Mind map (printable)",
            href: "/my-course/ncert-assets/7/c7-sci-ch02/mindmap.pdf",
            format: "PDF",
            language: "English"
          },
          worksheet: {
            label: "Worksheet",
            href: "/my-course/ncert-assets/7/c7-sci-ch02/worksheet.pdf",
            format: "PDF",
            language: "English"
          },
          answers: {
            label: "Worksheet answers",
            href: "/my-course/ncert-assets/7/c7-sci-ch02/answers.pdf",
            format: "PDF",
            language: "English"
          },
          flashcards: {
            label: "Flashcards",
            href: "/my-course/ncert-assets/7/c7-sci-ch02/flashcards.html",
            format: "HTML",
            language: "English"
          },
          teacherPlan: {
            label: "Teacher plan",
            href: "/my-course/ncert-assets/7/c7-sci-ch02/teacher-plan.pdf",
            format: "PDF",
            language: "English"
          }
        },
        quiz: {
          questions: [
            {
              id: "c7-sci-ch02-quiz-q01",
              prompt: "Acids turn blue litmus paper:",
              options: [
                "Red",
                "Green",
                "Yellow",
                "White"
              ],
              answerIndex: 0,
              explanation: "Acids turn blue litmus red.",
              hint: "A → Red, B → Blue!",
              topicId: "2.1"
            },
            {
              id: "c7-sci-ch02-quiz-q02",
              prompt: "Turmeric turns reddish-brown when tested with:",
              options: [
                "Lemon juice",
                "Soap solution",
                "Distilled water",
                "Vinegar"
              ],
              answerIndex: 1,
              explanation: "Soap is basic and turns turmeric reddish-brown.",
              hint: "Think of Meera's haldi-stain shirt!",
              topicId: "2.1"
            },
            {
              id: "c7-sci-ch02-quiz-q03",
              prompt: "China rose indicator turns dark pink in acids and ___ in bases:",
              options: [
                "Yellow",
                "Green",
                "Blue",
                "Orange"
              ],
              answerIndex: 1,
              explanation: "China rose turns green in basic solutions.",
              hint: "Think of hibiscus + soap!",
              topicId: "2.1"
            },
            {
              id: "c7-sci-ch02-quiz-q04",
              prompt: "Which acid is found in vinegar?",
              options: [
                "Acetic acid",
                "Citric acid",
                "Tartaric acid",
                "Lactic acid"
              ],
              answerIndex: 0,
              explanation: "Vinegar is dilute acetic acid.",
              hint: "Starts with A!",
              topicId: "2.2"
            },
            {
              id: "c7-sci-ch02-quiz-q05",
              prompt: "A solution changes neither red nor blue litmus. It is:",
              options: [
                "Strongly acidic",
                "Strongly basic",
                "Neutral",
                "An indicator"
              ],
              answerIndex: 2,
              explanation: "Neutral substances cause no litmus change.",
              hint: "Like distilled water or salt water!",
              topicId: "2.2"
            },
            {
              id: "c7-sci-ch02-quiz-q06",
              prompt: "During neutralisation, the reaction mixture usually feels:",
              options: [
                "Warm (heat is evolved)",
                "Freezing cold",
                "Frozen solid",
                "Electric"
              ],
              answerIndex: 0,
              explanation: "Neutralisation always releases heat.",
              hint: "Acid + Base → Salt + Water + Heat!",
              topicId: "2.3"
            },
            {
              id: "c7-sci-ch02-quiz-q07",
              prompt: "Acidic farm soil is treated with:",
              options: [
                "Vinegar",
                "Quicklime or slaked lime",
                "Lemon juice",
                "Common salt"
              ],
              answerIndex: 1,
              explanation: "Quicklime (CaO) and slaked lime (Ca(OH)2) are bases that neutralise acidic soil.",
              hint: "Add a mild base to neutralise excess acid!",
              topicId: "2.3"
            },
            {
              id: "c7-sci-ch02-quiz-q08",
              prompt: "Which base is present in Milk of Magnesia (antacid)?",
              options: [
                "Magnesium hydroxide",
                "Sodium hydroxide",
                "Hydrochloric acid",
                "Acetic acid"
              ],
              answerIndex: 0,
              explanation: "Milk of Magnesia contains magnesium hydroxide, a mild safe antacid.",
              hint: "Look at the name: Magnesia!",
              topicId: "2.3"
            }
          ]
        },
        keywords: [
          "acids",
          "bases",
          "neutral",
          "indicators",
          "litmus",
          "turmeric",
          "China rose",
          "neutralisation"
        ],
        language: "en"
      },
      {
        id: "c7-sci-ch03",
        chapterNum: 3,
        title: "Electricity: Circuits and their Components",
        duration: "8:50",
        status: "ready",
        driveFileId: "1dP1P3wuNxjbXVoCORLxog3s3An0piHNA",
        summary: {
          driveFileId: "1dP1P3wuNxjbXVoCORLxog3s3An0piHNA",
          durationSec: 530.38,
          status: "ready"
        },
        topics: [
          {
            id: "3.1",
            title: "Electric Cell, Battery & Standard Circuit Symbols",
            driveFileId: "1Ug9IBpz3luZpH_Km6NrFfVSKxVoCDCzw",
            durationSec: 377.04,
            status: "ready"
          },
          {
            id: "3.2",
            title: "Open vs Closed Circuits, Switches & Troubleshooting",
            driveFileId: "1oJTj3Np0oxSEg6s_keUnzp7ePFlqrZRX",
            durationSec: 383.91,
            status: "ready"
          },
          {
            id: "3.3",
            title: "Conductors, Insulators & Electrical Safety",
            driveFileId: "1bLmpg1VQvGNHZ8jARc8sBXVs4T8XlKho",
            durationSec: 381.71,
            status: "ready"
          }
        ],
        anchorStory: "Rohan's DIY Study-Lamp & Cycle Torch Circuit",
        questions: {
          driveFileId: "1NbJRrRTD4WdnLzlUIpEOaQnKF9IGI6Nu",
          durationSec: 294.94,
          status: "ready",
          items: [
            {
              num: 1,
              label: "Q1 (Cell vs Battery & Symbols)",
              startSec: 27.65
            },
            {
              num: 2,
              label: "Q2 (Troubleshooting a Non-Glowing Circuit)",
              startSec: 81.96
            },
            {
              num: 3,
              label: "Q3 (Conductors vs Insulators)",
              startSec: 142.15
            },
            {
              num: 4,
              label: "Q4 (Wet Hands & Electrical Safety)",
              startSec: 186.29
            }
          ]
        },
        assets: {
          notes: {
            label: "Notes PDF",
            href: "/my-course/ncert-assets/7/c7-sci-ch03/notes.pdf",
            format: "PDF",
            language: "English"
          },
          mindmap: {
            label: "Mind map",
            href: "/my-course/ncert-assets/7/c7-sci-ch03/mindmap.png",
            format: "PNG",
            language: "English"
          },
          mindmapPdf: {
            label: "Mind map (printable)",
            href: "/my-course/ncert-assets/7/c7-sci-ch03/mindmap.pdf",
            format: "PDF",
            language: "English"
          },
          worksheet: {
            label: "Worksheet",
            href: "/my-course/ncert-assets/7/c7-sci-ch03/worksheet.pdf",
            format: "PDF",
            language: "English"
          },
          answers: {
            label: "Worksheet answers",
            href: "/my-course/ncert-assets/7/c7-sci-ch03/answers.pdf",
            format: "PDF",
            language: "English"
          },
          flashcards: {
            label: "Flashcards",
            href: "/my-course/ncert-assets/7/c7-sci-ch03/flashcards.html",
            format: "HTML",
            language: "English"
          },
          teacherPlan: {
            label: "Teacher plan",
            href: "/my-course/ncert-assets/7/c7-sci-ch03/teacher-plan.pdf",
            format: "PDF",
            language: "English"
          }
        },
        quiz: {
          questions: [
            {
              id: "c7-sci-ch03-quiz-q01",
              prompt: "In a cell symbol, the shorter thick line stands for:",
              options: [
                "Positive (+)",
                "Negative (−)",
                "Switch",
                "Lamp"
              ],
              answerIndex: 1,
              explanation: "Shorter thick line is the negative (−) terminal.",
              hint: "Long = +, Short thick = −!",
              topicId: "3.1"
            },
            {
              id: "c7-sci-ch03-quiz-q02",
              prompt: "The longer leg of an LED must be connected to the:",
              options: [
                "Positive (+) terminal",
                "Negative (−) terminal",
                "Plastic cover",
                "Either terminal"
              ],
              answerIndex: 0,
              explanation: "Longer LED lead = positive (+).",
              hint: "LEDs conduct only one way!",
              topicId: "3.1"
            },
            {
              id: "c7-sci-ch03-quiz-q03",
              prompt: "Electric current flows only when the circuit is:",
              options: [
                "Open",
                "Closed (complete loop)",
                "Broken",
                "Insulated"
              ],
              answerIndex: 1,
              explanation: "A closed loop allows current to circulate.",
              hint: "Unbroken path from + to −!",
              topicId: "3.2"
            },
            {
              id: "c7-sci-ch03-quiz-q04",
              prompt: "Which of the following is an INSULATOR?",
              options: [
                "Copper",
                "Aluminium",
                "Rubber",
                "Iron"
              ],
              answerIndex: 2,
              explanation: "Rubber blocks electric current.",
              hint: "Non-metal used on electrician gloves!",
              topicId: "3.3"
            },
            {
              id: "c7-sci-ch03-quiz-q05",
              prompt: "Which non-metal conducts electricity well?",
              options: [
                "Plastic",
                "Graphite (pencil lead)",
                "Dry wood",
                "Glass"
              ],
              answerIndex: 1,
              explanation: "Graphite is a conducting form of carbon.",
              hint: "Found inside every wooden pencil!",
              topicId: "3.3"
            },
            {
              id: "c7-sci-ch03-quiz-q06",
              prompt: "If two cells are connected (+ to +) inside a torch, the bulb will:",
              options: [
                "Glow twice as bright",
                "Not glow (cells oppose each other)",
                "Turn into an LED",
                "Reverse colour"
              ],
              answerIndex: 1,
              explanation: "Equal cells connected + to + push in opposite directions and cancel.",
              hint: "Opposing cells cancel out!",
              topicId: "3.2"
            }
          ]
        },
        keywords: [
          "electric cell",
          "battery",
          "circuit diagram",
          "switch",
          "conductor",
          "insulator",
          "LED",
          "electrical safety"
        ],
        language: "en"
      },
      {
        id: "c7-sci-ch04",
        chapterNum: 4,
        title: "The World of Metals and Non-metals",
        duration: "8:52",
        status: "ready",
        driveFileId: "1EtyXFxzVQxttinc-XGQeB0-wevby1byk",
        summary: {
          driveFileId: "1EtyXFxzVQxttinc-XGQeB0-wevby1byk",
          durationSec: 532.65,
          status: "ready"
        },
        topics: [
          {
            id: "4.1",
            title: "Physical Properties of Metals & Non-metals (Plus Exceptions)",
            driveFileId: "1oLUYdT9Hn9s2iFmPHaLDkhR35zUTW-N6",
            durationSec: 397.8,
            status: "ready"
          },
          {
            id: "4.2",
            title: "Oxides, Rusting & Everyday Uses of Metals and Non-metals",
            driveFileId: "1v4fA-4-jgAdZU7ijcSNSdPw_yDXxPqlG",
            durationSec: 363.74,
            status: "ready"
          }
        ],
        anchorStory: "Kabir's Kitchen Utensils & Rusty Monsoon Cycle Chain",
        questions: {
          driveFileId: "1lt0W3EBHUzFMDC9GECaJdBb5S5uW3xhG",
          durationSec: 297.43,
          status: "ready",
          items: [
            {
              num: 1,
              label: "Q1 (Compare Metals & Non-metals)",
              startSec: 26.5
            },
            {
              num: 2,
              label: "Q2 (Give Reasons: Foil, Bells, Wires)",
              startSec: 83.42
            },
            {
              num: 3,
              label: "Q3 (Nature of Oxides)",
              startSec: 136.25
            },
            {
              num: 4,
              label: "Q4 (Rusting Conditions & Prevention)",
              startSec: 178.54
            }
          ]
        },
        assets: {
          notes: {
            label: "Notes PDF",
            href: "/my-course/ncert-assets/7/c7-sci-ch04/notes.pdf",
            format: "PDF",
            language: "English"
          },
          mindmap: {
            label: "Mind map",
            href: "/my-course/ncert-assets/7/c7-sci-ch04/mindmap.png",
            format: "PNG",
            language: "English"
          },
          mindmapPdf: {
            label: "Mind map (printable)",
            href: "/my-course/ncert-assets/7/c7-sci-ch04/mindmap.pdf",
            format: "PDF",
            language: "English"
          },
          worksheet: {
            label: "Worksheet",
            href: "/my-course/ncert-assets/7/c7-sci-ch04/worksheet.pdf",
            format: "PDF",
            language: "English"
          },
          answers: {
            label: "Worksheet answers",
            href: "/my-course/ncert-assets/7/c7-sci-ch04/answers.pdf",
            format: "PDF",
            language: "English"
          },
          flashcards: {
            label: "Flashcards",
            href: "/my-course/ncert-assets/7/c7-sci-ch04/flashcards.html",
            format: "HTML",
            language: "English"
          },
          teacherPlan: {
            label: "Teacher plan",
            href: "/my-course/ncert-assets/7/c7-sci-ch04/teacher-plan.pdf",
            format: "PDF",
            language: "English"
          }
        },
        quiz: {
          questions: [
            {
              id: "c7-sci-ch04-quiz-q01",
              prompt: "The property of metals being beaten into thin sheets is:",
              options: [
                "Malleability",
                "Ductility",
                "Sonority",
                "Rusting"
              ],
              answerIndex: 0,
              explanation: "Malleability allows hammering into thin sheets.",
              hint: "Think of aluminium foil!",
              topicId: "4.1"
            },
            {
              id: "c7-sci-ch04-quiz-q02",
              prompt: "Which non-metal has a shiny (lustrous) appearance?",
              options: [
                "Iodine",
                "Sulphur",
                "Coal",
                "Wood"
              ],
              answerIndex: 0,
              explanation: "Iodine crystals are lustrous despite being a non-metal.",
              hint: "Famous shiny non-metal exception!",
              topicId: "4.1"
            },
            {
              id: "c7-sci-ch04-quiz-q03",
              prompt: "Non-metallic oxides dissolved in water are generally:",
              options: [
                "Basic",
                "Acidic",
                "Metals",
                "Soapy"
              ],
              answerIndex: 1,
              explanation: "Non-metallic oxides form acidic solutions in water.",
              hint: "They turn blue litmus red!",
              topicId: "4.2"
            },
            {
              id: "c7-sci-ch04-quiz-q04",
              prompt: "Which two things are BOTH required for iron to rust?",
              options: [
                "Oxygen and water",
                "Oil and paint",
                "Only dry air",
                "Zinc and copper"
              ],
              answerIndex: 0,
              explanation: "Iron needs both oxygen and moisture to form rust.",
              hint: "Monsoon air provides both!",
              topicId: "4.2"
            },
            {
              id: "c7-sci-ch04-quiz-q05",
              prompt: "Why is sodium metal stored under kerosene?",
              options: [
                "It reacts vigorously with air and water",
                "It is a liquid",
                "It is a non-metal",
                "To make it shiny"
              ],
              answerIndex: 0,
              explanation: "Sodium is highly reactive with oxygen and water, so kerosene keeps it safe.",
              hint: "Kerosene blocks oxygen and moisture!",
              topicId: "4.1"
            }
          ]
        },
        keywords: [
          "metals",
          "non-metals",
          "malleability",
          "ductility",
          "lustre",
          "sonorous",
          "rusting",
          "oxides",
          "galvanisation"
        ],
        language: "en"
      },
      {
        id: "c7-sci-ch05",
        chapterNum: 5,
        title: "Changes Around Us: Physical and Chemical",
        duration: "9:56",
        status: "ready",
        driveFileId: "12R_8tUjd9TtwLHAY82mMdDe5eJIx9JrJ",
        summary: {
          driveFileId: "12R_8tUjd9TtwLHAY82mMdDe5eJIx9JrJ",
          durationSec: 596.58,
          status: "ready"
        },
        topics: [
          {
            id: "5.1",
            title: "Physical Changes: Shape, Size & State Without New Substances",
            driveFileId: "1w3TeCyp0qyl7v6nKnwzoQb9tV4M5eLbu",
            durationSec: 380.49,
            status: "ready"
          },
          {
            id: "5.2",
            title: "Chemical Changes: New Substances, Clues & Burning Candle Analysis",
            driveFileId: "1f1kERef2IWOmZ8cqv2GuRXO0v1xGo_Fz",
            durationSec: 415.54,
            status: "ready"
          },
          {
            id: "5.3",
            title: "Rusting of Iron, Galvanisation & Crystallisation",
            driveFileId: "1gSI0SPsgtuNixo6SwZQ0l9guWn52DvVD",
            durationSec: 384.69,
            status: "ready"
          }
        ],
        anchorStory: "Diya's Monsoon Kitchen",
        questions: {
          driveFileId: "1AWWF_hSYmlrkULOJ5yw3mdyeFpVza4he",
          durationSec: 311.95,
          status: "ready",
          items: [
            {
              num: 1,
              label: "Q1 (Classify Physical vs Chemical)",
              startSec: 28.1
            },
            {
              num: 2,
              label: "Q2 (Baking Soda + Vinegar + Limewater)",
              startSec: 87.22
            },
            {
              num: 3,
              label: "Q3 (Candle: Both Physical & Chemical)",
              startSec: 139.32
            },
            {
              num: 4,
              label: "Q4 (Why Coastal Iron Rusts Faster)",
              startSec: 197.59
            }
          ]
        },
        assets: {
          notes: {
            label: "Notes PDF",
            href: "/my-course/ncert-assets/7/c7-sci-ch05/notes.pdf",
            format: "PDF",
            language: "English"
          },
          mindmap: {
            label: "Mind map",
            href: "/my-course/ncert-assets/7/c7-sci-ch05/mindmap.png",
            format: "PNG",
            language: "English"
          },
          mindmapPdf: {
            label: "Mind map (printable)",
            href: "/my-course/ncert-assets/7/c7-sci-ch05/mindmap.pdf",
            format: "PDF",
            language: "English"
          },
          worksheet: {
            label: "Worksheet",
            href: "/my-course/ncert-assets/7/c7-sci-ch05/worksheet.pdf",
            format: "PDF",
            language: "English"
          },
          answers: {
            label: "Worksheet answers",
            href: "/my-course/ncert-assets/7/c7-sci-ch05/answers.pdf",
            format: "PDF",
            language: "English"
          },
          flashcards: {
            label: "Flashcards",
            href: "/my-course/ncert-assets/7/c7-sci-ch05/flashcards.html",
            format: "HTML",
            language: "English"
          },
          teacherPlan: {
            label: "Teacher plan",
            href: "/my-course/ncert-assets/7/c7-sci-ch05/teacher-plan.pdf",
            format: "PDF",
            language: "English"
          }
        },
        quiz: {
          questions: [
            {
              id: "c7-sci-ch05-quiz-q01",
              prompt: "Which of the following is a PHYSICAL change?",
              options: [
                "Setting of curd",
                "Melting of ice",
                "Rusting of iron",
                "Burning of paper"
              ],
              answerIndex: 1,
              explanation: "Ice and liquid water are both H₂O.",
              hint: "No new substance forms when ice melts.",
              topicId: "5.1"
            },
            {
              id: "c7-sci-ch05-quiz-q02",
              prompt: "Which gas turns limewater milky?",
              options: [
                "Oxygen",
                "Hydrogen",
                "Carbon dioxide",
                "Nitrogen"
              ],
              answerIndex: 2,
              explanation: "CO₂ reacts with limewater to form milky CaCO₃.",
              hint: "Produced by vinegar + baking soda.",
              topicId: "5.2"
            },
            {
              id: "c7-sci-ch05-quiz-q03",
              prompt: "Dropping an iron nail into blue copper sulphate turns the solution:",
              options: [
                "Red",
                "Pale green",
                "Yellow",
                "Colourless"
              ],
              answerIndex: 1,
              explanation: "Iron displaces copper, forming pale green iron sulphate.",
              hint: "Iron sulphate is formed.",
              topicId: "5.2"
            },
            {
              id: "c7-sci-ch05-quiz-q04",
              prompt: "Coating iron with zinc to prevent rusting is called:",
              options: [
                "Crystallisation",
                "Galvanisation",
                "Sublimation",
                "Distillation"
              ],
              answerIndex: 1,
              explanation: "Galvanisation applies a protective zinc layer.",
              hint: "Think of GI pipes!",
              topicId: "5.3"
            },
            {
              id: "c7-sci-ch05-quiz-q05",
              prompt: "Crystallisation of copper sulphate is a:",
              options: [
                "Chemical change",
                "Physical change",
                "Combustion reaction",
                "Rusting reaction"
              ],
              answerIndex: 1,
              explanation: "No new substance forms — it is a physical change.",
              hint: "Does any new substance form?",
              topicId: "5.3"
            },
            {
              id: "c7-sci-ch05-quiz-q06",
              prompt: "Why is tearing paper a physical change even though it is irreversible?",
              options: [
                "Paper turns into ash",
                "No new substance is formed — it is still paper",
                "Heat is released",
                "Gas bubbles appear"
              ],
              answerIndex: 1,
              explanation: "Physical vs chemical depends on whether a new substance forms, not reversibility.",
              hint: "Use the golden test!",
              topicId: "5.1"
            }
          ]
        },
        keywords: [
          "physical change",
          "chemical change",
          "rusting",
          "galvanisation",
          "crystallisation",
          "reversible",
          "irreversible",
          "combustion",
          "baking soda and vinegar"
        ],
        language: "en"
      },
      {
        id: "c7-sci-ch06",
        chapterNum: 6,
        title: "Adolescence: A Stage of Growth and Change",
        duration: "9:48",
        status: "ready",
        driveFileId: "1mOE9FICdmXvhCXveT4sF6CMLSJpxFcwt",
        summary: {
          driveFileId: "1mOE9FICdmXvhCXveT4sF6CMLSJpxFcwt",
          durationSec: 588.55,
          status: "ready"
        },
        topics: [
          {
            id: "6.1",
            title: "Physical & Emotional Changes During Adolescence",
            driveFileId: "1Fq2QBT7RiQSFuC3eEAu6KRBWFlnhIpEh",
            durationSec: 402.64,
            status: "ready"
          },
          {
            id: "6.2",
            title: "Hormones, Balanced Nutrition & Personal Hygiene",
            driveFileId: "1mwtTEujWK_rX0Xva0-bUDg7oYaQbgbaW",
            durationSec: 403.96,
            status: "ready"
          },
          {
            id: "6.3",
            title: "Healthy Habits, Cyber Safety & Saying NO to Harmful Substances",
            driveFileId: "1bM9PSvSnQP7t-GtVvAcElQtm3wQtdbXz",
            durationSec: 429.05,
            status: "ready"
          }
        ],
        anchorStory: "Ananya & Dev's School Health & Sports Workshop",
        questions: {
          driveFileId: "17jXAI4XZTbbyi1lQnhWhhkHrLkAQd9ws",
          durationSec: 326.34,
          status: "ready",
          items: [
            {
              num: 1,
              label: "Q1 (Adolescence & Hormones)",
              startSec: 26.35
            },
            {
              num: 2,
              label: "Q2 (Balanced Diet vs Junk Food)",
              startSec: 85.8
            },
            {
              num: 3,
              label: "Q3 (Busting Myths with Science)",
              startSec: 146.64
            },
            {
              num: 4,
              label: "Q4 (Handling Peer Pressure)",
              startSec: 204.31
            }
          ]
        },
        assets: {
          notes: {
            label: "Notes PDF",
            href: "/my-course/ncert-assets/7/c7-sci-ch06/notes.pdf",
            format: "PDF",
            language: "English"
          },
          mindmap: {
            label: "Mind map",
            href: "/my-course/ncert-assets/7/c7-sci-ch06/mindmap.png",
            format: "PNG",
            language: "English"
          },
          mindmapPdf: {
            label: "Mind map (printable)",
            href: "/my-course/ncert-assets/7/c7-sci-ch06/mindmap.pdf",
            format: "PDF",
            language: "English"
          },
          worksheet: {
            label: "Worksheet",
            href: "/my-course/ncert-assets/7/c7-sci-ch06/worksheet.pdf",
            format: "PDF",
            language: "English"
          },
          answers: {
            label: "Worksheet answers",
            href: "/my-course/ncert-assets/7/c7-sci-ch06/answers.pdf",
            format: "PDF",
            language: "English"
          },
          flashcards: {
            label: "Flashcards",
            href: "/my-course/ncert-assets/7/c7-sci-ch06/flashcards.html",
            format: "HTML",
            language: "English"
          },
          teacherPlan: {
            label: "Teacher plan",
            href: "/my-course/ncert-assets/7/c7-sci-ch06/teacher-plan.pdf",
            format: "PDF",
            language: "English"
          }
        },
        quiz: {
          questions: [
            {
              id: "c7-sci-ch06-quiz-q01",
              prompt: "Adolescence typically spans roughly which age range?",
              options: [
                "2–5 years",
                "10–19 years",
                "30–40 years",
                "50–60 years"
              ],
              answerIndex: 1,
              explanation: "WHO & NCERT define adolescence roughly as ages 10–19.",
              hint: "The teen transition from childhood to adulthood.",
              topicId: "6.1"
            },
            {
              id: "c7-sci-ch06-quiz-q02",
              prompt: "Chemical messengers secreted by endocrine glands into the blood are:",
              options: [
                "Hormones",
                "Carbohydrates",
                "Fats",
                "Minerals"
              ],
              answerIndex: 0,
              explanation: "Hormones coordinate adolescent changes.",
              hint: "They signal growth and puberty.",
              topicId: "6.2"
            },
            {
              id: "c7-sci-ch06-quiz-q03",
              prompt: "Which mineral is essential to prevent anaemia during adolescence?",
              options: [
                "Iron",
                "Sodium",
                "Lead",
                "Mercury"
              ],
              answerIndex: 0,
              explanation: "Iron builds haemoglobin in red blood cells.",
              hint: "Found in palak, jaggery, and dals.",
              topicId: "6.2"
            },
            {
              id: "c7-sci-ch06-quiz-q04",
              prompt: "The visible enlarged voice box (larynx) in adolescent boys is called:",
              options: [
                "Adam's apple",
                "Eardrum",
                "Kneecap",
                "Collarbone"
              ],
              answerIndex: 0,
              explanation: "The enlarged larynx is called Adam's apple.",
              hint: "Deepens the voice!",
              topicId: "6.1"
            },
            {
              id: "c7-sci-ch06-quiz-q05",
              prompt: "Which combination best supports adolescent physical and mental health?",
              options: [
                "Late-night phone + chips",
                "Balanced diet + outdoor play + 8–9 hrs sleep",
                "Skipping breakfast + soda",
                "Zero exercise + 4 hrs sleep"
              ],
              answerIndex: 1,
              explanation: "Balanced nutrition, daily exercise, and 8–9 hours of sleep power growth and focus.",
              hint: "Fuel + movement + rest!",
              topicId: "6.3"
            },
            {
              id: "c7-sci-ch06-quiz-q06",
              prompt: "E-cigarettes / vapes are unsafe for adolescents because they:",
              options: [
                "Contain addictive nicotine and harmful chemicals",
                "Contain extra vitamins",
                "Improve stamina",
                "Are just plain water"
              ],
              answerIndex: 0,
              explanation: "Vapes deliver addictive nicotine that harms developing brains and lungs.",
              hint: "Don't fall for the 'harmless steam' myth!",
              topicId: "6.3"
            }
          ]
        },
        keywords: [
          "adolescence",
          "puberty",
          "hormones",
          "balanced diet",
          "iron-rich foods",
          "personal hygiene",
          "menstrual hygiene",
          "emotional health",
          "saying no to harmful substances"
        ],
        language: "en"
      }
    ]
  }
];
export const CLASS8_NCERT_SUBJECTS: NcertSubject[] = [];
export const CLASS9_NCERT_SUBJECTS: NcertSubject[] = [];
export const CLASS10_NCERT_SUBJECTS: NcertSubject[] = [];

const FUTURE: Record<Exclude<NcertClassNumber, 6>, NcertSubject[]> = {
  7: CLASS7_NCERT_SUBJECTS,
  8: CLASS8_NCERT_SUBJECTS,
  9: CLASS9_NCERT_SUBJECTS,
  10: CLASS10_NCERT_SUBJECTS,
};

export function isNcertClassNumber(value: string | number): value is NcertClassNumber {
  const n = typeof value === "number" ? value : Number(value);
  return (NCERT_CLASS_NUMBERS as readonly number[]).includes(n);
}

export function parseNcertClass(value: string): NcertClassNumber | null {
  const m = /^(?:ncert-class-)?(6|7|8|9|10)$/.exec(value);
  return m ? (Number(m[1]) as NcertClassNumber) : null;
}

export function ncertPublicPath(classNum: NcertClassNumber) {
  return "/schools/ncert-class-" + classNum;
}

export function ncertLibraryPath(classNum: NcertClassNumber) {
  return "/my-course/ncert-class-" + classNum;
}

function subjectsFor(classNum: NcertClassNumber): NcertSubject[] | undefined {
  if (classNum === 6) return undefined;
  return FUTURE[classNum];
}

function prefixWatchKeys(chapter: LibraryChapter, classNum: NcertClassNumber): LibraryChapter {
  if (classNum === 6) return chapter;
  const prefix = "c" + classNum + "/";
  const fixPart = <T extends { watchKey: string }>(p: T): T => ({ ...p, watchKey: prefix + p.watchKey });
  return {
    ...chapter,
    summary: fixPart(chapter.summary),
    topics: chapter.topics.map(fixPart),
    questions: fixPart(chapter.questions),
    ...(chapter.questionParts ? { questionParts: chapter.questionParts.map(fixPart) } : {}),
    parts: chapter.parts.map(fixPart),
    ...(chapter.pieces ? { pieces: chapter.pieces.map((p) => prefixWatchKeys(p, classNum)) } : {}),
  };
}

export function getNcertLibrary(classNum: NcertClassNumber): LibrarySubject[] {
  const subjects = getClass6Library(classNum, subjectsFor(classNum));
  if (classNum === 6) return subjects;
  return subjects.map((s) => ({
    ...s,
    chapters: s.chapters.map((c) => prefixWatchKeys(c, classNum)),
    ...(s.bookOverviews
      ? { bookOverviews: s.bookOverviews.map((o) => ({ ...o, watchKey: "c" + classNum + "/" + o.watchKey })) }
      : {}),
  }));
}

export function ncertClassHasContent(classNum: NcertClassNumber): boolean {
  return getNcertLibrary(classNum).some(
    (s) =>
      s.readyChapters > 0 ||
      Boolean(s.bookOverviews?.some((o) => o.status === "ready")) ||
      s.chapters.some((c) => c.readyCount > 0 || c.pieces?.some((p) => p.readyCount > 0)),
  );
}

export function getNcertChapter(
  classNum: NcertClassNumber,
  subjectId: string,
  chapterParam: string,
): LibraryChapter | null {
  const found = getClass6Chapter(subjectId, chapterParam, classNum, subjectsFor(classNum));
  return found ? prefixWatchKeys(found, classNum) : null;
}

export function getNcertPublicLibrary(classNum: NcertClassNumber): PublicSubject[] {
  if (classNum === 6) return getClass6PublicLibrary();
  // Public view is built from the same adapter, then Drive IDs are stripped by getClass6PublicLibrary's mapper.
  // For future classes, reuse the public mapper by temporarily... no: call a local strip.
  return getNcertLibrary(classNum).map((s) => ({
    id: s.id,
    subject: s.subject,
    tabLabel: s.tabLabel,
    book: s.book,
    readyChapters: s.readyChapters,
    ...(s.bookOverviews
      ? {
          bookOverviews: s.bookOverviews.map((o) => ({
            key: o.key,
            kind: o.kind,
            label: o.label,
            title: o.title,
            durationSec: o.durationSec,
            status: o.status,
          })),
        }
      : {}),
    chapters: s.chapters.map((c) => ({
      id: c.id,
      chapterNum: c.chapterNum,
      ...(c.label ? { label: c.label } : {}),
      ...(c.overviewOnly ? { overviewOnly: true, summaryLabel: c.summary.label } : {}),
      ...(c.pieces
        ? {
            pieces: c.pieces.map((p) => ({
              id: p.id,
              label: p.label ?? "Chapter " + p.chapterNum,
              title: p.title,
              durationSec: p.summary.durationSec,
              status: p.summary.status,
              readyCount: p.readyCount,
            })),
          }
        : {}),
      title: c.title,
      anchorStory: c.anchorStory,
      summary: {
        key: c.summary.key,
        kind: c.summary.kind,
        label: c.summary.label,
        title: c.summary.title,
        durationSec: c.summary.durationSec,
        status: c.summary.status,
      },
      topics: c.topics.map((t) => ({
        key: t.key,
        kind: t.kind,
        label: t.label,
        title: t.title,
        durationSec: t.durationSec,
        status: t.status,
      })),
      questions: {
        key: c.questions.key,
        kind: c.questions.kind,
        label: c.questions.label,
        title: c.questions.title,
        durationSec: c.questions.durationSec,
        status: c.questions.status,
      },
      ...(c.questionParts
        ? {
            questionParts: c.questionParts.map((q) => ({
              key: q.key,
              kind: q.kind,
              label: q.label,
              title: q.title,
              durationSec: q.durationSec,
              status: q.status,
            })),
          }
        : {}),
      readyCount: c.readyCount,
      totalCount: c.totalCount,
    })),
  }));
}

export interface NcertSearchDoc {
  classNum: NcertClassNumber;
  subjectId: string;
  subject: string;
  chapterTitle: string;
  chapterLabel: string;
  href: string;
  kind: "chapter" | "topic" | "question" | "overview" | "reading";
  title: string;
  text: string;
}

function chapterDocs(classNum: NcertClassNumber, subject: LibrarySubject, chapter: LibraryChapter, kind: NcertSearchDoc["kind"]): NcertSearchDoc[] {
  const label = chapter.label ?? "Chapter " + chapter.chapterNum;
  const baseText = [
    "class " + classNum,
    String(classNum),
    subject.subject,
    subject.tabLabel,
    subject.book,
    label,
    "chapter " + chapter.chapterNum,
    "ch " + chapter.chapterNum,
    chapter.title,
    chapter.anchorStory ?? "",
    ...(chapter.keywords ?? []),
  ].join(" ");
  const docs: NcertSearchDoc[] = [
    {
      classNum,
      subjectId: subject.id,
      subject: subject.subject,
      chapterTitle: chapter.title,
      chapterLabel: label,
      href: chapter.href,
      kind,
      title: label + ": " + chapter.title,
      text: baseText,
    },
  ];
  for (const t of chapter.topics) {
    docs.push({
      classNum,
      subjectId: subject.id,
      subject: subject.subject,
      chapterTitle: chapter.title,
      chapterLabel: label,
      href: chapter.href + "?part=" + encodeURIComponent(t.key),
      kind: "topic",
      title: t.label + ": " + t.title,
      text: baseText + " " + t.key + " " + t.title + " topic",
    });
  }
  const questionParts = chapter.questionParts ?? [chapter.questions];
  for (const q of questionParts) {
    for (const item of q.questionItems ?? chapter.questionItems) {
      docs.push({
        classNum,
        subjectId: subject.id,
        subject: subject.subject,
        chapterTitle: chapter.title,
        chapterLabel: label,
        href: chapter.href + "?part=" + encodeURIComponent(q.key),
        kind: "question",
        title: String(item.num) + ". " + item.label,
        text: baseText + " question " + item.num + " " + item.label,
      });
    }
  }
  for (const piece of chapter.pieces ?? []) {
    docs.push(...chapterDocs(classNum, subject, piece, "reading"));
  }
  return docs;
}

/** Search index for signed-in pages. Contains titles and labels, never Drive IDs. */
export function getNcertSearchIndex(classNums: readonly NcertClassNumber[] = NCERT_CLASS_NUMBERS): NcertSearchDoc[] {
  const docs: NcertSearchDoc[] = [];
  for (const classNum of classNums) {
    for (const subject of getNcertLibrary(classNum)) {
      for (const o of subject.bookOverviews ?? []) {
        docs.push({
          classNum,
          subjectId: subject.id,
          subject: subject.subject,
          chapterTitle: o.title,
          chapterLabel: o.label,
          href: o.href,
          kind: "overview",
          title: o.title,
          text: ["class " + classNum, subject.subject, subject.book, o.label, o.title, "book overview"].join(" "),
        });
      }
      for (const chapter of subject.chapters) {
        docs.push(...chapterDocs(classNum, subject, chapter, "chapter"));
      }
    }
  }
  return docs;
}

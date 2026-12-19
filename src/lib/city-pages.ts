/**
 * Content for the parent-first city landing pages (/ai-classes-pune,
 * /ai-classes-ahmedabad, /ai-classes-jaipur). One shared component renders all
 * three (src/components/sections/CityLandingPage.tsx) to keep the bundle small.
 *
 * Rules: parents of Classes 6-12 first; student live course price ₹2,999 only;
 * never a school workshop price; no invented stats, testimonials or school names.
 */

export interface CityFaq {
  question: string;
  answer: string;
}

export interface CityPageData {
  slug: string;
  city: string;
  state: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  heading: string;
  subtitle: string;
  intro: string[];
  /** Local angle, unique per city. */
  localHeading: string;
  localText: string;
  areas: string[];
  languageNote: string;
  faqs: CityFaq[];
}

export const STUDENT_COURSE_PRICE = "₹2,999";

export const CITY_CURRICULUM: { band: string; points: string[] }[] = [
  {
    band: "Classes 6–8",
    points: [
      "What AI really is - and what it is not",
      "How machines learn from examples",
      "How chatbots like ChatGPT predict the next word",
      "Privacy basics and safe habits online",
    ],
  },
  {
    band: "Classes 9–10",
    points: [
      "Clear prompting with a simple four-question method",
      "Spotting wrong answers and fact-checking with the 3S habit",
      "Using AI as a tutor for revision, without cheating",
      "A first small project built by describing it in plain English",
    ],
  },
  {
    band: "Classes 11–12",
    points: [
      "Judging AI answers critically: bias, sources and limits",
      "Using AI honestly for projects, boards prep and college applications",
      "A mini project showcase with a certificate and next-steps roadmap",
    ],
  },
];

const sharedFaqs = (city: string): CityFaq[] => [
  {
    question: `Are the AI classes online or in person in ${city}?`,
    answer: `Our live classes for students are online, so students in ${city} join from home with a parent nearby if they like. In-school AI literacy workshops for schools in ${city} start from February 2027.`,
  },
  {
    question: "Which classes and boards is this for?",
    answer:
      "Students in Classes 6–12 from CBSE, ICSE and State Board schools. Examples and pace are kept age-appropriate, and no coding background is needed.",
  },
  {
    question: "Can we try a class before paying?",
    answer:
      "Yes. Students and parents can book a free 2-hour live online session on weekday mornings, 7–10 AM IST, or start the free AI Basics course in English or Hindi first.",
  },
  {
    question: "How much does the live student course cost?",
    answer: `Our 8-day live online AI Explorers program for Classes 6–12 costs ${STUDENT_COURSE_PRICE}. The free live session and the free AI Basics course cost nothing.`,
  },
  {
    question: "Is AI safe for my child?",
    answer:
      "It can be, with clear rules and guidance. We teach privacy basics, homework honesty, and when to trust - and not trust - AI answers. Our printable AI safety checklist for parents is free on the website.",
  },
];

export const CITY_PAGES: Record<string, CityPageData> = {
  pune: {
    slug: "ai-classes-pune",
    city: "Pune",
    state: "Maharashtra",
    metaTitle: "AI Classes in Pune for Class 6–12 Students",
    metaDescription:
      "Live online AI classes for Pune students in Classes 6–12 (CBSE, ICSE, State Board). Safety-first, parent-friendly, with a free live demo session.",
    keywords: [
      "AI classes in Pune",
      "AI classes for kids Pune",
      "AI course for students Pune",
      "AI workshop for schools Pune",
      "online AI classes for Class 8 Pune",
    ],
    heading: "AI Classes in Pune for School Students (Classes 6–12)",
    subtitle: "Live online, safety-first AI learning for Pune families - try a free live session first",
    intro: [
      "If your child in Pune is in Classes 6–12 and already using ChatGPT, YouTube recommendations or AI features on the phone, the useful question is not whether they will use AI, but whether they understand it. Verlin Labs teaches school students how AI works, how to question it, and how to use it safely and honestly.",
      "Parents are welcome to join the free live session, see how we teach, and ask us anything before deciding on the live course.",
    ],
    localHeading: "For Pune parents and Pune schools",
    localText:
      "Because classes are live and online, students across Pune can join without travel. From February 2027 we are also starting in-school AI literacy workshops, beginning with schools in Pune. Schools and coordinators can send an enquiry now.",
    areas: [
      "Kothrud",
      "Baner",
      "Aundh",
      "Hinjawadi",
      "Wakad",
      "Viman Nagar",
      "Kharadi",
      "Hadapsar",
      "Koregaon Park",
      "Pimpri-Chinchwad",
    ],
    languageNote: "Live sessions are in English, and Hindi/Hinglish is available on request. The free course has videos in English and Hindi.",
    faqs: [
      ...sharedFaqs("Pune"),
      {
        question: "Can our Pune school request an AI workshop?",
        answer:
          "Yes. In-school AI literacy workshops start from February 2027, with Pune schools first. Use the school enquiry form and we will share format options for your classes.",
      },
    ],
  },
  ahmedabad: {
    slug: "ai-classes-ahmedabad",
    city: "Ahmedabad",
    state: "Gujarat",
    metaTitle: "AI Classes in Ahmedabad for Class 6–12 Students",
    metaDescription:
      "Live online AI classes for Ahmedabad students in Classes 6–12 (CBSE, ICSE, GSEB). Safety-first, parent-friendly, free course in Hindi & English, free demo.",
    keywords: [
      "AI classes in Ahmedabad",
      "AI classes for kids Ahmedabad",
      "AI course for students Ahmedabad",
      "AI workshop for schools Ahmedabad",
      "online AI classes Ahmedabad",
    ],
    heading: "AI Classes in Ahmedabad for School Students (Classes 6–12)",
    subtitle: "Live online, safety-first AI learning for Ahmedabad families - in English and Hindi",
    intro: [
      "Parents in Ahmedabad often ask us how to help their child use AI tools well instead of just copying answers. Our live online AI classes explain how AI works in simple, everyday examples, and teach students to check answers, protect their privacy and use AI honestly for school work.",
      "You can watch the free AI Basics course with your child first - in English or Hindi - and then join a free live session before choosing the live course.",
    ],
    localHeading: "For Ahmedabad parents and Ahmedabad schools",
    localText:
      "Students anywhere in Ahmedabad and Gandhinagar can join our live online classes from home. From February 2027 we are starting in-school AI literacy workshops for schools, and Ahmedabad schools can register their interest now.",
    areas: [
      "Satellite",
      "Bodakdev",
      "Prahlad Nagar",
      "Vastrapur",
      "Bopal",
      "Navrangpura",
      "Maninagar",
      "Naranpura",
      "SG Highway",
      "Gandhinagar",
    ],
    languageNote:
      "Prefer Hindi or Gujarati at home? The free AI Basics course has a Hindi video playlist, and live sessions can be in English or Hindi/Hinglish.",
    faqs: [
      ...sharedFaqs("Ahmedabad"),
      {
        question: "Are the lessons available in Hindi for Ahmedabad students?",
        answer:
          "Yes. The free AI Basics course has a full Hindi video playlist on YouTube, and live sessions can be held in English or Hindi/Hinglish.",
      },
    ],
  },
  jaipur: {
    slug: "ai-classes-jaipur",
    city: "Jaipur",
    state: "Rajasthan",
    metaTitle: "AI Classes in Jaipur for Class 6–12 Students",
    metaDescription:
      "Live online AI classes for Jaipur students in Classes 6–12 (CBSE, ICSE, RBSE). Safety-first, parent-friendly, free course in Hindi & English, free demo.",
    keywords: [
      "AI classes in Jaipur",
      "AI classes for kids Jaipur",
      "AI course for students Jaipur",
      "AI workshop for schools Jaipur",
      "online AI classes Jaipur",
    ],
    heading: "AI Classes in Jaipur for School Students (Classes 6–12)",
    subtitle: "Live online, safety-first AI learning for Jaipur families - in English and Hindi",
    intro: [
      "AI is already part of how students in Jaipur search, study and watch videos. Our live online AI classes help students in Classes 6–12 understand what is happening behind these tools, so they can use them with confidence, curiosity and honesty.",
      "Parents can start with the free AI Basics course - in English or Hindi - and join a free live session with their child before deciding anything.",
    ],
    localHeading: "For Jaipur parents and Jaipur schools",
    localText:
      "Our classes are live and online, so students across Jaipur can join from home. From February 2027 we are starting in-school AI literacy workshops for schools, and Jaipur schools are welcome to send an enquiry now.",
    areas: [
      "Malviya Nagar",
      "Vaishali Nagar",
      "Mansarovar",
      "C-Scheme",
      "Jagatpura",
      "Tonk Road",
      "Raja Park",
      "Ajmer Road",
      "Vidhyadhar Nagar",
    ],
    languageNote:
      "Many Jaipur families prefer Hindi: the free AI Basics course has a Hindi video playlist, and live sessions can be in English or Hindi/Hinglish.",
    faqs: [
      ...sharedFaqs("Jaipur"),
      {
        question: "Are the lessons available in Hindi for Jaipur students?",
        answer:
          "Yes. The free AI Basics course has a full Hindi video playlist on YouTube, and live sessions can be held in English or Hindi/Hinglish.",
      },
    ],
  },
};

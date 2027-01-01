import { BreadcrumbJsonLd } from "@/components/layout/BreadcrumbJsonLd";
import { PageHeader } from "@/components/layout/PageHeader";
import { FaqPageJsonLd } from "@/components/seo/FaqPageJsonLd";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { createMetadata } from "@/lib/seo";
import Link from "next/link";

type ClassNumber = 8 | 9 | 10;

interface ClassGuide {
  summary: string;
  description: string;
  intro: string;
  focus: { title: string; text: string }[];
  activityTitle: string;
  activity: string[];
  parentNote: string;
  faqs: { question: string; answer: string }[];
}

const GUIDES: Record<ClassNumber, ClassGuide> = {
  8: {
    summary: "Build the basics: how AI learns from examples, how chatbots answer, and how to stay safe online.",
    description:
      "A parent's guide to a live online AI course for Class 8 students. Learn AI basics, safe use and simple projects with no coding experience. Free live session.",
    intro:
      "Your Class 8 child may already see AI in YouTube recommendations, WhatsApp autocorrect or chatbot answers. This is a good time to help them understand what is happening behind the screen, and to build habits they can carry into Classes 9 and 10.",
    focus: [
      { title: "Understand how AI works", text: "See how machines learn from examples, and how a chatbot like ChatGPT predicts the next word." },
      { title: "Use AI safely", text: "Practice keeping names, school details, photos and passwords out of AI tools, and follow each tool's age rules." },
      { title: "Ask AI to teach, not to finish homework", text: "Try a science or maths question first, then ask for a hint or a simpler explanation." },
      { title: "Make a small project", text: "Turn a familiar idea into a simple project by describing what it should do in plain English." },
    ],
    activityTitle: "Try this together: why did YouTube recommend that?",
    activity: [
      "Open your YouTube home page together and pick three recommended videos.",
      "Ask your child which earlier videos or searches might explain each recommendation.",
      "Talk about what could change if they watched a completely different topic, such as cricket instead of science.",
    ],
    parentNote:
      "Sit with your child for their first few sessions. You do not need a technical background: asking \"How do you know this answer is correct?\" and \"Did you share anything personal?\" is a good start.",
    faqs: [
      {
        question: "Does a Class 8 student need to know coding before joining?",
        answer: "No. The course starts with basic ideas and uses everyday examples. Students can describe a project in plain English.",
      },
      {
        question: "Can my Class 8 child use ChatGPT?",
        answer: "OpenAI's terms say ChatGPT users must be at least 13, and anyone under 18 needs a parent's or guardian's permission. Check the age rules of each tool before your child uses it, and stay nearby while they practise.",
      },
      {
        question: "Which course do Class 8 students join?",
        answer: "Class 8 students join the 8-day live online AI Explorers program for Classes 6 to 12. The activities on this page are suggestions for practising at home together.",
      },
    ],
  },
  9: {
    summary: "Learn to write clear prompts, check AI answers, and use AI for revision and a first project.",
    description:
      "A parent's guide to a live online AI course for Class 9 students. Clear prompts, fact-checking, honest revision and a first project. Book a free live session.",
    intro:
      "Class 9 is when many students start using AI more independently for homework and projects. A useful AI course helps your child write better prompts, spot mistakes and explain their own work, rather than copy an answer they do not understand.",
    focus: [
      { title: "Write clear prompts", text: "Say what the topic is, what kind of help is needed, how much detail to give, and who the explanation is for." },
      { title: "Check answers before using them", text: "Compare dates, numbers, names and explanations with the textbook, class notes or a teacher's guidance." },
      { title: "Revise without cheating", text: "Use AI to create a practice quiz or give hints, then answer in the student's own words." },
      { title: "Build and improve a first project", text: "Describe a small project in plain English, test the result, and explain what should change." },
    ],
    activityTitle: "Try this together: turn a copied request into a revision quiz",
    activity: [
      "Choose one chapter from your child's textbook and have them try a question first.",
      "With your permission, and only with a tool allowed for your child's age, ask: \"Make three practice questions about this science topic for a Class 9 student. Give hints, not answers.\"",
      "Ask your child to answer the questions and check each one against the textbook.",
    ],
    parentNote:
      "Agree on a simple homework rule: your child tries first, tells the teacher when AI helped, and submits work they can explain. School rules always come first.",
    faqs: [
      {
        question: "Will an AI course distract a Class 9 student from schoolwork?",
        answer: "The course teaches students to use AI as a study helper: asking for explanations, hints and practice questions, then checking the result. The free live session lets you see the teaching style before deciding.",
      },
      {
        question: "What if my child in Class 9 has never used AI for a project?",
        answer: "That is fine. No coding background is needed. The free AI Basics course is an optional starting point before the live course.",
      },
      {
        question: "Is there a separate Class 9 course?",
        answer: "Class 9 students join the 8-day live online AI Explorers program for Classes 6 to 12. The activities on this page suggest how a Class 9 student and parent can practise at home.",
      },
    ],
  },
  10: {
    summary: "Plan sensible revision, verify AI-generated information, and use AI honestly during the board exam year.",
    description:
      "A parent's guide to a live online AI course for Class 10 students. Honest board exam revision, fact-checking and safe AI use. Try a free live session first.",
    intro:
      "In Class 10, time and exam honesty matter. Parents often want to know whether AI will help with revision or become a shortcut to copying. Verlin Labs teaches students to use AI for hints and practice while relying on their textbooks and teachers.",
    focus: [
      { title: "Plan revision with the syllabus", text: "Use AI to make a study plan or practice quiz from a list of chapters, without sharing personal details." },
      { title: "Verify every important answer", text: "Check explanations, formulas and worked solutions against textbooks and notes, especially when an AI answer sounds confident." },
      { title: "Keep school and project work honest", text: "Follow the school's and board's rules, disclose AI help, and write final answers in the student's own words." },
      { title: "Explain a small project", text: "Practise describing, testing and improving a simple project, and explaining the choices behind it." },
    ],
    activityTitle: "Try this together: find the mistake",
    activity: [
      "Ask your child to choose a topic they are revising and explain it to you without AI.",
      "If they use an age-appropriate AI tool with your permission, compare an AI explanation with the textbook chapter.",
      "Note anything missing, unclear or wrong, and ask your child to rewrite the explanation in their own words.",
    ],
    parentNote:
      "During exam preparation, put the immediate school workload first. The free live session is a way to see whether the course fits your child's schedule before joining. AI should not be used during tests or exams unless the school explicitly permits it.",
    faqs: [
      {
        question: "Should a Class 10 student start an AI course in the board exam year?",
        answer: "That depends on your child's schedule and interests. Start with the free live session or the free AI Basics course, and decide together whether there is enough time alongside revision.",
      },
      {
        question: "Can AI replace the textbook for board exam preparation?",
        answer: "No. AI can make mistakes. Use it for hints and practice, and check what it says against the textbook, class notes and the teacher's instructions.",
      },
      {
        question: "Is the Class 10 course separate from the other classes?",
        answer: "Class 10 students join the 8-day live online AI Explorers program for Classes 6 to 12. This page offers suggestions for using AI during the Class 10 year.",
      },
    ],
  },
};

const CLASSES: ClassNumber[] = [8, 9, 10];
const linkClass = "font-medium text-teal hover:underline";

export function classGuideMetadata(grade: ClassNumber) {
  const data = GUIDES[grade];
  return createMetadata({
    title: `AI Course for Class ${grade} Students: A Parent's Guide | Verlin Labs`,
    description: data.description,
    keywords: [
      `AI course for Class ${grade} students`,
      `AI classes for Class ${grade}`,
      `online AI course Class ${grade}`,
    ],
    path: `/ai-course-for-class-${grade}`,
    absoluteTitle: true,
  });
}

export function ClassGuideLinks({ exclude }: { exclude?: ClassNumber }) {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {CLASSES.filter((grade) => grade !== exclude).map((grade) => (
        <Link
          key={grade}
          href={`/ai-course-for-class-${grade}`}
          className="block rounded-xl border border-border bg-background p-5 hover:border-accent-teal"
        >
          <span className="font-semibold text-foreground">AI course for Class {grade}</span>
          <span className="mt-1 block text-sm leading-relaxed text-text-secondary">{GUIDES[grade].summary}</span>
        </Link>
      ))}
    </div>
  );
}

export function ClassGuidePage({ grade }: { grade: ClassNumber }) {
  const data = GUIDES[grade];
  const path = `/ai-course-for-class-${grade}`;
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Courses", href: "/courses" },
    { label: `AI course for Class ${grade}` },
  ];
  const faqs = [
    ...data.faqs,
    {
      question: `How can Class ${grade} families try Verlin Labs before paying?`,
      answer:
        "Students and parents can book a free 2-hour live online session. Verlin Labs runs online classes for families in Pune, Ahmedabad, Jaipur and elsewhere, and parents are welcome to join.",
    },
  ];

  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbs} currentPath={path} />
      <FaqPageJsonLd items={faqs} path={path} />
      <PageHeader
        breadcrumbs={breadcrumbs}
        eyebrow={`For parents of Class ${grade} students`}
        title={`AI Course for Class ${grade} Students`}
        subtitle={data.summary}
        compact
      />
      <section className="pb-16 md:pb-24">
        <div className="mx-auto max-w-4xl space-y-10 px-4 md:px-8">
          <div>
            <p className="text-lg leading-relaxed text-text-secondary">{data.intro}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/free-session" size="lg" variant="cta">Book a free live session</ButtonLink>
              <ButtonLink href="/courses/students" size="lg" variant="secondary">See the live student course</ButtonLink>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-foreground">What to focus on in Class {grade}</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {data.focus.map((item) => (
                <div key={item.title} className="rounded-xl border border-border bg-muted/20 p-5">
                  <h3 className="font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-border p-5 sm:p-6">
            <h2 className="text-xl font-semibold text-foreground sm:text-2xl">{data.activityTitle}</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 leading-relaxed text-text-secondary">
              {data.activity.map((step) => <li key={step}>{step}</li>)}
            </ol>
            <h3 className="mt-6 font-semibold text-foreground">A note for parents</h3>
            <p className="mt-2 leading-relaxed text-text-secondary">{data.parentNote}</p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-foreground">Free lessons and guides for your family</h2>
            <ul className="mt-4 list-disc space-y-3 pl-5 text-text-secondary">
              <li><Link href="/free-course" className={linkClass}>Free AI Basics course for Classes 6–12</Link></li>
              <li><Link href="/free-course/study-smarter-with-ai" className={linkClass}>Study smarter with AI</Link>: use AI for hints and practice.</li>
              <li><Link href="/blog/ai-projects-for-students" className={linkClass}>AI projects for students</Link>: ideas for a first project.</li>
              <li><Link href="/resources/ai-safety-checklist-for-parents" className={linkClass}>AI safety checklist for parents</Link></li>
              {grade === 8 ? (
                <li><Link href="/blog/ai-course-for-class-8-students-parents-guide" className={linkClass}>Read the detailed parent guide to choosing a Class 8 AI course</Link></li>
              ) : null}
              <li><Link href="/blog/free-ai-lessons-for-kids-this-week" className={linkClass}>Free AI lessons for kids this week</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-foreground">Questions from Class {grade} parents</h2>
            <div className="mt-5 space-y-3">
              {faqs.map((faq) => (
                <details key={faq.question} className="rounded-xl border border-border bg-muted/20 px-5 py-4">
                  <summary className="cursor-pointer font-medium text-foreground">{faq.question}</summary>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>

          <div>
            <h2 className="mb-4 text-2xl font-semibold text-foreground">AI courses for other classes</h2>
            <ClassGuideLinks exclude={grade} />
            <p className="mt-5 text-sm leading-relaxed text-text-secondary">
              More information: <Link href="/for-parents" className={linkClass}>Parent hub</Link>
              {" · "}<Link href="/safeguarding" className={linkClass}>Safeguarding</Link>
              {" · "}<Link href="/ai-classes-pune" className={linkClass}>Pune</Link>
              {" · "}<Link href="/ai-classes-ahmedabad" className={linkClass}>Ahmedabad</Link>
              {" · "}<Link href="/ai-classes-jaipur" className={linkClass}>Jaipur</Link>
            </p>
          </div>

          <div className="rounded-2xl border border-accent-teal/20 bg-accent-teal/5 p-5 sm:p-6">
            <h2 className="text-xl font-semibold text-foreground">See if Verlin Labs is right for your child</h2>
            <p className="mt-2 mb-5 leading-relaxed text-text-secondary">
              Join a free live session together and ask your questions before deciding.
            </p>
            <ButtonLink href="/free-session" size="lg" variant="cta">Book a free live session</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}

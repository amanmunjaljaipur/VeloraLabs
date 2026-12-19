/**
 * FREE COURSE DATA - the single place to edit the "AI Basics for Classes 6-10" mini course.
 *
 * 1. To add a YouTube video to a lesson: paste its URL into FREE_COURSE_VIDEO_URLS below
 *    (any youtube.com/watch, youtu.be, /shorts or /embed link works). Leave "" to show
 *    "Video coming soon". No other code change is needed - just commit and deploy.
 * 2. To edit lesson text, activities, worksheets or quick-check questions, edit the lesson
 *    objects further down. Plain text only (no HTML). Use ` - ` rather than long dashes.
 * 3. Markdown copies of the lessons live in the marketing brief folder
 *    (/workspace/verlin-labs-marketing-brief/free-course/) and are generated from this file by
 *    `npx tsx scripts/export-free-course-md.ts`.
 */

/** Paste YouTube links here, keyed by lesson slug. "" = video coming soon. */
export const FREE_COURSE_VIDEO_URLS: Record<string, string> = {
  "what-is-ai": "https://www.youtube.com/watch?v=GTx7eL-7OOs",
  "how-machines-learn": "https://www.youtube.com/watch?v=QHxqhX4Cm1k",
  "how-chatbots-predict-words": "https://www.youtube.com/watch?v=zO7mF-3Pspw",
  "prompting-is-clear-thinking": "https://www.youtube.com/watch?v=_mG9rhGkhwI",
  "when-ai-is-wrong": "https://www.youtube.com/watch?v=FuX7pZqtlgM",
  "using-ai-safely-and-honestly": "https://www.youtube.com/watch?v=rUZQcAUst_k",
  "vibe-coding-for-kids": "https://www.youtube.com/watch?v=NTXbDsYuc-Y",
  "study-smarter-with-ai": "https://www.youtube.com/watch?v=ruKLxycqb3E",
};

export const FREE_COURSE_SLUG = "free-course";
export const FREE_COURSE_PATH = "/free-course";
/** Existing booking flow for the free 2-hour live session. */
export const FREE_SESSION_BOOKING_HREF = "/free-session#book";
export const SCHOOLS_HREF = "/schools";

export interface LessonSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: { title: string; text: string };
}

export interface QuickCheck {
  question: string;
  options: string[];
  /** Index into options of the right answer. */
  answer: number;
  explanation: string;
}

export interface FreeCourseLesson {
  slug: string;
  number: number;
  title: string;
  /** Short title for cards and navigation. */
  shortTitle: string;
  /** <title> for search results (the site name is appended automatically). */
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  /** Reading time in minutes. */
  minutes: number;
  /** The one mental model this lesson teaches. */
  model: string;
  summary: string;
  objectives: string[];
  sections: LessonSection[];
  takeaway: string;
  activity: {
    title: string;
    minutes: number;
    materials: string[];
    steps: string[];
    reflect: string;
  };
  worksheet: {
    title: string;
    prompts: string[];
  };
  quickCheck: QuickCheck[];
}

export const FREE_COURSE = {
  title: "AI Basics for Classes 6–10",
  metaTitle: "Free AI Course for School Students in India (Classes 6–10)",
  metaDescription:
    "A free AI course for school students in India: 8 short lessons on how AI works, ChatGPT, prompting, fact-checking, safe use, a first vibe-coding project and studying smarter - with activities and quick checks.",
  keywords: [
    "free AI course for school students India",
    "AI classes for kids online",
    "AI for Class 6 to 10",
    "learn AI for kids free",
    "AI basics for students",
    "how does ChatGPT work for kids",
    "AI literacy for school students",
    "Verlin Labs free course",
  ],
  subtitle:
    "Eight short, plain-language lessons that explain how AI really works - with simple mental models, a hands-on activity in every lesson, and no coding knowledge needed.",
  audience: "Students in Classes 6–10 (about ages 11–16), parents and teachers",
  lessonMinutes: "5–7 minute read per lesson, plus a 10–15 minute activity",
  faqs: [
    {
      question: "Is this AI course really free?",
      answer:
        "Yes. All eight lessons, the activities, worksheets and quick-check questions are free to read on this site. You do not need to pay or create an account.",
    },
    {
      question: "Which classes is it for?",
      answer:
        "It is written for students in Classes 6–10, roughly ages 11–16. Younger students can follow along with a parent or teacher, and older students can use it as a clear starting point before going deeper.",
    },
    {
      question: "Do students need to know coding or maths?",
      answer:
        "No. The course explains AI with everyday examples from school life, such as cricket, the school bus and exam revision. There is no code to learn - even the mini-app project in Lesson 7 uses plain-English instructions. Most activities use pen, paper and a friend.",
    },
    {
      question: "Do students need a laptop or an AI app?",
      answer:
        "No. Most activities are offline. Where an activity suggests trying a chatbot, it is optional and should be done with a parent or teacher nearby, following the age rules of the tool.",
    },
    {
      question: "How is this different from a list of AI tools?",
      answer:
        "Tools change every few months. This course teaches mental models - simple ways of thinking about how AI works - so students can judge any new AI tool for themselves.",
    },
    {
      question: "What should we do after finishing the lessons?",
      answer:
        "Book the free 2-hour live session with Verlin Labs. Students and parents meet the trainer, try a guided exercise and ask questions. Schools can also enquire about AI workshops.",
    },
  ],
} as const;

export const FREE_COURSE_LESSONS: FreeCourseLesson[] = [
  {
    slug: "what-is-ai",
    number: 1,
    title: "What AI Really Is: A Pattern-Finding Machine",
    shortTitle: "What AI really is",
    metaTitle: "What Is AI? A Simple Explanation for Class 6–10 Students",
    metaDescription:
      "What is AI, really? A plain-language lesson for school students: AI is a pattern-finding machine, not a thinking brain. Free activity and quick-check questions.",
    keywords: [
      "what is AI for kids",
      "what is artificial intelligence for class 6",
      "AI explained for school students",
      "free AI lesson for students India",
    ],
    minutes: 6,
    model: "AI is a pattern finder, not a thinker",
    summary:
      "Meet the one idea that explains almost everything about AI: it finds patterns in lots of examples, then uses them to make a good guess.",
    objectives: [
      "Explain AI as a machine that finds patterns in examples",
      "Tell the difference between a rule someone wrote and a pattern a machine learned",
      "Spot where pattern-finding AI is already part of daily life",
    ],
    sections: [
      {
        heading: "Start with something you already do",
        paragraphs: [
          `You can usually tell who wrote a note just by looking at the handwriting. Nobody gave you a rulebook for your best friend's handwriting. You have simply seen it many times, and your brain picked up the pattern: the tall letters, the slanted lines, the way the "g" curls.`,
          `A cricket fan does the same thing. After watching hundreds of balls, a fan can often feel that a yorker is coming from the way the bowler runs in. Nobody wrote that down as a formula. It is a pattern learned from examples.`,
          `That is the core of this whole course. Today's AI is a machine that finds patterns in a huge number of examples, and then uses those patterns to make a guess about something new.`,
        ],
      },
      {
        heading: "The three-step recipe",
        paragraphs: [
          `Almost every AI system you will meet follows the same three steps:`,
        ],
        bullets: [
          `Examples in: the machine is shown a very large number of examples (photos, sentences, songs, maps, marks).`,
          `Pattern found: it looks for what the examples have in common and builds a pattern it can reuse.`,
          `Guess out: when you give it something new, it uses the pattern to make its best guess.`,
        ],
        callout: {
          title: "Mental model: pattern finder, not thinker",
          text: "When you hear 'AI', picture a very fast pattern finder. It is excellent at spotting patterns. It does not know or feel things the way you do.",
        },
      },
      {
        heading: "Rules versus patterns",
        paragraphs: [
          `Not everything on a phone or computer is AI. A calculator follows rules that a person wrote exactly: two plus two is always four. The school bell system follows a rule too: ring at 8:00, ring at 8:45.`,
          `AI is different because nobody writes every rule. Think about recognising a dog in a photo. Try writing exact rules for it: "four legs, a tail, pointy ears". But some dogs have floppy ears, and a fox also has four legs and a tail. It becomes impossible. So instead the machine is shown thousands of dog photos and not-dog photos and finds the patterns by itself.`,
        ],
      },
      {
        heading: "Where you already meet pattern finders",
        paragraphs: [
          `Pattern-finding AI is already around you, even if nobody calls it AI:`,
        ],
        bullets: [
          `The keyboard on a phone suggesting the next word as you type.`,
          `A map app guessing how long the trip will take, based on patterns in earlier trips.`,
          `A video app suggesting what to watch next, based on patterns in what people watched.`,
          `A spam filter spotting messages that look like earlier spam.`,
          `Voice assistants turning your spoken words into text.`,
        ],
      },
      {
        heading: "What AI is not",
        paragraphs: [
          `Because AI can write a paragraph or draw a picture, it is easy to think it is a little brain inside the computer. It is not. It does not have feelings, it does not "want" anything, and it does not understand the world the way you do when you smell rain or feel nervous before an exam. It is very good at patterns, and that is both its power and its limit.`,
          `Keeping this picture in your mind will help you in every lesson that follows. Whenever AI does something surprising, ask: what pattern could it have learned from examples?`,
        ],
      },
    ],
    takeaway:
      "AI = examples in, pattern found, guess out. It is a powerful pattern finder, not a thinking brain.",
    activity: {
      title: "Pattern hunt: rule or learned pattern?",
      minutes: 12,
      materials: ["Pen and paper", "A friend, sibling or parent (optional)"],
      steps: [
        `Write down 6 things your phone, school or home "just seems to know". For example: the next word your keyboard suggests, the bell timing, how your mother knows when you are hiding something.`,
        `Next to each one, write R if it is a rule someone wrote exactly, or P if it is a pattern learned from many examples.`,
        `Pick one P from your list. Write down what the examples might be and what the guess is.`,
        `Compare lists with a friend. Did you disagree on any? Discuss why. (Some are a mix of both - that is fine.)`,
      ],
      reflect:
        "Which one surprised you most: a thing you thought was clever but is just a rule, or a thing that is secretly a pattern guess?",
    },
    worksheet: {
      title: "Lesson 1 worksheet: pattern hunt",
      prompts: [
        "My 6 things, each marked R (rule) or P (learned pattern):",
        "For one P: the examples it learned from were ______, and the guess it makes is ______.",
        "In my own words, AI is a machine that ______.",
        "One thing a pattern finder cannot truly do, even if it looks like it can: ______.",
      ],
    },
    quickCheck: [
      {
        question: "Which sentence describes today's AI best?",
        options: [
          "A small brain that understands things like a person",
          "A machine that finds patterns in many examples and uses them to guess",
          "A list of rules written by a programmer for every situation",
        ],
        answer: 1,
        explanation:
          "AI learns patterns from examples and uses them to make guesses. It is not a brain, and nobody writes a rule for every situation.",
      },
      {
        question: "Which of these follows a fixed rule rather than a learned pattern?",
        options: [
          "A school bell ringing at 8:45 every day",
          "A phone keyboard suggesting your next word",
          "A map app estimating how long a trip will take",
        ],
        answer: 0,
        explanation:
          "A bell timer follows an exact rule someone set. The keyboard and the map app both use patterns learned from many earlier examples.",
      },
      {
        question: "Why is it hard to write exact rules for spotting a dog in a photo?",
        options: [
          "Because dogs are rare",
          "Because dogs look very different from each other, and other animals can look similar",
          "Because computers cannot see colours",
        ],
        answer: 1,
        explanation:
          "Dogs come in many shapes and a fox shares many features with them, so exact rules break easily. Learning from thousands of examples works better.",
      },
    ],
  },
  {
    slug: "how-machines-learn",
    number: 2,
    title: "How Machines Learn from Examples",
    shortTitle: "How machines learn",
    metaTitle: "How Do Machines Learn? A Simple Lesson for Students",
    metaDescription:
      "How do machines learn? A plain-language lesson for school students on training data, testing and why good examples matter. Free activity and quick-check questions.",
    keywords: [
      "how do machines learn for kids",
      "what is machine learning for class 8",
      "training data explained for students",
      "AI classes for kids online",
    ],
    minutes: 6,
    model: "Examples in, rule out - and the examples decide the quality",
    summary:
      "See how a machine goes from examples to a working pattern, and why the examples you choose decide whether it gets things right.",
    objectives: [
      "Describe training, testing and the idea of a model in simple words",
      "Explain why more varied examples usually give better results",
      "Understand that poor examples lead to poor guesses",
    ],
    sections: [
      {
        heading: "Learning the way you learned chai versus coffee",
        paragraphs: [
          `Think about how a young child learns to tell a samosa from a kachori. Nobody gives a lecture. Someone points and says "samosa", "kachori", "samosa" many times. After enough examples the child gets it right, even for a samosa they have never seen before.`,
          `Machine learning works the same way. Instead of writing rules, people show the machine many examples, each with the right answer attached. That answer is called a label.`,
        ],
      },
      {
        heading: "Training, model, testing",
        paragraphs: [
          `Three words explain most of how machines learn:`,
        ],
        bullets: [
          `Training: the machine looks at lots of labelled examples, again and again, and slowly adjusts itself so its guesses match the labels more often.`,
          `Model: what comes out at the end. The model is the learned pattern - the thing that can now make a guess about something new.`,
          `Testing: before trusting the model, people try it on new examples it has never seen, to check that it really learned the pattern and did not just memorise.`,
        ],
        callout: {
          title: "Mental model: examples in, rule out",
          text: "You give the machine examples. It gives you back a pattern. The pattern can only be as good as the examples it came from.",
        },
      },
      {
        heading: "Memorising is not learning",
        paragraphs: [
          `Imagine a student who memorises the answers to last year's paper but never understands the chapter. Give them a new question and they are stuck. Machines can make the same mistake. That is why testing uses examples the machine has not seen before. If it does well on new examples, it learned a real pattern.`,
        ],
      },
      {
        heading: "Why the examples matter so much",
        paragraphs: [
          `Suppose you want to teach a machine to recognise a cricket ball, and you only show it photos of a red ball on green grass. What happens when it sees a white ball in an indoor match, or a tennis ball in a gully? It may get confused, because the examples never showed those cases.`,
          `This is the most useful thing to remember: the machine learns exactly what is in its examples, including the gaps. More varied examples usually give better results. Narrow or one-sided examples give narrow or one-sided guesses.`,
        ],
        bullets: [
          `Few examples: easy to get fooled.`,
          `Varied examples: the pattern covers more real situations.`,
          `Wrongly labelled examples: the machine learns the wrong pattern, with full confidence.`,
        ],
      },
      {
        heading: "People are still in charge",
        paragraphs: [
          `People decide what examples to collect, what labels to use, and how to test. So when an AI system makes a mistake, the useful question is not "why is the computer silly?" but "what was missing or wrong in the examples it learned from?"`,
        ],
      },
    ],
    takeaway:
      "Machines learn by studying many labelled examples. The result is a model - and it is only as good, as varied and as fair as its examples.",
    activity: {
      title: "The secret rule game",
      minutes: 15,
      materials: ["10 small objects or picture cards (pens, coins, leaves, erasers, stones)", "A partner"],
      steps: [
        `Your partner secretly picks a sorting rule, such as "things that are blue" or "things shorter than a finger". They do not tell you.`,
        `They show you one object at a time and only say "yes" (fits the rule) or "no" (does not fit). You are the machine learning from labelled examples.`,
        `After each example, say what you think the pattern is. Count how many examples you needed before you were confident.`,
        `Now test yourself: your partner shows 3 new objects and you predict yes or no before they answer. How many did you get right?`,
        `Swap roles. This time the person choosing examples should show only very similar objects first. Notice how much longer it takes to find the real rule when the examples are narrow.`,
      ],
      reflect:
        "What kind of examples helped you learn the rule fastest? What happened when the examples were all alike?",
    },
    worksheet: {
      title: "Lesson 2 worksheet: secret rule game",
      prompts: [
        "Round 1 - examples I needed before I was confident: ______. My guess of the rule: ______. The real rule: ______.",
        "Test: out of 3 new objects I predicted ____ correctly.",
        "Round 2 (narrow examples) - examples I needed: ______.",
        "Training, model and testing in my own words: ______.",
        "One real-life place where a machine might learn the wrong pattern because of narrow examples: ______.",
      ],
    },
    quickCheck: [
      {
        question: "In machine learning, what is a model?",
        options: [
          "The pattern the machine learned, which it can use to make guesses",
          "A toy copy of a computer",
          "The person who writes the examples",
        ],
        answer: 0,
        explanation:
          "A model is what training produces: the learned pattern that can now be used on new examples.",
      },
      {
        question: "Why do people test a model on examples it has never seen?",
        options: [
          "To make training faster",
          "To check it learned a real pattern and did not just memorise",
          "To give it a rest",
        ],
        answer: 1,
        explanation:
          "New examples reveal whether the machine learned something general or only memorised the training examples.",
      },
      {
        question: "A machine is trained only on photos of a red cricket ball. What is the most likely problem?",
        options: [
          "It will refuse to look at any photo",
          "It may struggle with a white ball or a tennis ball because they were missing from its examples",
          "It will become better at football",
        ],
        answer: 1,
        explanation:
          "A model learns what its examples contain, including their gaps. Varied examples lead to better guesses.",
      },
    ],
  },
  {
    slug: "how-chatbots-predict-words",
    number: 3,
    title: "How Chatbots Like ChatGPT Predict Words",
    shortTitle: "How chatbots predict words",
    metaTitle: "How Does ChatGPT Work? A Simple Explanation for Students",
    metaDescription:
      "How does ChatGPT work? A simple lesson for school students: chatbots are super-powered autocomplete that predict the next word. Free activity and quick checks.",
    keywords: [
      "how does ChatGPT work for kids",
      "how do chatbots work for students",
      "ChatGPT explained for class 8",
      "AI classes for kids online",
    ],
    minutes: 7,
    model: "A chatbot is super-powered autocomplete",
    summary:
      "Chatbots feel like magic, but the core trick is simple: predict the next word, over and over. Understand that, and a lot of their strange behaviour makes sense.",
    objectives: [
      "Explain that a chatbot writes by predicting one likely word at a time",
      "Understand why a chatbot can sound confident and still be wrong",
      "Know why asking the same question twice can give different answers",
    ],
    sections: [
      {
        heading: "Finish the sentence",
        paragraphs: [
          `Complete these in your head: "Happy birthday to ___". "Twinkle twinkle little ___". "India won the toss and chose to ___".`,
          `You did not look anything up. You simply knew the most likely next word, because you have heard those sentences many times. That is a pattern, just like in Lesson 1.`,
        ],
      },
      {
        heading: "Your phone keyboard, but much bigger",
        paragraphs: [
          `When you type on your phone, it suggests the next word. A chatbot such as ChatGPT does something very similar, only on a vastly bigger scale. It has learned patterns from an enormous amount of written text, so it can predict what word is likely to come next after almost any sequence of words.`,
          `Here is the trick: it predicts one word (or a small piece of a word), adds it to the sentence, and then predicts the next one, using everything so far. Word by word, it builds a whole answer.`,
        ],
        callout: {
          title: "Mental model: super-powered autocomplete",
          text: "A chatbot does not look up a stored answer. It builds an answer by repeatedly asking: given everything so far, what word is most likely to come next?",
        },
      },
      {
        heading: "Why it sounds so sure of itself",
        paragraphs: [
          `The chatbot has learned how helpful, confident explanations usually sound. So it writes in that style whether or not the facts underneath are right. Smooth writing and correct facts are two different things. A student can also write a beautifully worded answer that is completely wrong.`,
          `We will look at this problem properly in Lesson 5. For now, remember: a chatbot is built to produce likely-sounding text, not to guarantee true text.`,
        ],
      },
      {
        heading: "Why you can get a different answer each time",
        paragraphs: [
          `After "India won the toss and chose to ___", the words "bat" and "bowl" are both likely. If the machine always picked only the single most likely word, every answer would sound dull and identical. So chatbots usually add a little controlled randomness and sometimes pick a likely word that is not number one.`,
          `That is why asking the same question twice can give two differently worded answers.`,
        ],
      },
      {
        heading: "Does it understand?",
        paragraphs: [
          `This is a question that even experts discuss. What we can say clearly is this: a chatbot's skill comes from patterns in text. It can explain photosynthesis well because there is a lot of good writing about photosynthesis. It cannot go outside, feel the sunlight on a leaf, or check its own answer against the real world unless it has been given tools to do that.`,
          `Treat it as a very well-read helper that sometimes guesses - useful, but not an authority.`,
        ],
        bullets: [
          `It is good at: explaining, summarising, rewording, brainstorming, giving examples.`,
          `Be careful with: exact facts, dates, numbers, quotes, and anything recent or very local.`,
        ],
      },
    ],
    takeaway:
      "A chatbot writes by predicting the next word again and again. That makes it fluent and helpful, but it can also make it fluently wrong.",
    activity: {
      title: "Autocomplete relay",
      minutes: 15,
      materials: ["Pen and paper", "2–4 players (family or classmates)"],
      steps: [
        `Write the start of a sentence on top of a page, such as "After school, I like to ...".`,
        `Pass the page around. Each player adds only ONE word that they think would most likely come next, then folds the page so the next player sees only the last word.`,
        `After 10 words, unfold and read the sentence. Does it make sense? Is it what any one person intended?`,
        `Now play again, but this time everyone must choose the most boring, most likely word. Compare the two sentences. Which is more predictable?`,
        `Finally, fill in the prediction table on the worksheet: for each sentence start, write your top 3 likely next words in order.`,
      ],
      reflect:
        "How did it feel to write only one word at a time without seeing the whole plan? How is that like, and unlike, how a chatbot writes?",
    },
    worksheet: {
      title: "Lesson 3 worksheet: predict the next word",
      prompts: [
        "Our relay sentence was: ______.",
        "Top 3 likely next words (most likely first) for: 'The monsoon rains made the school ground ______' → 1) ____ 2) ____ 3) ____",
        "Top 3 likely next words for: 'For lunch, I opened my tiffin and found ______' → 1) ____ 2) ____ 3) ____",
        "Why can a chatbot sound sure and still be wrong? ______",
        "Why might the same question get two different answers? ______",
      ],
    },
    quickCheck: [
      {
        question: "What is the core trick behind a chatbot's writing?",
        options: [
          "It copies a finished answer from a hidden notebook",
          "It predicts the next likely word, again and again",
          "It asks a human to write the answer",
        ],
        answer: 1,
        explanation:
          "Chatbots build answers one word (or word piece) at a time by predicting what is likely to come next.",
      },
      {
        question: "Why can a chatbot give a wrong answer in a confident, smooth style?",
        options: [
          "It has learned how confident answers usually sound, which is not the same as being correct",
          "It is trying to trick you",
          "Smooth writing is always correct",
        ],
        answer: 0,
        explanation:
          "Fluent style and true facts are different things. The chatbot is built to produce likely-sounding text.",
      },
      {
        question: "Why might you get two different answers to the same question?",
        options: [
          "Chatbots add a little randomness when picking among likely words",
          "The chatbot forgot the question",
          "The internet changed in between",
        ],
        answer: 0,
        explanation:
          "Several next words can be likely, and chatbots often pick among them with a little randomness.",
      },
    ],
  },
  {
    slug: "prompting-is-clear-thinking",
    number: 4,
    title: "Prompting Is Clear Thinking",
    shortTitle: "Prompting as clear thinking",
    metaTitle: "How to Write a Good AI Prompt: A Lesson for School Students",
    metaDescription:
      "Learn prompting as clear thinking: a simple four-question method that helps school students write better prompts and get better AI answers. Free activity included.",
    keywords: [
      "how to write a good prompt for students",
      "prompt writing for kids",
      "prompt engineering for school students",
      "AI classes for kids online",
    ],
    minutes: 6,
    model: "A good prompt is a clear brief",
    summary:
      "A prompt is just the instructions you give an AI. Learn four simple questions that turn a vague request into a clear one - a skill that helps with people, too.",
    objectives: [
      "Say what a prompt is and why vague prompts give vague answers",
      "Use the four-question Clear Brief to improve a prompt",
      "Understand that you stay responsible for thinking, even when AI helps",
    ],
    sections: [
      {
        heading: "Vague in, vague out",
        paragraphs: [
          `Imagine you walk into a stationery shop and say, "Give me something for school." The shopkeeper will have to guess. You might get a pencil when you wanted a geometry box.`,
          `A prompt is simply the message you give an AI. Since the AI predicts a likely answer from what you wrote, a vague prompt leads to a generic, average answer. A clear prompt leads to a more useful one.`,
        ],
      },
      {
        heading: "The Clear Brief: four questions",
        paragraphs: [
          `Before you type, answer these four questions in your own head or on paper:`,
        ],
        bullets: [
          `Who is this for? (For example: "a Class 7 student who has just started the topic".)`,
          `What exactly do I need? (An explanation, 5 practice questions, a summary, a comparison?)`,
          `What do I already know or have? (Share your notes, your attempt, or where you got stuck.)`,
          `What should the answer look like? (Short or long, simple words, a table, a step-by-step list?)`,
        ],
        callout: {
          title: "Mental model: a prompt is a clear brief",
          text: "If you cannot explain what you want to a friend, an AI cannot guess it either. The hard part of prompting is the thinking, not the typing.",
        },
      },
      {
        heading: "A makeover example",
        paragraphs: [
          `Weak prompt: "Tell me about the water cycle."`,
          `Better prompt: "I am in Class 6 and studying the water cycle for a test. Explain it in simple words using the example of water drying from a puddle after the monsoon. Then give me 3 questions to check if I understood, and wait for my answers before telling me if they are right."`,
          `Look at what the second prompt did. It said who it is for, what is needed, what the student already has (a test and a topic), and what the answer should look like. It also kept the student thinking, instead of just handing over finished answers.`,
        ],
      },
      {
        heading: "Talk back: prompting is a conversation",
        paragraphs: [
          `The first answer is a draft, not the final word. You can ask the AI to explain more simply, give another example, or point out which part you should double-check. You can even ask it to quiz you or to ask you questions before it answers.`,
          `Good prompting is a loop: ask clearly, read carefully, then adjust. Reading carefully matters, because of what you learn in Lesson 5.`,
        ],
      },
      {
        heading: "Keep your own thinking switched on",
        paragraphs: [
          `The best use of AI for study is to help you think, not to think for you. Try to attempt the question yourself first, then use the AI to check your approach, explain where you went wrong, or give you more practice. You learn far more that way - and exams do not allow chatbots.`,
        ],
      },
    ],
    takeaway:
      "Good prompts come from clear thinking: who it is for, what you need, what you already know, and how the answer should look.",
    activity: {
      title: "Prompt makeover - and the classmate test",
      minutes: 15,
      materials: ["Pen and paper", "A classmate, sibling or parent"],
      steps: [
        `Take the three weak prompts on the worksheet. For each, answer the four Clear Brief questions.`,
        `Rewrite each prompt in one or two sentences using your answers.`,
        `The classmate test: hand your rewritten prompt to a friend and ask them to act as the AI by writing a short answer. Is what they wrote close to what you wanted? If not, which of the four questions was missing?`,
        `Rewrite the prompt once more and see if the second answer gets closer.`,
        `Optional, with a parent or teacher nearby: if you use an AI tool that is suitable for your age, try one of your best prompts and compare the answer with your classmate's.`,
      ],
      reflect:
        "Which of the four questions did you forget most often? How could you remember it next time?",
    },
    worksheet: {
      title: "Lesson 4 worksheet: prompt makeover",
      prompts: [
        "Weak prompt A: 'Explain fractions.' → Who for? ____ What I need? ____ What I know? ____ Answer shape? ____ Better prompt: ______",
        "Weak prompt B: 'Help me with my essay.' → Who for? ____ What I need? ____ What I know? ____ Answer shape? ____ Better prompt: ______",
        "Weak prompt C: 'Give me notes on the Mughal Empire.' → Who for? ____ What I need? ____ What I know? ____ Answer shape? ____ Better prompt: ______",
        "Classmate test result - was the answer close to what I wanted? ______ What was missing? ______",
      ],
    },
    quickCheck: [
      {
        question: "Why do vague prompts usually give weak answers?",
        options: [
          "The AI has to guess what you mean, so it gives a generic average answer",
          "AI cannot read long messages",
          "Vague prompts break the computer",
        ],
        answer: 0,
        explanation:
          "The AI predicts a likely answer from what you wrote. Less detail means a more generic result.",
      },
      {
        question: "Which is NOT one of the four Clear Brief questions?",
        options: [
          "What should the answer look like?",
          "Who is this for?",
          "Which AI app has the most users?",
        ],
        answer: 2,
        explanation:
          "The four questions are: who it is for, what you need, what you already know, and what the answer should look like.",
      },
      {
        question: "What is a smart way to use AI for homework help?",
        options: [
          "Copy its answer straight into your notebook",
          "Try the question yourself first, then use AI to check and explain",
          "Never think about the question at all",
        ],
        answer: 1,
        explanation:
          "Attempting the question first keeps your own thinking switched on, and you learn more from the explanation afterwards.",
      },
    ],
  },
  {
    slug: "when-ai-is-wrong",
    number: 5,
    title: "When AI Is Wrong: Hallucinations, Bias and Checking Facts",
    shortTitle: "When AI is wrong",
    metaTitle: "AI Hallucinations and Bias Explained for School Students",
    metaDescription:
      "Why does AI make mistakes? A student-friendly lesson on AI hallucinations, bias and a simple 3-step fact-check: Source, Sense, Second opinion. Free activity.",
    keywords: [
      "AI hallucination explained for kids",
      "AI bias for school students",
      "how to fact check AI answers",
      "AI safety for students India",
    ],
    minutes: 7,
    model: "Confident is not the same as correct",
    summary:
      "AI can be wrong in two important ways: it can make things up, and it can be unfair. Learn why - and a simple three-step habit for checking what it tells you.",
    objectives: [
      "Explain what a hallucination is and why chatbots produce them",
      "Describe how biased or one-sided examples can lead to unfair results",
      "Use the 3S check - Source, Sense, Second opinion - on an AI answer",
    ],
    sections: [
      {
        heading: "The made-up answer",
        paragraphs: [
          `In Lesson 3 you learned that a chatbot predicts likely words. Now think about what that means when it does not know the answer. It does not stay silent. It keeps predicting words that sound right, and sometimes it produces a fact, a book name, a quote or a website that does not exist.`,
          `This is called a hallucination. The chatbot is not lying on purpose, because it has no plan to deceive. It is producing text that fits the pattern of a good answer, whether or not there is a true answer behind it.`,
        ],
        callout: {
          title: "Mental model: confident is not correct",
          text: "How sure an AI sounds tells you nothing about whether it is right. Always treat an AI answer as a draft to be checked.",
        },
      },
      {
        heading: "Where mistakes hide",
        paragraphs: [
          `AI answers are most likely to go wrong in these places:`,
        ],
        bullets: [
          `Exact numbers, dates, names and spellings.`,
          `Quotes, book titles, web links and "sources" it names.`,
          `Maths with many steps, where one small slip spoils everything after it.`,
          `Very recent news, or very local things such as your own school or neighbourhood.`,
        ],
      },
      {
        heading: "Bias: when the examples are lopsided",
        paragraphs: [
          `Remember Lesson 2: a machine learns exactly what is in its examples. If the examples are lopsided, the guesses can be lopsided too.`,
          `For example, if most pictures labelled "doctor" that a machine saw showed men, it may wrongly learn that doctors are men. If a voice assistant mostly learned from one way of speaking, it may understand other accents less well. A chatbot often works better in languages that have a lot of written text online than in languages that have less.`,
          `This is called bias. The machine is not being unkind on purpose. It is repeating the patterns it was shown. That is why people must test AI on many kinds of examples and why you should be thoughtful when an answer sounds unfair or stereotyped.`,
        ],
      },
      {
        heading: "The 3S check",
        paragraphs: [
          `You do not need to distrust everything. You just need a habit. When an AI answer matters - for homework, a project, or anything you will share - run the 3S check:`,
        ],
        bullets: [
          `Source: find the same fact in a trusted source, such as your textbook, your teacher, or the official website of an organisation. If the AI names a source, check that it really exists.`,
          `Sense: does it make sense? Are the numbers sensible? Does it match what you already know? Does anything sound too perfect?`,
          `Second opinion: ask a second reliable person or source. If two good sources disagree with the AI, trust the sources.`,
        ],
      },
      {
        heading: "Being wrong is normal - not noticing is the problem",
        paragraphs: [
          `Every tool makes mistakes, and so do people, textbooks and teachers. The skill we want is simple: notice, check, correct. Students who build this habit become far better at using AI than students who just copy.`,
        ],
      },
    ],
    takeaway:
      "AI can make things up and can be unfair. Use the 3S check - Source, Sense, Second opinion - before you trust an answer that matters.",
    activity: {
      title: "Fact-check detective",
      minutes: 15,
      materials: ["Your textbook or an atlas", "Pen and paper", "A parent or teacher to ask for a second opinion"],
      steps: [
        `Imagine a chatbot gave these five answers. On the worksheet, mark each one as True, False or Cannot tell.`,
        `Use the 3S check on each one: look in your textbook, atlas or science notes (Source), think whether it makes sense (Sense), and ask an adult if you are unsure (Second opinion).`,
        `For the answers you marked False, write the corrected version.`,
        `Statement 4 is a trick - it was invented for this lesson, so you will not find any trace of it. What did you do when you could not find a source? That is the correct behaviour: if you cannot check it, do not trust it.`,
        `Check your answers with the key at the bottom of the worksheet.`,
      ],
      reflect:
        "Which statement was hardest to check, and which of the 3S helped you most?",
    },
    worksheet: {
      title: "Lesson 5 worksheet: fact-check detective",
      prompts: [
        "1. 'Mount Everest is the highest mountain in India.' → True / False / Cannot tell. Correct version: ______",
        "2. 'The capital of Maharashtra is Pune.' → True / False / Cannot tell. Correct version: ______",
        "3. 'At normal sea-level air pressure, water boils at 100 degrees Celsius.' → True / False / Cannot tell. Correct version: ______",
        "4. 'The famous book The Secret Rivers of Sahyadri, written by a scientist in 2015, explains how monsoon clouds form.' → True / False / Cannot tell. What I did when I could not find it: ______",
        "5. 'Photosynthesis mainly takes place in the roots of a plant.' → True / False / Cannot tell. Correct version: ______",
        "My 3S check in one line: Source - ____ Sense - ____ Second opinion - ____",
        "ANSWER KEY (read last): 1 False - Everest is on the Nepal-China (Tibet) border; Kangchenjunga is the highest peak in India. 2 False - the capital is Mumbai. 3 True. 4 Cannot tell - invented for this lesson; if you cannot verify it, do not trust it. 5 False - photosynthesis mainly happens in the leaves.",
      ],
    },
    quickCheck: [
      {
        question: "What is a hallucination in AI?",
        options: [
          "When a chatbot produces a fact or source that sounds real but is made up",
          "When a computer switches itself off",
          "When a chatbot refuses to answer",
        ],
        answer: 0,
        explanation:
          "A hallucination is made-up content that fits the pattern of a good answer. The chatbot is not lying on purpose; it is predicting likely words.",
      },
      {
        question: "Why can AI results be biased?",
        options: [
          "Because the examples it learned from can be lopsided or leave some groups out",
          "Because computers have favourite colours",
          "Because it is always trying to be unfair",
        ],
        answer: 0,
        explanation:
          "A machine learns what is in its examples. One-sided examples can lead to one-sided guesses.",
      },
      {
        question: "What do the three S's in the 3S check stand for?",
        options: [
          "Search, Send, Share",
          "Source, Sense, Second opinion",
          "Speed, Size, Style",
        ],
        answer: 1,
        explanation:
          "Source, Sense, Second opinion: check a trusted source, ask whether it makes sense, and get a second reliable view.",
      },
    ],
  },
  {
    slug: "using-ai-safely-and-honestly",
    number: 6,
    title: "Using AI Safely and Honestly for School (Plus a Mini Project)",
    shortTitle: "Safe and honest AI use",
    metaTitle: "AI Safety for Students: Using AI Honestly for School Work",
    metaDescription:
      "How can school students use AI safely and honestly? Privacy rules, a Think-Ask-Check-Tell habit, and a mini project to finish the free course. Free for Classes 6–10.",
    keywords: [
      "AI safety for school students",
      "using ChatGPT for homework honestly",
      "AI rules for students India",
      "AI for kids safety tips for parents",
    ],
    minutes: 7,
    model: "AI is a study partner, not a substitute",
    summary:
      "Four habits for using AI safely and honestly - and a mini project that puts everything you have learned so far to work.",
    objectives: [
      "Know what personal information should never be shared with an AI tool",
      "Use AI in a way that follows school rules and keeps your own learning real",
      "Complete a mini project that applies Lessons 1 to 6",
    ],
    sections: [
      {
        heading: "Four habits: Think, Ask, Check, Tell",
        paragraphs: [
          `You now know that AI is a pattern finder, that it learns from examples, that chatbots predict words, that clear prompts help, and that answers must be checked. Put it together in four habits:`,
        ],
        bullets: [
          `Think first: try the question yourself before asking AI.`,
          `Ask clearly: use the Clear Brief from Lesson 4.`,
          `Check always: use the 3S check from Lesson 5.`,
          `Tell honestly: say when and how you used AI.`,
        ],
        callout: {
          title: "Mental model: a study partner, not a substitute",
          text: "A good study partner explains, quizzes and checks your work - but you still do the learning. If AI does all the thinking, you are not learning, and the marks are not really yours.",
        },
      },
      {
        heading: "Keep your private life private",
        paragraphs: [
          `Anything you type into an online tool may be stored or seen by others, so treat it like writing on a public notice board. A simple rule: do not share personal details with an AI tool.`,
        ],
        bullets: [
          `Never share your full name together with your school, class, home address or phone number.`,
          `Never share passwords, OTPs, bank or ID details such as Aadhaar numbers.`,
          `Do not upload photos of yourself, your friends or your family.`,
          `Do not share private messages or things a friend told you in confidence.`,
        ],
      },
      {
        heading: "Follow the rules - of the tool and of your school",
        paragraphs: [
          `Many AI tools set a minimum age, often 13, and some require permission from a parent or guardian for users under 18. Read the rules of any tool, and ask a parent or teacher before you use one. Your school may also have its own rules about when AI can be used. Follow them - they exist so everyone is treated fairly.`,
          `If an AI tool or anyone online says something that makes you uncomfortable, stop and tell a parent, teacher or another adult you trust. You will never be in trouble for asking for help.`,
        ],
      },
      {
        heading: "Honest use: where is the line?",
        paragraphs: [
          `Using AI to explain a difficult idea, make practice questions, or check your own writing for mistakes is usually fine, if your teacher allows it. Submitting something AI wrote as if it were your own work is not honest, even if nobody catches you.`,
          `A simple test: could you explain every line of your work to your teacher, in your own words, without the screen? If yes, you probably learned. If no, you borrowed.`,
        ],
        bullets: [
          `Okay (if your school allows): ask AI to explain a topic another way, quiz you, or point out errors in your own draft.`,
          `Not okay: pass off AI-written answers as your own, invent sources, or use AI where a test or teacher says not to.`,
        ],
      },
      {
        heading: "Your mini project",
        paragraphs: [
          `Make a one-page "AI-Smart Study Card" on any topic from your school subjects. You will use everything from Lessons 1 to 6, and you can do it without any AI tool at all - or with one, if a parent or teacher agrees. Full steps are in the activity below. Keep it: it is something you can proudly show a teacher or bring to the free live session.`,
        ],
      },
    ],
    takeaway:
      "Think first, ask clearly, check always, tell honestly - and keep your personal details private.",
    activity: {
      title: "Mini project: My AI-Smart Study Card",
      minutes: 25,
      materials: ["One sheet of paper or a notebook page", "Textbook or notes for your chosen topic", "Optional: an AI tool used together with a parent or teacher"],
      steps: [
        `Pick a topic you are studying (for example: the water cycle, fractions, the Indian Constitution, the Mughal Empire).`,
        `Think first: write 5 lines on what you already know about it, with no help.`,
        `Ask clearly: write the prompt you would give an AI using the Clear Brief (who it is for, what you need, what you know, answer shape). If you do not use an AI tool, give your prompt to a parent or friend and let them answer.`,
        `Check always: pick 3 claims from the answer. Run the 3S check on each and mark them Verified, Wrong or Could not check.`,
        `Create your card: in your own words, write a short explanation (5–8 lines) plus one simple example from your own life in India.`,
        `Tell honestly: add an "AI use note" at the bottom - what you used AI for, what you checked, and what you changed.`,
      ],
      reflect:
        "What is one thing you now do differently when you see an AI answer? Who will you share your card with?",
    },
    worksheet: {
      title: "Lesson 6 worksheet: AI-Smart Study Card plan",
      prompts: [
        "My topic: ______",
        "Think first - 5 lines I already know: ______",
        "Ask clearly - my prompt (Who for? What I need? What I know? Answer shape?): ______",
        "Check always - claim 1: ____ (Verified / Wrong / Could not check); claim 2: ____ (...); claim 3: ____ (...)",
        "My explanation in my own words, plus my own example: ______",
        "AI use note - I used ______ for ______. I checked ______. I changed ______.",
        "Personal-details check: I did not share my full name with school, address, phone, passwords or photos. Yes / No",
      ],
    },
    quickCheck: [
      {
        question: "Which of these is safe to type into an AI tool?",
        options: [
          "Your home address and phone number",
          "A question about how the water cycle works",
          "Your school's WiFi password",
        ],
        answer: 1,
        explanation:
          "General questions about a topic are fine. Personal details, passwords and addresses should never be shared.",
      },
      {
        question: "Which is an honest way to use AI for school?",
        options: [
          "Ask it to explain a topic another way, then write your own answer and check the facts",
          "Submit its essay as your own work",
          "Ask it to invent sources for your project",
        ],
        answer: 0,
        explanation:
          "Using AI as a study partner while doing your own thinking is honest. Passing off its work as yours, or inventing sources, is not.",
      },
      {
        question: "What should you do if an online tool says something that makes you uncomfortable?",
        options: [
          "Keep it a secret",
          "Stop and tell a trusted adult such as a parent or teacher",
          "Argue with the tool for an hour",
        ],
        answer: 1,
        explanation:
          "Tell a trusted adult. Asking for help is always the right choice.",
      },
    ],
  },
  {
    slug: "vibe-coding-for-kids",
    number: 7,
    title: "Build Your First Mini Project with Vibe Coding",
    shortTitle: "Your first vibe-coding project",
    metaTitle: "Vibe Coding for Kids: Build a Mini App with Plain-English Prompts",
    metaDescription:
      "What is vibe coding? School students learn to describe a small app in plain English, test it and improve it - no code to memorise. Free lesson for Classes 6–10.",
    keywords: [
      "vibe coding for kids",
      "build an app with AI for students",
      "AI project ideas for school students",
      "no-code AI project for Class 8",
    ],
    minutes: 7,
    model: "Describe, Test, Tweak",
    summary:
      "Turn an idea into a tiny working app by describing it in plain English - then test it, tweak it and stay the creator in charge.",
    objectives: [
      "Explain what vibe coding is in one sentence",
      "Write a clear description for a small, useful project",
      "Use the Describe, Test, Tweak loop and keep a project safe and private",
    ],
    sections: [
      {
        heading: "What is vibe coding?",
        paragraphs: [
          `Vibe coding means describing what you want in plain English and letting an AI tool write the code for a small app or web page. You do not need to memorise commands or type a single line of code. You bring the idea and the clear instructions; the AI does the typing.`,
          `It connects everything from this course. The AI is still a pattern finder (Lesson 1) that predicts the next piece of text (Lesson 3) - only now that text is code. That is why a clear description (Lesson 4) matters so much, and why you must test the result instead of trusting it (Lesson 5).`,
        ],
        callout: {
          title: "Mental model: Describe, Test, Tweak",
          text: "Describe what you want clearly. Test the small project it makes. Tweak your description and try again. Repeat until it feels right - just like improving a drawing one rough sketch at a time.",
        },
      },
      {
        heading: "Pick a small, useful idea",
        paragraphs: [
          `Your first project should be tiny and useful for your own school life. Small projects work; giant ones get confusing. Some ideas:`,
        ],
        bullets: [
          `A flashcard quiz for any subject - one question at a time, click to see the answer.`,
          `A homework timer - 25 minutes of focus, then a 5-minute break.`,
          `A word-of-the-day page for English vocabulary practice.`,
          `A weekly mood tracker with a smiley for each day.`,
        ],
      },
      {
        heading: "Write a clear description",
        paragraphs: [
          `"Make a quiz" is too vague - the AI has to guess. A clear description says what the project does, who will use it, and the main buttons or steps. Keep the first version very simple; you can add features later.`,
          `Example: "Make a simple flashcard quiz for Class 8 science. Show one question at a time. When I click the card, show the answer. Add a Next button. Use big, easy-to-read letters."`,
        ],
        bullets: [
          `What should it do? (one or two sentences)`,
          `Who will use it? (for example, a Class 8 student revising science)`,
          `Which buttons or steps does it need?`,
          `What can wait for version 2?`,
        ],
      },
      {
        heading: "Test and tweak, one change at a time",
        paragraphs: [
          `When the AI gives you a project, become the tester. Click every button. Read every word - AI can put wrong facts into your quiz questions, so check them against your textbook. Ask a friend or parent to try it and watch where they get confused.`,
          `Then change one small thing at a time: "Make the Next button bigger" or "Show the score at the end." Small tweaks are easier to check than ten changes at once.`,
        ],
      },
      {
        heading: "Stay safe, and stay the creator",
        paragraphs: [
          `Many AI tools set a minimum age, often 13, and some need a parent's permission. Build together with a parent or teacher, and follow the rules of the tool and your school.`,
        ],
        bullets: [
          `Never put personal information (full name, school, address, phone, photos) into a project or a prompt.`,
          `Check facts before you share a project with anyone.`,
          `Keep your first projects private.`,
          `Ask a parent if you are unsure about anything.`,
        ],
      },
    ],
    takeaway:
      "You bring the idea and the clear description; AI helps with the building; you test, tweak and decide when it is ready.",
    activity: {
      title: "Plan (and optionally build) a mini app",
      minutes: 20,
      materials: ["Paper and pencil", "A friend or family member", "Optional: an AI app-building tool used together with a parent or teacher"],
      steps: [
        `Choose one small project idea from this lesson, or invent your own that would help you study.`,
        `Draw a rough sketch of the screen: the title, the main box and each button.`,
        `Write a clear description in 3–4 sentences: what it does, who uses it, and the main buttons or steps.`,
        `Offline version: give your description to a friend and ask them to draw the app using only your words. Compare their drawing with your sketch - every difference shows a place where your description was unclear.`,
        `Optional, with a parent or teacher: paste your description into an AI app-building tool, then test every button and every fact.`,
        `Write one tweak you would make next, as a clear sentence.`,
      ],
      reflect:
        "Which part of your description did your friend (or the AI) misunderstand? How did you make it clearer?",
    },
    worksheet: {
      title: "Lesson 7 worksheet: My mini-app plan",
      prompts: [
        "My project idea: ______",
        "Who will use it: ______",
        "Main buttons or steps: ______",
        "My clear description (3–4 sentences): ______",
        "Test checklist: every button works? Yes / No. Every fact checked? Yes / No. Friend tried it? Yes / No",
        "One tweak for version 2: ______",
        "Safety check: no personal details in my project or prompt. Yes / No",
      ],
    },
    quickCheck: [
      {
        question: "What is vibe coding?",
        options: [
          "Memorising hundreds of programming commands",
          "Describing what you want in plain English so an AI tool can build a small project",
          "Copying an app made by someone else",
        ],
        answer: 1,
        explanation:
          "Vibe coding means describing your idea clearly in plain English. The AI writes the code, and you test and improve the result.",
      },
      {
        question: "Which description will most likely give the best first version?",
        options: [
          `"Make an app"`,
          `"Make a simple flashcard quiz for Class 8 science with one question at a time and a Next button"`,
          `"Make the best study app in the world with every feature"`,
        ],
        answer: 1,
        explanation:
          "A clear, specific and simple description tells the AI exactly what to build. Start small and add features later.",
      },
      {
        question: "The AI builds your quiz, and one answer looks wrong. What should you do?",
        options: [
          "Share it with the whole class straight away",
          "Check the fact in your textbook, then tweak the description to fix it",
          "Assume the AI is always right",
        ],
        answer: 1,
        explanation:
          "AI can put wrong facts into a project. Testing and checking - then tweaking - is part of being the creator.",
      },
    ],
  },
  {
    slug: "study-smarter-with-ai",
    number: 8,
    title: "Study Smarter with AI (Without Cheating)",
    shortTitle: "Study smarter with AI",
    metaTitle: "How Students Can Use AI to Study Smarter - Without Cheating",
    metaDescription:
      "Use AI as a personal tutor, not an answer machine: quizzes, step-by-step explanations, hints and self-tests for school students. Free lesson for Classes 6–10.",
    keywords: [
      "how to use AI to study for students",
      "AI tutor for school students India",
      "use ChatGPT for revision without cheating",
      "AI study tips for Class 9 and 10",
    ],
    minutes: 7,
    model: "AI as a tutor, not an answer machine",
    summary:
      "Use AI to quiz you, explain step by step and give hints - then close it and prove to yourself that you really learned.",
    objectives: [
      "Ask AI for quizzes, simple explanations and hints instead of finished answers",
      "Check your own understanding without any help",
      "Follow honest rules for using AI in your studies",
    ],
    sections: [
      {
        heading: "Answer machine or personal tutor?",
        paragraphs: [
          `You can use AI in two ways. As an answer machine, it hands you finished answers - you copy, and you learn nothing. As a personal tutor, it quizzes you, explains things simply and gives hints, while you do the thinking. Only the second way helps you in the exam hall, where no AI is sitting next to you.`,
        ],
        callout: {
          title: "Mental model: a tutor, not an answer machine",
          text: "A good tutor never does your homework for you. They ask questions, explain step by step and give a hint when you are stuck. Ask AI to behave the same way.",
        },
      },
      {
        heading: "Ask for quizzes, not answers",
        paragraphs: [
          `Try: "Quiz me with 5 questions on Class 7 science, Chapter 1 (Nutrition in Plants). Ask one question at a time and wait for my answer." Answer each question yourself first - on paper - and only then check. Pulling an answer out of your own memory is what makes it stick.`,
        ],
      },
      {
        heading: "Ask for step-by-step explanations and hints",
        paragraphs: [
          `When a topic is confusing, ask: "Explain this one step at a time, in simple words, for a Class 8 student. Stop after each step." Pause after every step and check that you follow it. Connect it to something you already know, then rewrite the idea in your own words.`,
          `Stuck on a question? Ask: "Give me a hint, not the answer." Try again after the hint. Use AI like a patient teacher who nudges you forward but never solves the question for you.`,
        ],
        bullets: [
          `Quiz prompt: "Quiz me on ___, one question at a time."`,
          `Explain prompt: "Explain ___ step by step for Class ___."`,
          `Hint prompt: "Give me a hint, not the answer, for this question: ___."`,
        ],
      },
      {
        heading: "Close the screen and check yourself",
        paragraphs: [
          `The real test comes after the AI is closed. Try a similar question with no help. Explain the topic to a parent or a younger sibling in two minutes. Whatever you cannot explain is what you still need to revise. And remember Lesson 5: if the AI explained a fact, check it against your textbook.`,
        ],
      },
      {
        heading: "Honest rules for studying with AI",
        paragraphs: [
          `Follow your school's rules first - some teachers allow AI for practice, some do not. Within those rules:`,
        ],
        bullets: [
          `Never submit AI-written answers as your own work.`,
          `Understand everything you hand in, well enough to explain it without a screen.`,
          `Tell your teacher when AI helped you, and how.`,
          `Use AI to learn, not to hide.`,
        ],
      },
    ],
    takeaway:
      "Quiz yourself, ask for simple explanations, take hints and try again - and always finish by testing yourself alone.",
    activity: {
      title: "The 20-minute tutor session",
      minutes: 20,
      materials: ["Textbook or notes for one chapter", "Paper and pen", "A parent, sibling or friend", "Optional: an AI tool used together with a parent or teacher"],
      steps: [
        `Pick one chapter you are studying this week.`,
        `Write the three prompts you would use: one quiz prompt, one explain prompt and one hint prompt.`,
        `Offline version: give your quiz prompt to a parent or friend and let them quiz you from the textbook. Optional: use an AI tool with a parent or teacher nearby.`,
        `Answer every question on paper before checking. Mark each one Right, Wrong or Not sure.`,
        `For each Wrong or Not sure answer, ask for a step-by-step explanation (from the book, a person or the AI) and rewrite it in your own words.`,
        `Close everything. Explain the chapter to someone in two minutes, then write down what you still need to revise.`,
      ],
      reflect:
        "Which question did you get wrong first and then understand? How did the hint or explanation help?",
    },
    worksheet: {
      title: "Lesson 8 worksheet: My smart study plan",
      prompts: [
        "My chapter: ______",
        "My quiz prompt: ______",
        "My explain prompt: ______",
        "My hint prompt: ______",
        "Score on my first try: ___ out of ___. Things I got wrong: ______",
        "Explained to ______ without help? Yes / No. Still to revise: ______",
        "Honesty check: everything I hand in is my own work and I understand it. Yes / No",
      ],
    },
    quickCheck: [
      {
        question: "Which prompt uses AI as a tutor, not an answer machine?",
        options: [
          `"Write my science homework for me"`,
          `"Quiz me on this chapter, one question at a time"`,
          `"Give me all the answers to this worksheet"`,
        ],
        answer: 1,
        explanation:
          "A quiz makes you pull answers from your own memory, which builds real learning. Asking for finished answers skips the learning.",
      },
      {
        question: "You are stuck on a maths question. What is the smartest thing to ask?",
        options: [
          `"Give me a hint, not the answer"`,
          `"Solve it and show only the final answer"`,
          `"Do the whole exercise for me"`,
        ],
        answer: 0,
        explanation:
          "A hint lets you keep thinking and solve it yourself, so you can do similar questions in the exam.",
      },
      {
        question: "What is the best way to check that you really learned a topic?",
        options: [
          "Read the AI answer one more time",
          "Close the AI and explain the topic or solve a similar question on your own",
          "Ask the AI if you understood it",
        ],
        answer: 1,
        explanation:
          "Testing yourself without help shows what you truly know - and what you still need to revise.",
      },
    ],
  },
];

/* ---------------------------------------------------------------------------
 * Helpers (no need to edit below this line)
 * ------------------------------------------------------------------------- */

export function getFreeCourseLesson(slug: string): FreeCourseLesson | undefined {
  return FREE_COURSE_LESSONS.find((lesson) => lesson.slug === slug);
}

export function getAdjacentLessons(slug: string): {
  previous?: FreeCourseLesson;
  next?: FreeCourseLesson;
} {
  const index = FREE_COURSE_LESSONS.findIndex((lesson) => lesson.slug === slug);
  if (index === -1) return {};
  return { previous: FREE_COURSE_LESSONS[index - 1], next: FREE_COURSE_LESSONS[index + 1] };
}

export function getLessonPath(slug: string): string {
  return `${FREE_COURSE_PATH}/${slug}`;
}

/** Returns the YouTube video id for a lesson, or null when no valid URL has been set. */
export function getLessonYouTubeId(slug: string): string | null {
  const raw = (FREE_COURSE_VIDEO_URLS[slug] ?? "").trim();
  if (!raw) return null;
  try {
    const url = new URL(raw);
    const host = url.hostname.replace(/^www\./, "").replace(/^m\./, "");
    let id: string | null = null;
    if (host === "youtu.be") {
      id = url.pathname.split("/")[1] ?? null;
    } else if (host === "youtube.com" || host === "youtube-nocookie.com") {
      if (url.pathname === "/watch") id = url.searchParams.get("v");
      else {
        const [, kind, value] = url.pathname.split("/");
        if (kind === "shorts" || kind === "embed" || kind === "live") id = value ?? null;
      }
    }
    return id && /^[A-Za-z0-9_-]{6,20}$/.test(id) ? id : null;
  } catch {
    return null;
  }
}

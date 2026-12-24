import type { StudioLevel } from "./types";

/**
 * Four-level coding progression inspired by WhiteHat Jr's structured kid-friendly path
 * (Sequences -> Events & Loops -> Logic & Quizzes -> Games & Multi-Screen Apps),
 * adapted for plain-English AI building for Classes 6-12 students in India.
 */
export const STUDIO_LEVELS: StudioLevel[] = [
  {
    id: 1,
    badge: "Level 1",
    title: "Sequences & Interactive Stories",
    subtitle: "Start with clicks, scenes, colours, and branching story choices.",
    skills: ["Sequences", "Buttons", "Story choices", "Visual scenes"],
    missions: [
      {
        id: "l1-space-story",
        level: 1,
        title: "Mission to Mars Adventure",
        summary: "A choose-your-own-path space story with choices and endings.",
        prompt:
          "Build an interactive 'Mission to Mars' adventure story for school students with 4 scenes, colourful space illustrations drawn with SVG, 2 choices on each scene, a progress bar, and 3 fun endings.",
        concepts: ["Sequences", "Branching choices", "Visual scenes"],
      },
      {
        id: "l1-greeting-card",
        level: 1,
        title: "Interactive Celebration Card",
        summary: "A clickable card with confetti, custom messages, and theme colours.",
        prompt:
          "Build an interactive celebration card maker where I can type a friend's name, pick a colour theme, click to launch animated confetti, and toggle fun congratulation messages for exams, birthdays, or sports day.",
        concepts: ["Sequences", "Themes", "Animations"],
      },
    ],
  },
  {
    id: 2,
    badge: "Level 2",
    title: "Events, Loops & Scoreboards",
    subtitle: "React to clicks and keys, run timers, and track live scores.",
    skills: ["Events", "Timers", "Variables", "Scoreboards"],
    missions: [
      {
        id: "l2-cricket-over",
        level: 2,
        title: "Cricket Super Over Scoreboard",
        summary: "A live 6-ball Super Over tracker with runs, wickets, and celebration banners.",
        prompt:
          "Build an interactive Cricket Super Over scoreboard app. Let me tap buttons for 0, 1, 2, 3, 4, 6, Wide, or Wicket, show each ball in the 6-ball over, calculate total runs and run rate, show a big celebration animation on a 4 or 6, and include a Reset Over button.",
        concepts: ["Events", "Variables", "Live calculations"],
      },
      {
        id: "l2-speed-math",
        level: 2,
        title: "60-Second Mental Math Sprint",
        summary: "Beat the clock solving quick multiplication and addition questions.",
        prompt:
          "Build a 60-second Mental Math Sprint game for Classes 6 to 10 with Easy, Medium, and Hard modes, a live countdown timer, streak counter, instant green/red feedback, and a final accuracy summary.",
        concepts: ["Timers", "Loops", "Score tracking"],
      },
    ],
  },
  {
    id: 3,
    badge: "Level 3",
    title: "Logic, Quizzes & Study Helpers",
    subtitle: "Use smart rules, explanations, flashcards, and progress tracking.",
    skills: ["Conditionals", "Data lists", "Feedback rules", "Streaks"],
    missions: [
      {
        id: "l3-science-quiz",
        level: 3,
        title: "Science & GK Quiz Battle",
        summary: "A multi-round quiz with hints, explanations, and lifelines.",
        prompt:
          "Build a 10-question Science and India GK Quiz game for Classes 6-12 with 4 answer options, a 50-50 lifeline button, clear explanation after every question, a live score bar, and a victory badge at the end.",
        concepts: ["Conditionals", "Question bank", "Lifelines"],
      },
      {
        id: "l3-flashcards",
        level: 3,
        title: "Exam Revision Flashcards",
        summary: "Flip cards, mark 'Got It' or 'Revise Again', and add your own cards.",
        prompt:
          "Build an Exam Revision Flashcards studio preloaded with 8 Science and Maths cards. Let students flip cards with smooth animation, mark each card as 'Mastered' or 'Practice Again', filter by status, and add their own new flashcards.",
        concepts: ["State management", "Filters", "User input"],
      },
    ],
  },
  {
    id: 4,
    badge: "Level 4",
    title: "Games, Physics & Multi-Screen Apps",
    subtitle: "Build full canvas games, levels, and multi-tab student tools.",
    skills: ["Game loop", "Collision", "Levels", "Multi-screen UI"],
    missions: [
      {
        id: "l4-cricket-catcher",
        level: 4,
        title: "Gully Cricket Catcher Game",
        summary: "Move the fielder with arrow keys or touch to catch balls and dodge bouncers.",
        prompt:
          "Build a colourful HTML5 canvas game called 'Gully Cricket Catcher'. The player moves a wicketkeeper glove left and right using arrow keys, mouse, or touch buttons to catch falling cricket balls (+1 run), golden sixes (+6 runs), and avoid red bombs (-1 life). Include 3 lives, rising speed levels, sound effects using Web Audio, and a Play Again screen.",
        concepts: ["Canvas game loop", "Collision detection", "Difficulty levels"],
      },
      {
        id: "l4-study-planner",
        level: 4,
        title: "Smart Study Planner & Pomodoro",
        summary: "A multi-tab app with timetable, task checklist, and focus timer.",
        prompt:
          "Build a multi-tab Student Study Hub with 3 tabs: (1) Daily Homework Checklist where I can add subjects, priority tags, and tick off tasks, (2) 25-minute Focus Timer with Start/Pause/Reset and break mode, and (3) Weekly Exam Countdown tracker. Keep everything clean, cheerful, and easy to use.",
        concepts: ["Multi-screen tabs", "Timers", "Interactive lists"],
      },
    ],
  },
];

export const DEFAULT_WELCOME_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Verlin Labs AI Kid Coding Studio</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      background: linear-gradient(135deg, #f0fdf4 0%, #faf9f4 50%, #ecfeff 100%);
      color: #101914;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
    }
    .card {
      max-width: 520px;
      width: 100%;
      background: #ffffff;
      border: 1px solid #d8d3bf;
      border-radius: 20px;
      padding: 32px 28px;
      text-align: center;
      box-shadow: 0 12px 30px -12px rgba(16, 25, 20, 0.14);
    }
    .pill {
      display: inline-block;
      background: #ecfdf5;
      color: #065f46;
      border: 1px solid #a7f3d0;
      font-size: 12px;
      font-weight: 600;
      padding: 6px 12px;
      border-radius: 999px;
      margin-bottom: 16px;
    }
    h1 { font-size: 24px; line-height: 1.25; margin-bottom: 10px; color: #101914; }
    p { font-size: 15px; line-height: 1.55; color: #4a5750; margin-bottom: 22px; }
    .steps {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 10px;
      text-align: left;
    }
    .step {
      background: #faf9f4;
      border: 1px solid #ece9dd;
      border-radius: 12px;
      padding: 12px;
    }
    .step-num {
      font-size: 11px;
      font-weight: 700;
      color: #059669;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      margin-bottom: 4px;
    }
    .step-text { font-size: 13px; color: #101914; font-weight: 500; line-height: 1.35; }
    @media (max-width: 520px) {
      .steps { grid-template-columns: 1fr; }
    }
  </style>
</head>
<body>
  <div class="card">
    <div class="pill">Live Preview Canvas</div>
    <h1>Your app will appear right here</h1>
    <p>Pick a starter mission on the left or describe any game, quiz, scoreboard, or study tool in plain English.</p>
    <div class="steps">
      <div class="step">
        <div class="step-num">Step 1</div>
        <div class="step-text">Describe your idea in plain English</div>
      </div>
      <div class="step">
        <div class="step-num">Step 2</div>
        <div class="step-text">Test it live &amp; ask for upgrades</div>
      </div>
      <div class="step">
        <div class="step-num">Step 3</div>
        <div class="step-text">Save or download to showcase</div>
      </div>
    </div>
  </div>
</body>
</html>`;

/**
 * Exports the free course (src/lib/free-course/data.ts) to Markdown files:
 *   <outDir>/lessons/NN-slug.md and <outDir>/worksheets/NN-slug-worksheet.md
 * Usage: npx tsx scripts/export-free-course-md.ts [outDir]
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { FREE_COURSE, FREE_COURSE_LESSONS } from "../src/lib/free-course/data";

const outDir = process.argv[2] ?? "/workspace/verlin-labs-marketing-brief/free-course";
mkdirSync(join(outDir, "lessons"), { recursive: true });
mkdirSync(join(outDir, "worksheets"), { recursive: true });

for (const lesson of FREE_COURSE_LESSONS) {
  const n = String(lesson.number).padStart(2, "0");
  const lines: string[] = [
    `# Lesson ${lesson.number}: ${lesson.title}`,
    "",
    `*${FREE_COURSE.title} · ${lesson.minutes} min read + ${lesson.activity.minutes} min activity*`,
    "",
    `**Mental model:** ${lesson.model}`,
    "",
    `> ${lesson.summary}`,
    "",
    "## By the end of this lesson you can",
    ...lesson.objectives.map((o) => `- ${o}`),
    "",
  ];
  for (const section of lesson.sections) {
    lines.push(`## ${section.heading}`, "", ...section.paragraphs.flatMap((p) => [p, ""]));
    if (section.bullets) lines.push(...section.bullets.map((b) => `- ${b}`), "");
    if (section.callout) lines.push(`> **${section.callout.title}** - ${section.callout.text}`, "");
  }
  lines.push("## Key takeaway", "", lesson.takeaway, "");
  lines.push(`## Hands-on activity: ${lesson.activity.title}`, "", `About ${lesson.activity.minutes} minutes.`, "");
  lines.push("**You will need**", ...lesson.activity.materials.map((m) => `- ${m}`), "");
  lines.push("**Steps**", ...lesson.activity.steps.map((s, i) => `${i + 1}. ${s}`), "");
  lines.push(`**Think about it:** ${lesson.activity.reflect}`, "");
  lines.push("## Quick check: 3 questions", "");
  lesson.quickCheck.forEach((q, i) => {
    lines.push(`${i + 1}. ${q.question}`);
    q.options.forEach((o, j) => lines.push(`   - ${String.fromCharCode(65 + j)}. ${o}`));
    lines.push(`   - **Answer: ${String.fromCharCode(65 + q.answer)}.** ${q.explanation}`, "");
  });
  lines.push("---", "", "Next step: book the free 2-hour live session at https://www.verlinlabs.com/free-session", "");
  writeFileSync(join(outDir, "lessons", `${n}-${lesson.slug}.md`), lines.join("\n"));

  const ws = [
    `# ${lesson.worksheet.title}`,
    "",
    `Name: ____________________   Class: ______   Date: ____________`,
    "",
    ...lesson.worksheet.prompts.map((p, i) => `${i + 1}. ${p}\n`),
    "",
    "Verlin Labs · Free AI Basics course · www.verlinlabs.com/free-course",
    "",
  ];
  writeFileSync(join(outDir, "worksheets", `${n}-${lesson.slug}-worksheet.md`), ws.join("\n"));
}
console.log(`Wrote ${FREE_COURSE_LESSONS.length} lessons and worksheets to ${outDir}`);

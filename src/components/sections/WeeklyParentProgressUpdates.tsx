import { Card } from "@/components/ui/Card";
import { BookOpen, Hammer, Home, Mail } from "lucide-react";
import Link from "next/link";

/**
 * Weekly parent progress updates module (requested by the founder on 23 Dec 2026).
 * Shown on /courses/students and /for-parents. Describes what each weekly update
 * covers. The mock below is labelled as an example and uses no names or scores.
 */

const parts = [
  {
    icon: BookOpen,
    title: "What your child learned",
    text: "The ideas and lessons covered that week, in plain words, so you know what the classes were about.",
  },
  {
    icon: Hammer,
    title: "What your child built or practised",
    text: "The activities, practice and project work your child did, such as prompts, a small AI project or vibe-coding practice.",
  },
  {
    icon: Home,
    title: "What to try at home",
    text: "One or two simple things you can do with your child at home to practise safely and keep the learning going.",
  },
];

export function WeeklyParentProgressUpdates({ className = "" }: { className?: string }) {
  return (
    <section
      id="weekly-parent-updates"
      aria-labelledby="weekly-parent-updates-heading"
      data-vl41="weekly-parent-progress-updates"
      className={`scroll-mt-20 ${className}`}
    >
      <div className="grid gap-8 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <p className="text-sm font-medium uppercase tracking-wider text-teal">For parents</p>
          <h2 id="weekly-parent-updates-heading" className="mt-2 text-2xl font-semibold text-foreground">
            Weekly progress updates for parents
          </h2>
          <p className="mt-3 leading-relaxed text-text-secondary">
            While your child is in the 8-day live online AI Explorers course, parents receive a short
            progress update each week, sent by email on Sunday evening. It helps you follow what your child is learning and gives you an
            easy way to talk about it at home. Questions about an update can always go to{" "}
            <a href="mailto:contact@verlinlabs.com" className="text-teal hover:underline">
              contact@verlinlabs.com
            </a>
            .
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {parts.map(({ icon: Icon, title, text }) => (
              <Card key={title} className="flex gap-3 p-4">
                <Icon className="mt-0.5 h-5 w-5 shrink-0 text-accent-teal" aria-hidden />
                <div>
                  <h3 className="font-semibold text-foreground">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-text-secondary">{text}</p>
                </div>
              </Card>
            ))}
          </div>
          <p className="mt-4 text-sm text-text-secondary">
            Want to see how we teach first?{" "}
            <Link href="/free-session?audience=students" className="text-teal hover:underline">
              Book a free live session
            </Link>{" "}
            - parents are welcome to join.
          </p>
        </div>

        <div className="lg:col-span-2">
          <div
            className="rounded-2xl border border-dashed border-accent-teal/40 bg-accent-teal/5 p-5"
            aria-label="Example weekly update for parents"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-teal">
                <Mail className="h-4 w-4" aria-hidden />
                Example only
              </span>
              <span className="text-xs text-text-secondary">Weekly parent update</span>
            </div>
            <p className="mt-3 text-sm font-semibold text-foreground">This week in AI Explorers</p>
            <dl className="mt-3 space-y-3 text-sm">
              <div>
                <dt className="font-medium text-foreground">What we learned</dt>
                <dd className="text-text-secondary">
                  How chatbots predict words, and when to trust - and not trust - an AI answer.
                </dd>
              </div>
              <div>
                <dt className="font-medium text-foreground">What we built or practised</dt>
                <dd className="text-text-secondary">
                  Wrote clearer prompts for revision, and started planning a small mini project.
                </dd>
              </div>
              <div>
                <dt className="font-medium text-foreground">Try at home</dt>
                <dd className="text-text-secondary">
                  Ask your child to explain one AI answer they checked this week, and why they trusted it or not.
                </dd>
              </div>
            </dl>
            <p className="mt-4 text-xs italic text-text-secondary">
              Example layout only. It does not show a real student or a real update.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

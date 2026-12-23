import { CheckCircle2 } from "lucide-react";
import Link from "next/link";

/** Parent-facing "what to look for" box on /free-session. Only claims already made on the site. */
const points = [
  "How we explain AI with everyday examples, pitched at your child's class",
  "How we talk about safe and honest AI use, including what not to share",
  "Whether your child asks questions and tries the hands-on exercise",
  "The suggested next steps for your child's class, which you can take or leave",
];

export function FreeSessionParentBox() {
  return (
    <section className="border-b border-border/80 bg-muted/20 py-10 md:py-14">
      <div className="container-verlin">
        <div className="mx-auto max-w-3xl rounded-xl border border-teal/30 bg-card p-6 md:p-8">
          <p className="text-sm font-medium text-teal uppercase tracking-wider">For parents</p>
          <h2 className="mt-2 text-xl font-semibold text-foreground md:text-2xl">
            Parents are welcome: what to look for in the free session
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-text-secondary md:text-base">
            You can sit in with your child, watch how we teach and ask us anything. There is no sales
            pitch and no card needed. While you watch, these are useful things to notice:
          </p>
          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-2.5 text-sm text-text-secondary">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-teal" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-text-secondary">
            Free live sessions run on weekday mornings, 7-10 AM IST.{" "}
            <a href="#book" className="font-medium text-teal hover:underline">
              Choose a slot
            </a>
            {" · "}
            <Link href="/for-parents" className="text-teal hover:underline">
              Read the parent&apos;s guide
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

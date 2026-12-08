import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FREE_SESSION_BOOKING_HREF, SCHOOLS_HREF } from "@/lib/free-course/data";
import { CalendarCheck } from "lucide-react";
import Link from "next/link";

/** Call to action used on every free-course page: book the free 2-hour live session. */
export function FreeCourseCta({
  title = "Ready to learn AI live with a trainer?",
  text = "Join the free 2-hour live session with Verlin Labs. Try a guided exercise, ask your questions, and see how we teach AI with mental models - no payment needed.",
  showSchools = true,
}: {
  title?: string;
  text?: string;
  showSchools?: boolean;
}) {
  return (
    <Card className="border-accent-teal/20 bg-accent-teal/5 p-8">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <div className="flex items-center gap-2 text-accent-teal">
            <CalendarCheck className="h-5 w-5" />
            <span className="text-sm font-semibold uppercase tracking-wider">Free live session</span>
          </div>
          <h2 className="mt-2 text-xl font-semibold text-foreground">{title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-text-secondary">{text}</p>
          {showSchools ? (
            <p className="mt-3 text-sm text-text-secondary">
              Teacher or school coordinator?{" "}
              <Link href={SCHOOLS_HREF} className="text-teal hover:underline">
                See AI workshops for schools
              </Link>
              .
            </p>
          ) : null}
        </div>
        <Link href={FREE_SESSION_BOOKING_HREF} className="shrink-0" data-free-course-cta="book-free-session">
          <Button size="lg" variant="cta">
            Book the free 2-hour session
          </Button>
        </Link>
      </div>
    </Card>
  );
}

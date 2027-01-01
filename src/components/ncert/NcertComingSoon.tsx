import { NcertClassPicker } from "@/components/ncert/NcertClassPicker";
import type { NcertClassNumber } from "@/lib/ncert/ncert-classes";
import Link from "next/link";

export function NcertComingSoon({
  classNum,
  mode,
  available,
}: {
  classNum: NcertClassNumber;
  mode: "public" | "library";
  available: Record<number, boolean>;
}) {
  return (
    <div className="mt-6 space-y-6">
      <NcertClassPicker current={classNum} mode={mode} available={available} />
      <section className="rounded-2xl border border-dashed border-border bg-muted/30 p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-wide text-primary">Coming soon</p>
        <h2 className="mt-2 text-2xl font-bold text-foreground">Class {classNum} chapter videos are not in the library yet</h2>
        <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
          This class will appear here when its chapter videos are published. No placeholder chapters are listed.
          Class 6 is available now.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href={mode === "public" ? "/schools/ncert-class-6" : "/my-course/ncert-class-6"}
            className="inline-flex min-h-11 items-center rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
          >
            Open Class 6
          </Link>
          <Link
            href="/free-session"
            className="inline-flex min-h-11 items-center rounded-xl border border-border px-4 py-2 text-sm font-semibold"
          >
            Book a free live demo session
          </Link>
        </div>
      </section>
    </div>
  );
}

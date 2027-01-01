import Link from "next/link";
import { NCERT_CLASS_NUMBERS, type NcertClassNumber } from "@/lib/ncert/ncert-classes";

export function NcertClassPicker({
  current,
  mode,
  available,
}: {
  current: NcertClassNumber;
  mode: "public" | "library";
  available: Record<number, boolean>;
}) {
  const base = mode === "public" ? "/schools/ncert-class-" : "/my-course/ncert-class-";
  return (
    <nav aria-label="Choose a class" className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">CBSE / NCERT</span>
      {NCERT_CLASS_NUMBERS.map((n) => {
        const selected = n === current;
        return (
          <Link
            key={n}
            href={base + n}
            aria-current={selected ? "page" : undefined}
            className={
              "inline-flex min-h-11 items-center rounded-full border px-4 py-2 text-sm font-medium transition " +
              (selected
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-foreground hover:bg-muted")
            }
          >
            Class {n}
            {!available[n] && (
              <span
                className={
                  "ml-2 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide " +
                  (selected ? "bg-primary-foreground/20" : "bg-muted text-muted-foreground")
                }
              >
                Coming soon
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}

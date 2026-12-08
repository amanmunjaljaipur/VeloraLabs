"use client";

import { CountUp } from "@/components/ui/CountUp";
import { SCHOOLS_ONLY } from "@/lib/tracks";
import { MotionStagger, MotionStaggerItem } from "@/components/ui/MotionReveal";

const ALL_STATS = [
  { value: "3", label: "Learning tracks" },
  { value: "16", label: "Max program days" },
  { value: "2hr", label: "Free intro session" },
  { value: "100%", label: "Clarity-first approach" },
];

// Schools-only: facts taken from the public student course page (Classes 6-12, 8 days, free 2-hour session).
const SCHOOL_STATS = [
  { value: "6-12", label: "Classes covered" },
  { value: "8", label: "Days in the student course" },
  { value: "2hr", label: "Free intro session" },
  { value: "Live", label: "Online classes, not recordings" },
];

const stats = SCHOOLS_ONLY ? SCHOOL_STATS : ALL_STATS;

export function StatsBar() {
  return (
    <section className="border-b border-border bg-[var(--bg-parchment)]">
      <div className="container-verlin py-12 md:py-14">
        <MotionStagger className="grid-editorial grid-cols-2 text-center md:grid-cols-4">
          {stats.map((stat) => (
            <MotionStaggerItem key={stat.label}>
              <div className="px-2 py-2">
                <p className="font-[family-name:var(--font-display)] text-[2rem] font-medium tracking-tight text-teal md:text-[2.375rem]">
                  <CountUp value={stat.value} />
                </p>
                <p className="mt-2 text-sm leading-snug text-text-secondary">
                  {stat.label}
                </p>
              </div>
            </MotionStaggerItem>
          ))}
        </MotionStagger>
      </div>
    </section>
  );
}

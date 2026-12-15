import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page does not exist on Verlin Labs. Try our school AI programs, the free course or the blog.",
  robots: { index: false, follow: true },
  // Do not inherit the homepage canonical from the root layout.
  alternates: { canonical: null },
};

const links = [
  { href: "/schools", label: "AI for schools", detail: "Workshops and programs for Classes 6-12." },
  { href: "/ai-for-students", label: "AI for students", detail: "How students learn AI with Verlin Labs." },
  { href: "/free-course", label: "Free AI basics course", detail: "Short lessons for Classes 6-10." },
  { href: "/blog", label: "Blog", detail: "Practical articles about learning AI." },
];

export default function NotFound() {
  return (
    <section className="section-y">
      <div className="container-verlin mx-auto !max-w-2xl px-4 text-center md:px-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-accent-teal">404</p>
        <h1 className="mt-3 text-3xl font-semibold text-foreground">We couldn&apos;t find that page</h1>
        <p className="mt-3 text-sm leading-relaxed text-text-secondary">
          The link may be old or mistyped. Here are some good places to start.
        </p>
        <ul className="mt-8 grid gap-3 text-left sm:grid-cols-2">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="block h-full rounded-2xl border border-border p-4 transition-colors hover:border-accent-teal"
              >
                <span className="font-semibold text-foreground">{l.label}</span>
                <span className="mt-1 block text-sm text-text-secondary">{l.detail}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex justify-center">
          <Link href="/" className="inline-flex h-11 items-center justify-center rounded-full bg-navy px-5 font-medium text-white hover:bg-navy-muted dark:bg-white dark:text-navy dark:hover:bg-white/90">
            Go to the homepage
          </Link>
        </div>
      </div>
    </section>
  );
}

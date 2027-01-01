"use client";

import type { NcertSearchDoc } from "@/lib/ncert/ncert-classes";
import { Search } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

const ALIASES: Record<string, string> = {
  math: "maths",
  mathematics: "maths",
  sst: "social science",
  social: "social science",
  ch: "chapter",
  chap: "chapter",
  sci: "science",
};

function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKC")
    .replace(/[^\p{L}\p{N}.]+/gu, " ")
    .trim();
}

function tokens(query: string) {
  return normalize(query)
    .split(/\s+/)
    .filter(Boolean)
    .flatMap((word) => (ALIASES[word] ?? word).split(" "));
}

export function NcertSearch({
  docs,
  classNum,
}: {
  docs: NcertSearchDoc[];
  classNum: number;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const initial = params.get("q") ?? "";
  const [query, setQuery] = useState(initial);
  const [debounced, setDebounced] = useState(initial);
  const [allClasses, setAllClasses] = useState(params.get("scope") === "all");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const t = window.setTimeout(() => setDebounced(query), 150);
    return () => window.clearTimeout(t);
  }, [query]);

  useEffect(() => {
    const next = new URLSearchParams(params.toString());
    if (debounced.trim()) next.set("q", debounced.trim());
    else next.delete("q");
    if (allClasses) next.set("scope", "all");
    else next.delete("scope");
    const qs = next.toString();
    router.replace(qs ? pathname + "?" + qs : pathname, { scroll: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debounced, allClasses]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null;
      const typing = target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable);
      if (e.key === "/" && !typing) {
        e.preventDefault();
        inputRef.current?.focus();
      }
      if (e.key === "Escape" && document.activeElement === inputRef.current) {
        setQuery("");
        inputRef.current?.blur();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const results = useMemo(() => {
    const words = tokens(debounced);
    if (!words.length) return [];
    return docs
      .filter((d) => allClasses || d.classNum === classNum)
      .filter((d) => {
        const hay = normalize(d.text + " " + d.title);
        return words.every((w) => hay.includes(w));
      })
      .slice(0, 40);
  }, [docs, debounced, allClasses, classNum]);

  const grouped = useMemo(() => {
    const map = new Map<string, NcertSearchDoc[]>();
    for (const r of results) {
      const key = "Class " + r.classNum + " · " + r.subject;
      map.set(key, [...(map.get(key) ?? []), r]);
    }
    return [...map.entries()];
  }, [results]);

  const active = debounced.trim().length > 0;

  return (
    <div className="space-y-3">
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search chapters, topics or questions, e.g. fractions or class 6 science"
          aria-label="Search the NCERT library"
          className="w-full rounded-xl border border-border bg-background py-2.5 pl-10 pr-3 text-sm text-foreground outline-none focus:border-primary"
        />
      </div>
      <label className="flex items-center gap-2 text-sm text-muted-foreground">
        <input type="checkbox" checked={allClasses} onChange={(e) => setAllClasses(e.target.checked)} />
        Search all classes
      </label>
      {active && (
        <div className="rounded-2xl border border-border bg-card p-4" aria-live="polite">
          {grouped.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No match for &quot;{debounced}&quot;. Try another spelling, or search all classes.
            </p>
          ) : (
            <div className="space-y-4">
              {grouped.map(([group, items]) => (
                <section key={group}>
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-primary">{group}</h3>
                  <ul className="mt-2 space-y-1">
                    {items.map((item, i) => (
                      <li key={item.href + item.title + i}>
                        <Link href={item.href} className="flex items-start justify-between gap-3 rounded-lg px-2 py-1.5 text-sm hover:bg-muted">
                          <span className="text-foreground">{item.title}</span>
                          <span className="shrink-0 text-xs text-muted-foreground">
                            {item.kind === "chapter" ? item.chapterLabel : item.kind}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

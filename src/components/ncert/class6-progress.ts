"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * Browser-only watch history for the NCERT library.
 * Stored in localStorage, so it stays on this device and browser.
 * Existing Class 6 keys are kept so earlier progress is not lost.
 */
const WATCHED_KEY = "verlin-class6-watched-v1";
const LAST_KEY = "verlin-class6-last-v1";
const RECENT_KEY = "verlin-ncert-recent-v1";
const BOOKMARK_KEY = "verlin-ncert-bookmarks-v1";
const EVENT = "verlin-class6-progress";

export interface LastWatched {
  watchKey: string;
  href: string;
  subject: string;
  chapterNum: number;
  chapterTitle: string;
  partLabel: string;
  partTitle: string;
  at: number;
  classNum?: number;
}

interface Snapshot {
  watched: Set<string>;
  last: LastWatched | null;
  recent: LastWatched[];
  bookmarks: string[];
  loaded: boolean;
}

const SERVER_SNAPSHOT: Snapshot = {
  watched: new Set(),
  last: null,
  recent: [],
  bookmarks: [],
  loaded: false,
};
let cachedRaw: string | null = null;
let cached: Snapshot = SERVER_SNAPSHOT;

function read(key: string): string {
  try {
    return window.localStorage.getItem(key) ?? "";
  } catch {
    return "";
  }
}

function rawState(): string {
  return [read(WATCHED_KEY), read(LAST_KEY), read(RECENT_KEY), read(BOOKMARK_KEY)].join("\u0000");
}

function parseList<T>(raw: string, ok: (x: unknown) => x is T): T[] {
  try {
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter(ok) : [];
  } catch {
    return [];
  }
}

function isLast(x: unknown): x is LastWatched {
  return Boolean(x && typeof x === "object" && typeof (x as LastWatched).href === "string");
}

function getSnapshot(): Snapshot {
  const raw = rawState();
  if (raw === cachedRaw) return cached;
  const [watchedRaw, lastRaw, recentRaw, bookmarkRaw] = raw.split("\u0000");
  const watched = parseList(watchedRaw, (x): x is string => typeof x === "string");
  let last: LastWatched | null = null;
  try {
    const parsed = lastRaw ? (JSON.parse(lastRaw) as LastWatched) : null;
    last = parsed && typeof parsed.href === "string" ? parsed : null;
  } catch {
    last = null;
  }
  let recent = parseList(recentRaw, isLast);
  if (recent.length === 0 && last) recent = [last];
  cachedRaw = raw;
  cached = {
    watched: new Set(watched),
    last,
    recent: recent.slice(0, 3),
    bookmarks: parseList(bookmarkRaw, (x): x is string => typeof x === "string"),
    loaded: true,
  };
  return cached;
}

function getServerSnapshot(): Snapshot {
  return SERVER_SNAPSHOT;
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

function chapterKey(entry: LastWatched) {
  return (entry.classNum ?? 6) + "|" + entry.subject + "|" + entry.chapterNum + "|" + entry.chapterTitle;
}

export function useClass6Progress() {
  const snap = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const recordOpen = useCallback((entry: Omit<LastWatched, "at">) => {
    try {
      const next = { ...entry, at: Date.now() };
      window.localStorage.setItem(LAST_KEY, JSON.stringify(next));
      const prev = getSnapshot().recent.filter((r) => chapterKey(r) !== chapterKey(next));
      window.localStorage.setItem(RECENT_KEY, JSON.stringify([next, ...prev].slice(0, 3)));
      window.dispatchEvent(new Event(EVENT));
    } catch {
      /* storage unavailable */
    }
  }, []);

  const setWatchState = useCallback((watchKey: string, value: boolean) => {
    try {
      const set = new Set(getSnapshot().watched);
      if (value) set.add(watchKey);
      else set.delete(watchKey);
      window.localStorage.setItem(WATCHED_KEY, JSON.stringify([...set]));
      window.dispatchEvent(new Event(EVENT));
    } catch {
      /* storage unavailable */
    }
  }, []);

  const toggleBookmark = useCallback((id: string) => {
    try {
      const set = new Set(getSnapshot().bookmarks);
      if (set.has(id)) set.delete(id);
      else set.add(id);
      window.localStorage.setItem(BOOKMARK_KEY, JSON.stringify([...set]));
      window.dispatchEvent(new Event(EVENT));
    } catch {
      /* storage unavailable */
    }
  }, []);

  const clearRecent = useCallback(() => {
    try {
      window.localStorage.removeItem(RECENT_KEY);
      window.localStorage.removeItem(LAST_KEY);
      window.dispatchEvent(new Event(EVENT));
    } catch {
      /* storage unavailable */
    }
  }, []);

  return {
    watched: snap.watched,
    last: snap.last,
    recent: snap.recent,
    bookmarks: snap.bookmarks,
    loaded: snap.loaded,
    recordOpen,
    setWatchState,
    toggleBookmark,
    clearRecent,
  };
}

"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * Browser-only watch history for the Class 6 library.
 * Stored in localStorage, so it stays on this device and browser.
 */
const WATCHED_KEY = "verlin-class6-watched-v1";
const LAST_KEY = "verlin-class6-last-v1";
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
}

interface Snapshot {
  watched: Set<string>;
  last: LastWatched | null;
  loaded: boolean;
}

const SERVER_SNAPSHOT: Snapshot = { watched: new Set(), last: null, loaded: false };
let cachedRaw: string | null = null;
let cached: Snapshot = SERVER_SNAPSHOT;

function rawState(): string {
  try {
    return (
      (window.localStorage.getItem(WATCHED_KEY) ?? "") +
      "\u0000" +
      (window.localStorage.getItem(LAST_KEY) ?? "")
    );
  } catch {
    return "\u0000";
  }
}

function getSnapshot(): Snapshot {
  const raw = rawState();
  if (raw === cachedRaw) return cached;
  const [watchedRaw, lastRaw] = raw.split("\u0000");
  let watched: string[] = [];
  try {
    const parsed = watchedRaw ? JSON.parse(watchedRaw) : [];
    if (Array.isArray(parsed)) watched = parsed.filter((x) => typeof x === "string");
  } catch {
    watched = [];
  }
  let last: LastWatched | null = null;
  try {
    const parsed = lastRaw ? (JSON.parse(lastRaw) as LastWatched) : null;
    last = parsed && typeof parsed.href === "string" ? parsed : null;
  } catch {
    last = null;
  }
  cachedRaw = raw;
  cached = { watched: new Set(watched), last, loaded: true };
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

export function useClass6Progress() {
  const snap = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const recordOpen = useCallback((entry: Omit<LastWatched, "at">) => {
    try {
      window.localStorage.setItem(LAST_KEY, JSON.stringify({ ...entry, at: Date.now() }));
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

  return { watched: snap.watched, last: snap.last, loaded: snap.loaded, recordOpen, setWatchState };
}

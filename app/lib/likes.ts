"use client";

import { useMemo, useSyncExternalStore } from "react";

/* Liked photos, saved in localStorage so they persist between visits and pages. */
const LIKES_KEY = "metrome-likes";
const listeners = new Set<() => void>();

function parse(raw: string): string[] {
  try {
    const saved = JSON.parse(raw);
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  window.addEventListener("storage", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
}

export function useLikes() {
  const raw = useSyncExternalStore(
    subscribe,
    () => localStorage.getItem(LIKES_KEY) ?? "[]",
    () => "[]"
  );
  return useMemo(() => parse(raw), [raw]);
}

export function toggleLike(src: string) {
  const prev = parse(localStorage.getItem(LIKES_KEY) ?? "[]");
  const next = prev.includes(src) ? prev.filter((s) => s !== src) : [...prev, src];
  localStorage.setItem(LIKES_KEY, JSON.stringify(next));
  listeners.forEach((l) => l());
}

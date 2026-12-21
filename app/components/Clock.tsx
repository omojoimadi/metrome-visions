"use client";

import { useSyncExternalStore } from "react";

/* One shared ticking clock for the whole page (header, footer, contact). */
let now = "";
const listeners = new Set<() => void>();
let timer: ReturnType<typeof setInterval> | null = null;

const format = () =>
  new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });

function subscribe(cb: () => void) {
  listeners.add(cb);
  if (!timer) {
    now = format();
    timer = setInterval(() => {
      now = format();
      listeners.forEach((l) => l());
    }, 1000);
  }
  return () => {
    listeners.delete(cb);
    if (!listeners.size && timer) {
      clearInterval(timer);
      timer = null;
    }
  };
}

/** Live local time, HH:MM:SS. Renders a placeholder on the server. */
export default function Clock() {
  const t = useSyncExternalStore(subscribe, () => now || format(), () => "--:--:--");
  return <span className="tabular-nums">{t}</span>;
}

"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

/**
 * Custom cursor for mouse/trackpad users. Replaces the system pointer.
 * - Default: a white dot + ring drawn with mix-blend-mode: difference, so it
 *   inverts whatever is under it and stays visible on light or dark areas.
 * - Over [data-cursor="view" | "drag" | "shoot"]: grows into a red labelled disc.
 * The animation loop only runs while the ring is catching up to the pointer.
 */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [hiddenCursor, setHiddenCursor] = useState(true);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- enable only after checking the device
    setEnabled(true);
    document.documentElement.classList.add("has-cursor");

    const target = { x: -100, y: -100 };
    const pos = { x: -100, y: -100 };
    let raf = 0;
    let current: string | null = null;
    let shown = false;

    const tick = () => {
      pos.x += (target.x - pos.x) * 0.2;
      pos.y += (target.y - pos.y) * 0.2;
      if (ring.current) ring.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      raf =
        Math.abs(target.x - pos.x) + Math.abs(target.y - pos.y) > 0.3 ? requestAnimationFrame(tick) : 0;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      target.x = e.clientX;
      target.y = e.clientY;
      if (!shown) {
        shown = true;
        pos.x = target.x;
        pos.y = target.y;
        setHiddenCursor(false);
      }
      if (dot.current) dot.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0)`;
      if (!raf) raf = requestAnimationFrame(tick);

      relabel(e.target as Element | null);
    };

    const relabel = (under: Element | null) => {
      const el = under?.closest?.("[data-cursor]");
      const next = el ? el.getAttribute("data-cursor") : null;
      if (next !== current) {
        current = next;
        setLabel(next);
      }
    };

    // Content moves under a still mouse while scrolling, so re-check what's below.
    let scrollRaf = 0;
    const onScroll = () => {
      if (!shown || scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = 0;
        relabel(document.elementFromPoint(target.x, target.y));
      });
    };
    const onLeave = () => {
      shown = false;
      setHiddenCursor(true);
    };
    const onDown = () => ring.current?.firstElementChild?.classList.add("scale-75");
    const onUp = () => {
      ring.current?.firstElementChild?.classList.remove("scale-75");
      // A click can open something (lightbox, menu) under a still mouse: re-check the label.
      setTimeout(() => relabel(document.elementFromPoint(target.x, target.y)), 80);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(scrollRaf);
      window.removeEventListener("scroll", onScroll);
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  if (!enabled) return null;

  return createPortal(
    <>
      {/* ring / label */}
      <div
        ref={ring}
        aria-hidden
        className={`pointer-events-none fixed left-0 top-0 z-[600] transition-opacity duration-300 ${label ? "" : "mix-blend-difference"} ${hiddenCursor ? "opacity-0" : "opacity-100"}`}
      >
        <div
          className={`flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full font-mono text-[10px] font-medium uppercase tracking-widest transition-[width,height,background-color,border-color,color,transform] duration-300 ease-[cubic-bezier(.22,1,.36,1)] ${
            label
              ? "h-[84px] w-[84px] border border-transparent bg-red text-white"
              : "h-10 w-10 border border-white text-transparent"
          }`}
        >
          {label}
        </div>
      </div>

      {/* dot: exact pointer position */}
      <div
        ref={dot}
        aria-hidden
        className={`pointer-events-none fixed left-0 top-0 z-[601] mix-blend-difference transition-opacity duration-200 ${
          label || hiddenCursor ? "opacity-0" : "opacity-100"
        }`}
      >
        <div className="h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" />
      </div>
    </>,
    document.body
  );
}

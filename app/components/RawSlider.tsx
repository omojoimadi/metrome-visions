"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { bebas } from "../fonts";

type Props = { src: string; alt: string };

/**
 * Drag the handle to compare the flat RAW file with the final grade.
 * The "RAW" is the same photo through a flat, desaturated filter (stand-in
 * until real before/after files are supplied). On first view the handle
 * sweeps once to show it can move.
 */
export default function RawSlider({ src, alt }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const [x, setX] = useState(50);
  const [dragging, setDragging] = useState(false);
  const drag = useRef(false);
  const [touched, setTouched] = useState(false);

  // One-time hint sweep when it scrolls into view.
  useEffect(() => {
    const el = box.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / 2200);
          // 50 → 22 → 74 → 50
          const v = 50 + Math.sin(t * Math.PI * 2) * -28 * (1 - t * 0.2);
          setX(t < 1 ? v : 50);
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  const moveTo = (clientX: number) => {
    const r = box.current!.getBoundingClientRect();
    setX(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  };

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = true;
    setDragging(true);
    setTouched(true);
    moveTo(e.clientX);
  };

  const stop = () => {
    drag.current = false;
    setDragging(false);
  };

  const onKey = (e: KeyboardEvent) => {
    const step = e.shiftKey ? 10 : 2;
    if (e.key === "ArrowLeft") setX((v) => Math.max(0, v - step));
    else if (e.key === "ArrowRight") setX((v) => Math.min(100, v + step));
    else return;
    e.preventDefault();
    setTouched(true);
  };

  return (
    <div>
      <div
        ref={box}
        onPointerDown={onDown}
        onPointerMove={(e) => drag.current && moveTo(e.clientX)}
        onPointerUp={stop}
        onPointerCancel={stop}
        data-cursor="drag"
        className="relative aspect-[4/5] w-full touch-pan-y select-none overflow-hidden rounded-[4px] bg-surface"
      >
        {/* FINAL (graded) underneath */}
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 560px, 100vw"
          className="object-cover [filter:contrast(1.08)_saturate(1.15)]"
          draggable={false}
        />
        {/* RAW on top, clipped to the left of the handle */}
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - x}% 0 0)` }}>
          <Image
            src={src}
            alt=""
            fill
            sizes="(min-width: 1024px) 560px, 100vw"
            className="object-cover [filter:saturate(0.3)_contrast(0.68)_brightness(1.12)_sepia(0.12)]"
            draggable={false}
          />
          {/* faint grid, like an editor's crop overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.12)_1px,transparent_1px)] bg-[size:33.33%_33.33%]" />
        </div>

        {/* labels */}
        <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-ink/75 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-cream">
          RAW · straight out of camera
        </span>
        <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-red px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-white">
          Final grade
        </span>

        {/* handle */}
        <div className="pointer-events-none absolute inset-y-0 w-0" style={{ left: `${x}%` }}>
          <div className="absolute inset-y-0 -left-px w-[2px] bg-cream shadow-[0_0_12px_rgba(0,0,0,.4)]" />
          <div
            role="slider"
            tabIndex={0}
            aria-label="Compare RAW and final edit"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(x)}
            onKeyDown={onKey}
            className={`pointer-events-auto absolute left-0 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-cream bg-ink/80 text-cream outline-none transition-transform focus-visible:ring-2 focus-visible:ring-red ${
              dragging ? "scale-90" : ""
            }`}
          >
            <span aria-hidden className="text-[16px]">‹ ›</span>
          </div>
        </div>

        {!touched && (
          <span className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-ink/80 px-4 py-2 font-mono text-[10px] uppercase tracking-widest text-cream">
            ⟷ Drag to see the edit
          </span>
        )}
      </div>

      {/* readout under the frame */}
      <div className="mt-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-muted">
        <span>
          RAW <span className="text-cream">{Math.round(x)}%</span>
        </span>
        <span className={`${bebas.className} text-[18px] tracking-normal text-cream/40`}>Light · colour · mood</span>
        <span>
          Final <span className="text-red">{100 - Math.round(x)}%</span>
        </span>
      </div>
    </div>
  );
}

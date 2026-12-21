"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { grotesk, marker } from "../fonts";
import { shots, slugOf } from "../lib/shots";
import { Arrow } from "./Icon";

const COLS = 9;
const ROWS = 5;
/** Per-tile print size inside its cell, so the wall reads as loose prints, not a grid. */
const SCALES = [1, 0.74, 0.9, 0.68, 0.84, 0.96, 0.78];
/** Horizontal nudge inside the cell (fraction of the free space). */
const NUDGE = [0.5, 0.1, 0.85, 0.3, 0.65, 0.95, 0.2];

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;
const mod = (a: number, n: number) => ((a % n) + n) % n;

type Tile = { key: string; c: number; r: number; shot: (typeof shots)[number]; scale: number; nudge: number };

const TILES: Tile[] = [];
for (let c = 0; c < COLS; c++) {
  for (let r = 0; r < ROWS; r++) {
    const i = c * ROWS + r;
    TILES.push({
      key: `${c}-${r}`,
      c,
      r,
      shot: shots[(c * 4 + r * 7) % shots.length],
      scale: SCALES[i % SCALES.length],
      nudge: NUDGE[(i * 3) % NUDGE.length],
    });
  }
}

/**
 * Home hero: an endless wall of prints that drifts on its own and can be
 * dragged in any direction (it wraps around). Each print opens its story.
 * Giant type and camera readouts sit on top, framed like a viewfinder.
 */
export default function Hero() {
  const section = useRef<HTMLElement>(null);
  const tiles = useRef<(HTMLDivElement | null)[]>([]);
  const timecode = useRef<HTMLSpanElement>(null);
  const [dragged, setDragged] = useState(false);

  useEffect(() => {
    const root = section.current;
    if (!root) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

    let W = 240;
    let H = 312;
    const measure = () => {
      const vw = innerWidth;
      W = vw < 640 ? 150 : Math.max(230, vw / 8);
      H = W * 1.3;
      tiles.current.forEach((t) => {
        if (!t) return;
        t.style.width = `${W}px`;
        t.style.height = `${H}px`;
      });
    };

    // offset, velocity, drift
    let ox = 0;
    let oy = 0;
    let vx = 0;
    let vy = 0;
    const DRIFT_X = still ? 0 : -0.35;
    const DRIFT_Y = still ? 0 : -0.18;
    let hovering = false;
    let drag: { lx: number; ly: number; moved: number; id: number } | null = null;
    let suppressClick = false;

    const place = () => {
      const tw = COLS * W;
      const th = ROWS * H;
      for (let i = 0; i < TILES.length; i++) {
        const el = tiles.current[i];
        if (!el) continue;
        const { c, r } = TILES[i];
        const x = mod(c * W + ox, tw) - W;
        const y = mod(r * H + (c % 2) * H * 0.5 + oy, th) - H;
        el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }
    };

    const start = performance.now();
    let raf = 0;
    let visible = true;
    const tick = (now: number) => {
      raf = 0;
      if (!drag) {
        // ease a throw back toward the idle drift; nearly stop under the mouse
        const k = hovering ? 0.15 : 1;
        vx += (DRIFT_X * k - vx) * 0.04;
        vy += (DRIFT_Y * k - vy) * 0.04;
        ox += vx;
        oy += vy;
      }
      place();
      if (timecode.current) {
        const f = Math.floor(((now - start) / 1000) * 25);
        const p = (n: number) => String(n).padStart(2, "0");
        timecode.current.textContent = `${p(Math.floor(f / 90000))}:${p(Math.floor(f / 1500) % 60)}:${p(Math.floor(f / 25) % 60)}:${p(f % 25)}`;
      }
      if (visible) raf = requestAnimationFrame(tick);
    };
    const run = () => {
      if (!raf && visible) raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting && !document.hidden;
      run();
    });
    io.observe(root);
    const onVis = () => {
      visible = !document.hidden;
      run();
    };

    const wall = root.querySelector<HTMLElement>("[data-wall]")!;
    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      drag = { lx: e.clientX, ly: e.clientY, moved: 0, id: e.pointerId };
      vx = vy = 0;
    };
    const onMove = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.lx;
      // touch: the browser owns vertical swipes (page scroll), so only pan sideways
      const dy = e.pointerType === "touch" ? 0 : e.clientY - drag.ly;
      drag.lx = e.clientX;
      drag.ly = e.clientY;
      drag.moved += Math.abs(dx) + Math.abs(dy);
      ox += dx;
      oy += dy;
      vx = dx;
      vy = dy;
      if (drag.moved > 6) {
        if (!wall.hasPointerCapture(e.pointerId)) wall.setPointerCapture(e.pointerId);
        root.classList.add("is-dragging");
      }
    };
    const onUp = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      if (drag.moved > 6) {
        suppressClick = true;
        setDragged(true);
      }
      drag = null;
      root.classList.remove("is-dragging");
    };
    const onClick = (e: MouseEvent) => {
      if (suppressClick) {
        e.preventDefault();
        e.stopPropagation();
        suppressClick = false;
      }
    };
    const onEnter = () => (hovering = true);
    const onLeave = () => (hovering = false);

    measure();
    place();
    run();
    addEventListener("resize", measure);
    document.addEventListener("visibilitychange", onVis);
    wall.addEventListener("pointerdown", onDown);
    wall.addEventListener("pointermove", onMove);
    wall.addEventListener("pointerup", onUp);
    wall.addEventListener("pointercancel", onUp);
    wall.addEventListener("click", onClick, true);
    wall.addEventListener("pointerenter", onEnter);
    wall.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      removeEventListener("resize", measure);
      document.removeEventListener("visibilitychange", onVis);
      wall.removeEventListener("pointerdown", onDown);
      wall.removeEventListener("pointermove", onMove);
      wall.removeEventListener("pointerup", onUp);
      wall.removeEventListener("pointercancel", onUp);
      wall.removeEventListener("click", onClick, true);
      wall.removeEventListener("pointerenter", onEnter);
      wall.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <section ref={section} className="hero relative h-[100svh] min-h-[600px] select-none overflow-hidden bg-ink">
      {/* THE WALL */}
      <div data-wall data-cursor="drag" className="absolute inset-0 touch-pan-y">
        {TILES.map((t, i) => {
          const cx = t.c - (COLS - 1) / 2;
          const cy = t.r - (ROWS - 1) / 2;
          const size = t.scale * 82;
          return (
            <div
              key={t.key}
              ref={(el) => {
                tiles.current[i] = el;
              }}
              className="absolute left-0 top-0 h-[312px] w-[240px] will-change-transform"
              style={{ transform: `translate3d(${t.c * 240 - 240}px, ${t.r * 312 - 312}px, 0)` }}
            >
              <div
                className="wall-in absolute"
                style={{
                  ...delay(Math.round(Math.hypot(cx, cy) * 90)),
                  width: `${size}%`,
                  height: `${size}%`,
                  left: `${(100 - size) * t.nudge}%`,
                  top: `${(100 - size) * (1 - t.nudge)}%`,
                }}
              >
                <Link
                  href={`/work/${slugOf(t.shot)}`}
                  transitionTypes={["shutter"]}
                  draggable={false}
                  onDragStart={(e) => e.preventDefault()}
                  aria-label={`${t.shot.title}: open the story`}
                  tabIndex={t.c >= 2 && t.c <= 6 && t.r >= 1 && t.r <= 3 ? 0 : -1}
                  className="group flex h-full w-full flex-col"
                >
                  <span className="relative block min-h-0 flex-1 overflow-hidden bg-surface">
                    <Image
                      src={t.shot.src}
                      alt=""
                      fill
                      draggable={false}
                      loading="eager"
                      sizes="(min-width: 640px) 320px, 200px"
                      className="object-cover brightness-[.5] saturate-[.8] transition-[filter,transform] duration-500 group-hover:scale-[1.04] group-hover:brightness-100 group-hover:saturate-100 group-focus-visible:brightness-100"
                    />
                  </span>
                  <span className="mt-1.5 flex justify-between gap-2 font-mono text-[9px] uppercase tracking-widest text-cream/40 transition-colors group-hover:text-cream">
                    <span className="truncate">{t.shot.title}</span>
                    <span className="shrink-0">FR.{String(shots.indexOf(t.shot) + 1).padStart(2, "0")}</span>
                  </span>
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* readability: darken toward the bottom where the title sits */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgba(13,11,10,.92) 0%, rgba(13,11,10,.55) 32%, rgba(13,11,10,0) 60%), radial-gradient(ellipse at center, rgba(13,11,10,0) 40%, rgba(13,11,10,.6) 100%)",
        }}
      />

      {/* VIEWFINDER */}
      <div aria-hidden className="pointer-events-none absolute inset-3 top-[64px] md:inset-6 md:top-[76px]">
        {["left-0 top-0 border-l border-t", "right-0 top-0 border-r border-t", "bottom-0 left-0 border-b border-l", "bottom-0 right-0 border-b border-r"].map((c) => (
          <span key={c} className={`absolute h-5 w-5 border-cream/80 ${c}`} />
        ))}
        <div className="fade-up absolute inset-x-6 top-2 flex justify-between font-mono text-[10px] uppercase tracking-widest text-cream/80" style={delay(300)}>
          <span className="flex items-center gap-2">
            <span className="rec-dot h-1.5 w-1.5 rounded-full bg-red" /> Rec <span ref={timecode}>00:00:00:00</span>
          </span>
          <span className="hidden sm:block">Mon A · {shots.length} stories · 4K</span>
        </div>
        <span className="absolute left-1/2 top-1/2 h-6 w-px -translate-x-1/2 -translate-y-1/2 bg-cream/40" />
        <span className="absolute left-1/2 top-1/2 h-px w-6 -translate-x-1/2 -translate-y-1/2 bg-cream/40" />
      </div>

      {/* DRAG HINT */}
      <div
        aria-hidden
        className={`pointer-events-none absolute left-1/2 top-[30%] -translate-x-1/2 md:top-[calc(50%+28px)] transition-opacity duration-700 ${dragged ? "opacity-0" : "opacity-100"}`}
      >
        <span
          className="fade-up flex items-center gap-2 whitespace-nowrap rounded-full border border-cream/25 bg-ink/60 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-cream backdrop-blur-sm"
          style={delay(1100)}
        >
          <span className="drag-nudge"><Arrow dir="left-right" /></span> Drag the wall
        </span>
      </div>

      {/* TITLE + CTAS */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 px-6 pb-8 md:px-12 md:pb-12">
        <h1 className={`${grotesk.className} text-[15vw] font-extrabold uppercase leading-[0.84] tracking-[-0.055em] text-cream md:text-[8.6vw]`}>
          <span className="word-mask">
            <span style={delay(200)}>Real moments.</span>
          </span>
          <br />
          <span className="word-mask">
            <span style={delay(340)}>
              <span className={`${marker.className} mr-[0.15em] inline-block -rotate-3 text-[0.72em] normal-case tracking-normal text-red`}>
                beautiful
              </span>
              memories.
            </span>
          </span>
        </h1>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-5">
          <p className="fade-up max-w-[380px] text-[14px] leading-[1.6] text-cream/70 md:text-[15px]" style={delay(700)}>
            Weddings, portraits and stories, shot with real emotion and a timeless eye. Pick a
            print to open its story.
          </p>
          <div className="fade-up pointer-events-auto flex w-full gap-3 sm:w-auto" style={delay(850)}>
            <Link
              href="/work"
              transitionTypes={["shutter"]}
              className="hidden h-12 items-center rounded-full border border-cream/30 px-6 text-[14px] font-bold text-cream transition-colors hover:border-cream sm:flex"
            >
              See the work
            </Link>
            <Link
              href="/contact"
              transitionTypes={["shutter"]}
              className="flex h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-red px-6 text-[14px] font-bold text-white transition-colors hover:bg-[#ff2d3b] sm:w-auto"
            >
              Book a session <Arrow />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

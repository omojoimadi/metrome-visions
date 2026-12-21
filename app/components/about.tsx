"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { bebas, serif } from "../fonts";
import { Arrow } from "./Icon";

/** Words wrapped in *asterisks* render in the red italic serif. */
const TEXT =
  "I don't chase perfect poses. I wait for the *in-between* — the glance, the laugh, the breath before the vows. *Light*, *patience*, and a little nerve. That's the whole method.";

const rand = (i: number, salt: number) => {
  const v = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return v - Math.floor(v);
};

// Start states, as fractions of the screen so the scatter fills any size.
const words = TEXT.split(" ").map((raw, i) => ({
  word: raw.replace(/\*/g, ""),
  key: raw.startsWith("*"),
  outline: i % 3 === 1,
  x: (rand(i, 1) - 0.5) * 1.5, // × viewport width
  y: (rand(i, 2) - 0.5) * 1.3 + 0.35, // × viewport height
  rz: (rand(i, 3) - 0.5) * 320,
  rx: (rand(i, 4) - 0.5) * 140,
  ry: (rand(i, 5) - 0.5) * 140,
  s: 0.35 + rand(i, 6) * 2.2,
}));

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

const REPEL_R = 340; // px: how close the pointer has to be to push a word
const REPEL_F = 150; // px: max push
// Phones: words travel far less (no pile-ups on a narrow screen) and a tap pushes them.
const TOUCH = { spread: 0.22, spin: 0.12, tilt: 0, grow: 0.2, land: 0.6, r: 150, f: 80 };
const MOUSE = { spread: 1, spin: 1, tilt: 1, grow: 1, land: 0.85, r: REPEL_R, f: REPEL_F };



export default function About() {
  const para = useRef<HTMLParagraphElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);

  /**
   * One loop drives both effects, and only runs while something is moving:
   * 1. scroll: every word flies in from its scattered start (3D spin + scale)
   * 2. pointer: once assembled, words scatter away from the cursor and drift back
   */
  useEffect(() => {
    const el = para.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const touch = window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 768;
    const m = touch ? TOUCH : MOUSE;
    const n = words.length;
    const push = words.map(() => ({ x: 0, y: 0, tx: 0, ty: 0 }));
    let centers: { x: number; y: number }[] = [];
    let pointer: { x: number; y: number } | null = null;
    let p = -1;
    let raf = 0;
    let active = false;

    // word centres relative to the paragraph, measured with no transforms applied
    const measure = () => {
      const saved = wordRefs.current.map((w) => w?.style.transform ?? "");
      wordRefs.current.forEach((w) => w && (w.style.transform = "none"));
      const pr = el.getBoundingClientRect();
      centers = wordRefs.current.map((w) => {
        const r = w!.getBoundingClientRect();
        return { x: r.left - pr.left + r.width / 2, y: r.top - pr.top + r.height / 2 };
      });
      wordRefs.current.forEach((w, i) => w && (w.style.transform = saved[i]));
    };

    const frame = () => {
      raf = 0;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const rect = el.getBoundingClientRect();
      p = clamp01((vh - rect.top) / (vh * m.land));

      let moving = false;
      for (let i = 0; i < n; i++) {
        const w = wordRefs.current[i];
        if (!w) continue;
        const s = words[i];
        const t = easeOut(clamp01((p - (i / n) * 0.45) / 0.55));
        const k = 1 - t;

        // pointer repel (only once the word has landed)
        const q = push[i];
        q.tx = q.ty = 0;
        if (pointer && t > 0.98 && centers[i]) {
          const dx = centers[i].x - pointer.x;
          const dy = centers[i].y - pointer.y;
          const d = Math.hypot(dx, dy);
          if (d < m.r && d > 0.01) {
            const f = (1 - d / m.r) * m.f;
            q.tx = (dx / d) * f;
            q.ty = (dy / d) * f;
          }
        }
        q.x += (q.tx - q.x) * 0.18;
        q.y += (q.ty - q.y) * 0.18;
        if (Math.abs(q.tx - q.x) + Math.abs(q.ty - q.y) > 0.2) moving = true;

        const x = s.x * vw * k * m.spread + q.x;
        const y = s.y * vh * k * m.spread + q.y;
        const spin = (q.x - q.y) * 0.25; // a little wobble while pushed
        w.style.transform =
          k > 0.001 || Math.abs(q.x) + Math.abs(q.y) > 0.1
            ? `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotateX(${(s.rx * k * m.tilt).toFixed(1)}deg) rotateY(${(s.ry * k * m.tilt).toFixed(1)}deg) rotate(${(s.rz * k * m.spin + spin).toFixed(1)}deg) scale(${(1 + (s.s - 1) * k * m.grow).toFixed(3)})`
            : "none";
        w.style.opacity = (0.15 + 0.85 * t).toFixed(3);
        // outlined words fill in as they land
        if (s.outline) w.classList.toggle("word-outline", t < 0.9);
      }
      if (moving) raf = requestAnimationFrame(frame);
    };

    const kick = () => {
      if (active && !raf) raf = requestAnimationFrame(frame);
    };
    const onMove = (e: PointerEvent) => {
      const pr = el.getBoundingClientRect();
      pointer = { x: e.clientX - pr.left, y: e.clientY - pr.top };
      kick();
    };
    const onLeave = () => {
      pointer = null;
      kick();
    };
    // touch has no hover: a tap knocks the nearby words aside, then they settle back
    let tapTimer = 0;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "touch") return;
      onMove(e);
      window.clearTimeout(tapTimer);
      tapTimer = window.setTimeout(onLeave, 450);
    };

    const io = new IntersectionObserver(
      ([e]) => {
        active = e.isIntersecting;
        if (active) {
          measure();
          kick();
        }
      },
      { rootMargin: "300px 0px" }
    );
    io.observe(el);
    measure();
    frame();
    const onResize = () => {
      measure();
      kick();
    };
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", onResize);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    el.addEventListener("pointerdown", onDown);
    return () => {
      window.clearTimeout(tapTimer);
      el.removeEventListener("pointerdown", onDown);
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", onResize);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <section className="relative overflow-hidden px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-[1280px]">
        <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-muted">
          <span className="flex items-center gap-2">
            <span className="h-px w-8 bg-red" /> SC.01 — Ways of seeing
          </span>
          <span>Est. 2014</span>
        </div>

        <p
          ref={para}
          className={`${bebas.className} mt-12 text-[46px] uppercase leading-[0.98] [perspective:900px] sm:text-[68px] md:text-[88px] lg:text-[104px]`}
          aria-label={TEXT.replace(/\*/g, "")}
        >
          {words.map((w, i) => (
            <span key={i} aria-hidden>
              <span
                ref={(node) => {
                  wordRefs.current[i] = node;
                }}
                className={`fly-word ${w.key ? `${serif.className} normal-case text-red` : ""}`}
              >
                {w.word}
              </span>{" "}
            </span>
          ))}
        </p>
        <p className="mt-6 font-mono text-[11px] uppercase tracking-widest text-muted">
          <span className="[@media(pointer:coarse)]:hidden">
            <Arrow dir="up-left" /> Try moving through the words
          </span>
          <span className="hidden [@media(pointer:coarse)]:inline">
            <Arrow dir="up" /> Tap the words
          </span>
        </p>

        {/* hand-off to the About page */}
        <div className="mt-20 flex flex-wrap items-end justify-between gap-8 border-t border-line pt-8">
          <p className="max-w-[520px] text-[16px] leading-[1.7] text-cream/75">
            A small team of photographers turning real moments into timeless stories. We shoot
            quietly, light naturally, and deliver galleries you&apos;ll actually go back to.
          </p>
          <Link
            href="/about"
            transitionTypes={["shutter"]}
            className="group flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest text-cream"
          >
            <span className="link-u">More about us</span>
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/40 transition-colors group-hover:border-red group-hover:bg-red"><Arrow /></span>
          </Link>
        </div>
      </div>
    </section>
  );
}

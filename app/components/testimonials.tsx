"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { bebas, serif } from "../fonts";
import Reveal from "./Reveal";
import { Arrow } from "./Icon";

const SLIDE_MS = 7000;

const testimonials = [
  {
    name: "Emma Wilson",
    role: "Wedding · 2025",
    image: "/images/photo-1.jpg",
    quote:
      "Every photo felt natural, emotional, and truly us. You didn't just capture our wedding, you captured the little moments we didn't even know happened.",
  },
  {
    name: "Daniel Carter",
    role: "Commercial · 2025",
    image: "/images/photo-4.jpg",
    quote:
      "Professional, creative and incredibly easy to work with. He understood our vision and turned it into photographs that beat every expectation.",
  },
  {
    name: "Sofia Rossi",
    role: "Wedding · 2024",
    image: "/images/about-2.jpg",
    quote:
      "We barely noticed the camera all day, yet every important moment is in the gallery. Looking through it felt like reliving the whole thing.",
  },
  {
    name: "Priya Nair",
    role: "Event · 2024",
    image: "/images/photo-3.jpg",
    quote:
      "Fast, friendly and somehow everywhere at once. Our guests still talk about how natural the photos look, and we had the gallery within days.",
  },
  {
    name: "Liam Brooks",
    role: "Travel · 2023",
    image: "/images/ghazi.jpg",
    quote:
      "He found angles and light I would have walked right past. The photos from our trip are the first thing I show anyone now.",
  },
];

/** One quote at a time, big. Auto-advances while on screen; hover pauses. */
export default function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const root = useRef<HTMLElement>(null);
  const n = testimonials.length;
  const go = (k: number) => setI((k + n) % n);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !visible) return;
    const t = setTimeout(() => setI((k) => (k + 1) % n), SLIDE_MS);
    return () => clearTimeout(t);
  }, [i, paused, visible, n]);

  const t = testimonials[i];

  return (
    <section
      ref={root}
      className="border-y border-line bg-surface px-5 py-28 md:px-10 md:py-40"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto max-w-[1280px]">
        <Reveal variant="focus" className="flex items-end justify-between gap-6">
          <div>
            <p className="mb-6 flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-muted">
              <span className="h-px w-8 bg-red" /> SC.03 — Kind words
            </p>
            <h2 className={`${bebas.className} text-[56px] uppercase leading-[0.9] md:text-[96px]`}>
              In their <span className={`${serif.className} normal-case text-red`}>words</span>
            </h2>
          </div>
          <p className="font-mono text-[12px] tabular-nums text-muted">
            <span className="text-cream">{String(i + 1).padStart(2, "0")}</span> / {String(n).padStart(2, "0")}
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_380px] lg:gap-16">
          <div aria-live="polite">
            <blockquote key={i} className="animate-quote">
              <p className={`${serif.className} text-[30px] leading-[1.2] text-cream sm:text-[40px] md:text-[54px]`}>
                &ldquo;{t.quote}&rdquo;
              </p>
              <footer className="mt-10 flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-red font-mono text-[13px] text-white">
                  {t.name
                    .split(" ")
                    .map((p) => p[0])
                    .join("")}
                </span>
                <div>
                  <p className={`${bebas.className} text-[26px] leading-none`}>{t.name}</p>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-widest text-muted">{t.role}</p>
                </div>
              </footer>
            </blockquote>
          </div>

          <div className="relative hidden h-[460px] overflow-hidden rounded-[6px] lg:block">
            {testimonials.map((x, k) => (
              <Image
                key={x.image + k}
                src={x.image}
                alt=""
                fill
                sizes="380px"
                className={`object-cover transition-[opacity,transform] duration-1000 ${
                  k === i ? "scale-100 opacity-100" : "scale-110 opacity-0"
                }`}
              />
            ))}
          </div>
        </div>

        {/* controls */}
        <div className="mt-14 flex items-center gap-6">
          <div className="flex flex-1 gap-2">
            {testimonials.map((x, k) => (
              <button
                key={x.name}
                type="button"
                onClick={() => go(k)}
                aria-label={`Show review from ${x.name}`}
                aria-current={k === i}
                className="relative h-6 flex-1"
              >
                <span className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 overflow-hidden bg-cream/15">
                  {k === i && (
                    <span
                      key={`${i}-${paused}-${visible}`}
                      className="shot-progress absolute inset-0 bg-red"
                      style={
                        {
                          "--shot-ms": `${SLIDE_MS}ms`,
                          animationPlayState: paused || !visible ? "paused" : "running",
                        } as CSSProperties
                      }
                    />
                  )}
                  {k < i && <span className="absolute inset-0 bg-cream/50" />}
                </span>
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => go(i - 1)}
              aria-label="Previous review"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-line transition-colors hover:border-cream"
            >
              <Arrow dir="left" />
            </button>
            <button
              type="button"
              onClick={() => go(i + 1)}
              aria-label="Next review"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-cream text-ink transition-colors hover:bg-white"
            >
              <Arrow />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

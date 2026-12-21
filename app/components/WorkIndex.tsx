"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { grotesk, marker } from "../fonts";
import { exifLine, shots, slugOf, type Shot } from "../lib/shots";
import { getStory } from "../lib/stories";
import { Viewfinder } from "./Portfolio";

const pad = (n: number) => String(n).padStart(2, "0");
const CATEGORIES = ["All", ...Array.from(new Set(shots.map((s) => s.category)))];

/**
 * The /work page body. Filter chips with counts, and two views:
 *  - Index: big title rows; hovering one plays it on the sticky "monitor"
 *  - Contact sheet: a grid of viewfinder frames
 */
export default function WorkIndex() {
  const [filter, setFilter] = useState("All");
  const [view, setView] = useState<"index" | "sheet">("index");
  const [hover, setHover] = useState<Shot | null>(null);

  const list = useMemo(() => (filter === "All" ? shots : shots.filter((s) => s.category === filter)), [filter]);
  const count = (c: string) => (c === "All" ? shots.length : shots.filter((s) => s.category === c).length);

  return (
    <>
      {/* sticky toolbar */}
      <div className="-mx-5 border-b border-ink bg-cream/95 px-5 pb-3 md:sticky md:top-0 md:z-30 md:-mx-10 md:px-10 md:pt-[72px]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:px-0" role="group" aria-label="Filter by category">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setFilter(c)}
                aria-pressed={filter === c}
                className={`shrink-0 border px-3 py-2 font-mono text-[10px] uppercase tracking-widest transition-colors ${
                  filter === c ? "border-ink bg-ink text-cream" : "border-ink/20 hover:border-ink"
                }`}
              >
                {c} <sup className="ml-0.5 opacity-60">{count(c)}</sup>
              </button>
            ))}
          </div>
          <div className="flex gap-5 font-mono text-[10px] uppercase tracking-widest" role="group" aria-label="View">
            {(["index", "sheet"] as const).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setView(v)}
                aria-pressed={view === v}
                className={`border-b pb-0.5 transition-colors ${view === v ? "border-ink" : "border-transparent text-ink/50 hover:text-ink"}`}
              >
                {v === "index" ? "Index" : "Contact sheet"}
              </button>
            ))}
          </div>
        </div>
      </div>

      {view === "index" ? (
        <div className="grid grid-cols-1 gap-10 pt-6 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <div className="hidden grid-cols-[70px_1fr_80px_120px] border-b border-ink/15 py-3 font-mono text-[10px] uppercase tracking-widest text-ink/50 md:grid">
              <span>Take</span>
              <span>Title / Category</span>
              <span>Year</span>
              <span className="text-right">Exposure</span>
            </div>
            <ul onMouseLeave={() => setHover(null)}>
              {list.map((s) => {
                const n = shots.indexOf(s);
                const story = getStory(slugOf(s));
                const on = hover === s;
                return (
                  <li key={s.src} className="border-b border-ink/15">
                    <Link
                      href={`/work/${slugOf(s)}`}
                      transitionTypes={["shutter"]}
                      onMouseEnter={() => setHover(s)}
                      onFocus={() => setHover(s)}
                      data-cursor="story"
                      className="group relative grid grid-cols-[50px_1fr] items-center gap-x-2 py-5 md:grid-cols-[70px_1fr_80px_120px] md:py-6"
                    >
                      {/* bracket marks on the hovered row */}
                      {["left-0 top-1 border-l border-t", "right-0 top-1 border-r border-t", "bottom-1 left-0 border-b border-l", "bottom-1 right-0 border-b border-r"].map((c) => (
                        <span key={c} aria-hidden className={`absolute h-3 w-3 border-ink transition-opacity ${on ? "opacity-100" : "opacity-0"} ${c}`} />
                      ))}
                      <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-ink/50">
                        {on && <span className="rec-dot h-1.5 w-1.5 rounded-full bg-red" />}
                        TK.{pad(n + 1)}
                      </span>
                      <span>
                        <span
                          className={`${grotesk.className} block text-[40px] font-semibold leading-[0.95] tracking-[-0.045em] transition-transform duration-500 md:text-[64px] ${
                            on ? "translate-x-3 text-red" : ""
                          }`}
                        >
                          {s.title}
                        </span>
                        <span className="mt-1.5 block font-mono text-[10px] uppercase tracking-widest text-ink/60">
                          {s.category} · {story?.location}
                        </span>
                      </span>
                      <span className="hidden font-mono text-[10px] tracking-widest text-ink/60 md:block">
                        {story?.date.split(" ")[1]}
                      </span>
                      <span className="hidden text-right font-mono text-[10px] tracking-widest text-ink/60 md:block">
                        {s.shutter} · {s.aperture}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* monitor */}
          <div className="hidden lg:block">
            <div className="sticky top-[150px]">
              <div className="group relative aspect-[4/3] overflow-hidden bg-ink">
                {shots.map((s) => (
                  <Image
                    key={s.src}
                    src={s.src}
                    alt=""
                    fill
                    sizes="40vw"
                    className={`object-cover transition-opacity duration-300 ${hover === s ? "opacity-100" : "opacity-0"}`}
                  />
                ))}
                {!hover && (
                  <span className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-cream/50">Standby</span>
                    <span className={`${marker.className} mt-1 text-[26px] text-[#f5d742]`}>pick a frame</span>
                  </span>
                )}
                <span aria-hidden className="pointer-events-none absolute inset-3">
                  {["left-0 top-0 border-l border-t", "right-0 top-0 border-r border-t", "bottom-0 left-0 border-b border-l", "bottom-0 right-0 border-b border-r"].map((c) => (
                    <span key={c} className={`absolute h-4 w-4 border-white/80 ${c}`} />
                  ))}
                  <span className="absolute left-6 top-1 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-white">
                    <span className={`h-1.5 w-1.5 rounded-full ${hover ? "rec-dot bg-red" : "bg-white/50"}`} />
                    {hover ? "Rec" : "Stby"}
                  </span>
                  <span className="absolute right-6 top-1 font-mono text-[10px] uppercase tracking-widest text-white">
                    Mon A · {hover ? `TK.${pad(shots.indexOf(hover) + 1)}` : "TK.--"}
                  </span>
                  <span className="absolute bottom-1 left-6 font-mono text-[10px] tracking-widest text-white/90">
                    {hover ? exifLine(hover) : "--mm · f/-- · 1/--"}
                  </span>
                </span>
              </div>
              <div className="mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-ink/60">
                <span className={`${grotesk.className} text-[15px] font-semibold normal-case tracking-[-0.02em] text-ink`}>
                  {hover ? hover.title : "—"}
                </span>
                <span>{hover ? hover.category : ""}</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-x-6 gap-y-12 pt-10 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((s) => {
            const n = shots.indexOf(s);
            const story = getStory(slugOf(s));
            return (
              <Link
                key={s.src}
                href={`/work/${slugOf(s)}`}
                transitionTypes={["shutter"]}
                data-cursor="story"
                className="group sheet-in block"
                style={{ animationDelay: `${(list.indexOf(s) % 6) * 60}ms` }}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-ink">
                  <Image
                    src={s.src}
                    alt={s.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.05]"
                  />
                  <Viewfinder take={`TK.${pad(n + 1)}`} exposure={`${s.shutter} · ${s.aperture}`} />
                </div>
                <div className="mt-3 flex items-start justify-between gap-3">
                  <p className="flex items-start gap-1.5">
                    <sup className="mt-2 font-mono text-[9px] text-ink/50">{pad(n + 1)}</sup>
                    <span>
                      <span className={`${grotesk.className} block text-[24px] font-semibold leading-tight tracking-[-0.04em] transition-colors group-hover:text-red`}>
                        {s.title}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-widest text-ink/60">{s.category}</span>
                    </span>
                  </p>
                  <span className="mt-1 font-mono text-[10px] tracking-widest text-ink/60">{story?.date.split(" ")[1]}</span>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </>
  );
}

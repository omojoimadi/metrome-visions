"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart } from "./Lightbox";
import Reveal from "./Reveal";
import { grotesk, marker } from "../fonts";
import { toggleLike, useLikes } from "../lib/likes";
import { exifLine, shots, slugOf } from "../lib/shots";
import { getStory } from "../lib/stories";
import { Arrow } from "./Icon";

const pad = (n: number) => String(n).padStart(2, "0");

/** How many shoots the home page shows; the rest are on /work. */
const SHOWN = 6;

/**
 * Staggered two-column layout: big and small frames alternate sides and the
 * small one drops lower, so the eye zig-zags down the page.
 */
const LAYOUT = [
  { card: "md:col-span-8", frame: "aspect-[16/10]" },
  { card: "md:col-span-4 md:mt-[22vw]", frame: "aspect-[4/5]" },
  { card: "md:col-span-5", frame: "aspect-[4/5]" },
  { card: "md:col-span-7 md:mt-[12vw]", frame: "aspect-[3/2]" },
  { card: "md:col-span-6 md:col-start-2", frame: "aspect-[3/2]" },
  { card: "md:col-span-4 md:col-start-9 md:mt-[16vw]", frame: "aspect-[4/5]" },
];

/** Viewfinder corners + STBY/REC, take number and exposure over a frame. */
export function Viewfinder({ take, exposure }: { take: string; exposure?: string }) {
  return (
    <span aria-hidden className="pointer-events-none absolute inset-3 md:inset-4">
      {["left-0 top-0 border-l border-t", "right-0 top-0 border-r border-t", "bottom-0 left-0 border-b border-l", "bottom-0 right-0 border-b border-r"].map((c) => (
        <span key={c} className={`absolute h-4 w-4 border-white/90 ${c}`} />
      ))}
      <span className="absolute left-6 top-1 flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-widest text-white">
        <span className="h-1.5 w-1.5 rounded-full bg-white/70 transition-colors group-hover:bg-red" />
        <span className="group-hover:hidden">Stby</span>
        <span className="hidden group-hover:inline">Rec</span>
      </span>
      <span className="absolute right-6 top-1 font-mono text-[10px] font-medium uppercase tracking-widest text-white">
        {take}
      </span>
      {exposure && (
        <span className="absolute bottom-1 left-6 font-mono text-[10px] tracking-widest text-white/90">{exposure}</span>
      )}
    </span>
  );
}

/**
 * Selected work on a cream section: each shoot in a viewfinder frame,
 * opening its story page with the shutter transition.
 */
export default function Portfolio() {
  const likes = useLikes();

  return (
    <section className="bg-cream px-5 py-24 text-ink [--bg:#f3ede2] md:px-10 md:py-32">
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <div className="flex items-end justify-between gap-6 border-b border-ink pb-5">
            <h2 className={`${grotesk.className} text-[64px] font-extrabold uppercase leading-[0.85] tracking-[-0.05em] md:text-[140px] lg:text-[170px]`}>
              Selected{" "}
              <span className={`${marker.className} inline-block -rotate-2 text-[0.55em] normal-case tracking-normal text-red`}>
                work
              </span>
            </h2>
            <span className="mb-2 hidden shrink-0 font-mono sm:block text-[11px] uppercase tracking-widest text-ink/60">
              {pad(SHOWN)} / {pad(shots.length)}
            </span>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-16 md:mt-20 md:grid-cols-12 md:gap-y-24">
          {shots.slice(0, SHOWN).map((s, n) => {
            const slug = slugOf(s);
            const story = getStory(slug);
            const liked = likes.includes(s.src);
            const l = LAYOUT[n];
            return (
              <Reveal key={s.src} delay={(n % 2) * 120} className={`group ${l.card}`}>
                <Link
                  href={`/work/${slug}`}
                  transitionTypes={["shutter"]}
                  data-cursor="story"
                  aria-label={`Open the ${s.title} story`}
                  className={`relative block overflow-hidden bg-ink ${l.frame}`}
                >
                  <Image
                    src={s.src}
                    alt={s.title}
                    fill
                    sizes={n % 2 === 0 ? "(min-width: 768px) 60vw, 100vw" : "(min-width: 768px) 35vw, 100vw"}
                    className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04]"
                  />
                  <Viewfinder take={`TK.${pad(n + 1)}`} exposure={`${s.shutter} · ${s.aperture}`} />
                  <span className="pointer-events-none absolute bottom-4 right-4 flex h-10 translate-y-3 items-center rounded-full bg-cream px-4 text-[12px] font-bold text-ink opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 md:bottom-6 md:right-6">
                    View story <Arrow />
                  </span>
                </Link>

                <div className="mt-4 flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="flex items-start gap-2">
                      <sup className="mt-2.5 font-mono text-[10px] text-ink/50">{pad(n + 1)}</sup>
                      <Link
                        href={`/work/${slug}`}
                        transitionTypes={["shutter"]}
                        className={`${grotesk.className} text-[28px] font-semibold leading-[1.05] tracking-[-0.04em] transition-colors hover:text-red md:text-[40px]`}
                      >
                        {s.title}
                      </Link>
                    </p>
                    <p className="mt-1.5 pl-5 font-mono text-[10px] uppercase tracking-widest text-ink/60">
                      {s.category} · {exifLine(s)}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-start gap-3">
                    <span className="mt-1 text-right font-mono text-[10px] uppercase leading-[1.6] tracking-widest text-ink/60">
                      {story?.date.split(" ")[1]}
                      <br />
                      {story?.date.split(" ")[0].slice(0, 3)}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleLike(s.src)}
                      aria-pressed={liked}
                      aria-label={liked ? `Unlike ${s.title}` : `Like ${s.title}`}
                      className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                        liked ? "border-red bg-red text-white" : "border-ink/20 text-ink hover:border-ink"
                      }`}
                    >
                      <Heart filled={liked} />
                    </button>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-24 flex justify-center md:mt-32">
          <Link href="/work" transitionTypes={["shutter"]} className="group relative px-10 py-6">
            {["left-0 top-0 border-l border-t", "right-0 top-0 border-r border-t", "bottom-0 left-0 border-b border-l", "bottom-0 right-0 border-b border-r"].map((c) => (
              <span
                key={c}
                aria-hidden
                className={`absolute h-4 w-4 border-ink transition-all duration-500 group-hover:h-6 group-hover:w-6 group-hover:border-red ${c}`}
              />
            ))}
            <span className={`${grotesk.className} flex items-start gap-2 text-[32px] font-semibold tracking-[-0.04em] md:text-[44px]`}>
              See all work
              <span className="mt-2 font-mono text-[11px] font-normal tracking-normal text-ink/50">({shots.length})</span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

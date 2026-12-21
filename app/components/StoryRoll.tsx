"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Lightbox, { Heart } from "./Lightbox";
import { toggleLike, useLikes } from "../lib/likes";
import type { Shot } from "../lib/shots";

/**
 * Where each frame sits: width (desktop) and horizontal placement, so the
 * roll reads like prints laid out on a table with plenty of air between.
 */
const PLACES = [
  "md:w-[58%] md:ml-[6%]",
  "md:w-[32%] md:ml-auto md:mr-[4%] md:-mt-[4%]",
  "md:w-[44%] md:ml-[22%]",
  "md:w-[36%] md:ml-[2%]",
  "md:w-[50%] md:ml-auto md:-mt-[8%]",
  "md:w-[40%] md:ml-[30%]",
];

/**
 * A story's frames as a roll: a sticky film strip on the left tracks which
 * figure you're looking at (click to jump), figures are scattered down the
 * page with FIG captions, and any frame opens full screen.
 */
export default function StoryRoll({ frames, rollNo, label }: { frames: Shot[]; rollNo: number; label: string }) {
  const [current, setCurrent] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const figs = useRef<(HTMLElement | null)[]>([]);
  const likes = useLikes();
  const roll = String(rollNo).padStart(2, "0");

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setCurrent(Number((e.target as HTMLElement).dataset.i));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    figs.current.forEach((f) => f && io.observe(f));
    return () => io.disconnect();
  }, []);

  const jump = (i: number) => figs.current[i]?.scrollIntoView({ behavior: "smooth", block: "center" });

  return (
    <div className="relative">
      {/* sticky film strip */}
      <nav aria-label="Frames in this story" className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden md:block">
        <div className="pointer-events-auto sticky top-[30vh] flex flex-col gap-1.5">
          {frames.map((f, i) => (
            <button
              key={f.src}
              type="button"
              onClick={() => jump(i)}
              aria-label={`Go to figure ${i + 1}`}
              aria-current={current === i}
              className={`relative h-[38px] w-[30px] overflow-hidden transition-all duration-300 ${
                current === i ? "outline outline-1 outline-offset-2 outline-ink" : "opacity-60 hover:opacity-100"
              }`}
            >
              <Image src={f.src} alt="" fill sizes="30px" className="object-cover" />
            </button>
          ))}
        </div>
      </nav>

      <div className="flex flex-col gap-24 md:gap-40 md:pl-[70px]">
        {frames.map((f, i) => {
          const liked = likes.includes(f.src);
          return (
            <figure
              key={f.src}
              ref={(el) => {
                figs.current[i] = el;
              }}
              data-i={i}
              className={`roll-fig group relative w-full ${PLACES[i % PLACES.length]}`}
            >
              <button
                type="button"
                onClick={() => setOpen(i)}
                data-cursor="view"
                aria-label={`View figure ${i + 1} of ${label} full screen`}
                className="relative block w-full overflow-hidden bg-ink"
              >
                <Image
                  src={f.src}
                  alt={`${label}, figure ${i + 1}`}
                  width={1600}
                  height={1100}
                  sizes="(min-width: 768px) 55vw, 100vw"
                  className="h-auto w-full transition-transform duration-[1400ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.03]"
                />
              </button>
              <figcaption className="mt-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-ink/60">
                <span>
                  Fig. {roll}.{String(i + 1).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  onClick={() => toggleLike(f.src)}
                  aria-pressed={liked}
                  aria-label={liked ? "Unlike this frame" : "Like this frame"}
                  className={`flex items-center gap-1.5 transition-colors ${liked ? "text-red" : "hover:text-ink"}`}
                >
                  <Heart filled={liked} /> {liked ? "Kept" : "Keep"}
                </button>
              </figcaption>
            </figure>
          );
        })}
      </div>

      {open !== null && (
        <Lightbox
          shots={frames}
          index={open}
          onIndex={setOpen}
          onClose={() => setOpen(null)}
          likes={likes}
          onLike={toggleLike}
        />
      )}
    </div>
  );
}

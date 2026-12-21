"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { exifLine, frameNo, type Shot } from "../lib/shots";

import { bebas } from "../fonts";
import { Close } from "./Icon";


type Props = {
  shots: Shot[];
  index: number;
  onIndex: (i: number) => void;
  onClose: () => void;
  likes: string[];
  onLike: (src: string) => void;
};

/**
 * Full-screen viewer. Rendered into <body> through a portal, because the
 * stacked sections use transforms, which would trap a position:fixed child.
 */
export default function Lightbox({ shots, index, onIndex, onClose, likes, onLike }: Props) {
  const n = shots.length;
  const shot = shots[index];
  const touchX = useRef<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const go = (d: number) => onIndex((index + d + n) % n);

  // Keyboard controls + lock page scroll while open
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onIndex((index + 1) % n);
      if (e.key === "ArrowLeft") onIndex((index - 1 + n) % n);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, n, onIndex, onClose]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    const prevFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus({ preventScroll: true });
    };
  }, []);

  if (!shot) return null;
  const liked = likes.includes(shot.src);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={shot.title}
      className="animate-lb fixed inset-0 z-[200] flex flex-col bg-[#0f0c0a]/95 text-white backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      {/* TOP BAR */}
      <div className="flex items-center justify-between px-5 py-4 md:px-8">
        <p className="text-[13px] font-medium tabular-nums text-white/70">
          {String(index + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onLike(shot.src)}
            aria-pressed={liked}
            aria-label={liked ? "Unlike photo" : "Like photo"}
            className={`flex h-11 w-11 items-center justify-center rounded-full transition-colors ${
              liked ? "bg-[#ed1c2b]" : "bg-white/10 hover:bg-white/20"
            }`}
          >
            <Heart filled={liked} />
          </button>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-[20px] transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white"
          >
            <Close />
          </button>
        </div>
      </div>

      {/* IMAGE */}
      <div
        className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-24"
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <div key={shot.src} className="animate-lb-img relative h-full w-full">
          <Image
            src={shot.src}
            alt={shot.title}
            fill
            sizes="100vw"
            className="object-contain"
            priority
          />
        </div>

        <NavButton side="left" onClick={() => go(-1)} />
        <NavButton side="right" onClick={() => go(1)} />
      </div>

      {/* CAPTION + THUMBNAILS */}
      <div className="px-5 pb-5 pt-4 md:px-8">
        <div className="text-center">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#ed1c2b]">
            {shot.category}
          </p>
          <p className={`${bebas.className} text-[30px] leading-none`}>{shot.title}</p>
          <p className="mt-2 font-mono text-[11px] uppercase tracking-widest text-white/55">
            {frameNo(shot)} · {exifLine(shot)}
          </p>
        </div>
        <div className="mx-auto mt-4 flex max-w-full justify-center gap-2 overflow-x-auto pb-1">
          {shots.map((s, i) => (
            <button
              key={s.src}
              type="button"
              onClick={() => onIndex(i)}
              aria-label={`Show ${s.title}`}
              aria-current={i === index}
              className={`relative h-14 w-14 shrink-0 overflow-hidden rounded-lg transition-all duration-300 ${
                i === index
                  ? "scale-110 opacity-100 ring-2 ring-[#ed1c2b]"
                  : "opacity-40 hover:opacity-80"
              }`}
            >
              <Image src={s.src} alt="" fill sizes="56px" className="object-cover" />
            </button>
          ))}
        </div>
      </div>
    </div>,
    document.body
  );
}

export function Heart({ filled }: { filled: boolean }) {
  return (
    <svg
      key={String(filled)}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={filled ? "animate-pop" : ""}
    >
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z" />
    </svg>
  );
}

function NavButton({ side, onClick }: { side: "left" | "right"; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={side === "left" ? "Previous photo" : "Next photo"}
      className={`absolute top-1/2 hidden h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 transition-all hover:scale-110 hover:bg-[#ed1c2b] md:flex ${
        side === "left" ? "left-6" : "right-6"
      }`}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        {side === "left" ? <path d="M15 18l-6-6 6-6" /> : <path d="M9 18l6-6-6-6" />}
      </svg>
    </button>
  );
}

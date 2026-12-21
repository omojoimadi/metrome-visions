"use client";

import { useEffect, useState } from "react";

import { bebas } from "../fonts";

const STEP = 600; // ms per number
const NUMS = [3, 2, 1];

/**
 * Film-leader countdown (3 · 2 · 1), then the "shutter" splits open onto the
 * site. Plays once per visit; the inline script in layout.tsx hides it before
 * paint on repeat visits or for reduced-motion users.
 */
export default function Intro() {
  const [step, setStep] = useState(0);
  const [opening, setOpening] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    if (html.classList.contains("intro-seen")) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-off sync with the pre-paint gate
      setGone(true);
      return;
    }
    try {
      sessionStorage.setItem("metrome-intro", "1");
    } catch {}
    html.style.overflow = "hidden";

    const timers = [
      setTimeout(() => setStep(1), STEP),
      setTimeout(() => setStep(2), STEP * 2),
      setTimeout(() => setOpening(true), STEP * 3),
      setTimeout(() => finish(), STEP * 3 + 950),
    ];
    function finish() {
      html.style.overflow = "";
      setGone(true);
    }
    return () => {
      timers.forEach(clearTimeout);
      html.style.overflow = "";
    };
  }, []);

  const skip = () => {
    // Jump the hero animations to "now" too.
    document.documentElement.style.setProperty("--intro", "0ms");
    document.documentElement.style.overflow = "";
    setOpening(true);
    setTimeout(() => setGone(true), 950);
  };

  // Any key skips too.
  useEffect(() => {
    if (gone || opening) return;
    const onKey = () => skip();
    window.addEventListener("keydown", onKey, { once: true });
    return () => window.removeEventListener("keydown", onKey);
  });

  if (gone) return null;

  return (
    <div className={`intro ${opening ? "opening" : ""}`} aria-hidden onClick={skip}>
      <div className="intro-half top" />
      <div className="intro-half bottom" />

      <div className="intro-leader flicker absolute inset-0 flex items-center justify-center text-[#f3ede2]">
        {/* crosshair */}
        <span className="absolute left-0 right-0 top-1/2 h-px bg-[#f3ede2]/25" />
        <span className="absolute bottom-0 top-0 left-1/2 w-px bg-[#f3ede2]/25" />

        {/* leader circle */}
        <div className="relative flex h-[260px] w-[260px] items-center justify-center rounded-full border-2 border-[#f3ede2]/70 md:h-[340px] md:w-[340px]">
          <div className="intro-sweep absolute inset-0 rounded-full" />
          <div className="absolute inset-5 rounded-full border border-[#f3ede2]/40" />
          <span
            key={step}
            className={`${bebas.className} leader-num relative text-[160px] leading-none md:text-[210px]`}
          >
            {NUMS[step]}
          </span>
        </div>

        {/* slate text */}
        <div className="absolute left-5 top-5 font-mono text-[11px] uppercase tracking-widest text-[#f3ede2]/70 md:left-8 md:top-8">
          <span className="rec-dot mr-2 inline-block h-2 w-2 rounded-full bg-[#ed1c2b]" />
          Metrome Visions · Roll 01
        </div>
        <div className="absolute right-5 top-5 font-mono text-[11px] uppercase tracking-widest text-[#f3ede2]/70 md:right-8 md:top-8">
          ISO 400 · 35mm
        </div>
        <div className="absolute bottom-5 left-5 font-mono text-[11px] uppercase tracking-widest text-[#f3ede2]/70 md:bottom-8 md:left-8">
          FR 00{NUMS[step]}
        </div>
        <button
          tabIndex={-1}
          type="button"
          onClick={skip}
          className="absolute bottom-5 right-5 font-mono text-[11px] uppercase tracking-widest text-[#f3ede2]/70 underline-offset-4 hover:text-white hover:underline md:bottom-8 md:right-8"
        >
          Skip ↵
        </button>
      </div>
    </div>
  );
}

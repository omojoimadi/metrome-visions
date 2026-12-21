import type { Metadata } from "next";
import Image from "next/image";
import type { CSSProperties } from "react";
import Clock from "../components/Clock";
import Footer from "../components/Footer";
import HearFromYou from "../components/HearFromYou";
import Reveal from "../components/Reveal";
import ServiceRows from "../components/ServiceRows";
import Shutter from "../components/Shutter";
import { grotesk, marker } from "../fonts";

export const metadata: Metadata = {
  title: "Services | Metrome Visions",
  description: "Weddings, portraits, events, commercial and travel photography. Packages, prices and how a shoot works.",
  openGraph: { title: "Services | Metrome Visions", description: "Weddings, portraits, events, commercial and travel photography. Packages, prices and how a shoot works.", images: ["/images/photo-1.jpg"] },
};

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

const STEPS = [
  ["Say hello", "Tell us the date, the place and the feeling you want. We reply within a day."],
  ["Plan it", "A short call to talk timings, locations and the shots that matter most to you."],
  ["Shoot day", "We stay out of the way and catch what happens. No stiff posing, ever."],
  ["The gallery", "A private online gallery, full-resolution and ready to print, in 1–3 weeks."],
];

const CORNERS = ["left-0 top-0 border-l border-t", "right-0 top-0 border-r border-t", "bottom-0 left-0 border-b border-l", "bottom-0 right-0 border-b border-r"];

export default function ServicesPage() {
  return (
    <Shutter>
      <main className="bg-cream text-ink [--bg:#f3ede2]">
        {/* HERO */}
        <section className="px-5 pt-[90px] md:px-10 md:pt-[100px]">
          <div className="relative mx-auto max-w-[1440px] px-4 pb-10 pt-10 md:px-6">
            {CORNERS.map((c) => (
              <span key={c} aria-hidden className={`absolute h-5 w-5 border-ink/60 ${c}`} />
            ))}
            <p className="story-rise font-mono text-[10px] uppercase tracking-widest text-ink/60">Services</p>
            <div className="mt-4 grid grid-cols-1 items-end gap-10 lg:grid-cols-[1.4fr_1fr]">
              <h1
                className={`${grotesk.className} story-rise text-[22vw] font-extrabold uppercase leading-[0.8] tracking-[-0.06em] lg:text-[10.5vw]`}
                style={delay(80)}
              >
                What
                <br />
                <span className="whitespace-nowrap">
                  I shoot<span className="text-red">.</span>
                </span>
              </h1>
              <p className="story-rise max-w-[420px] text-[16px] leading-[1.65] text-ink/75" style={delay(200)}>
                Five ways to work together. Every package comes with a planning call, a private
                online gallery and full-resolution downloads. Not sure which fits? Just ask.
              </p>
            </div>
            <div className="story-rise mt-10 flex justify-between font-mono text-[10px] uppercase tracking-widest text-ink/60" style={delay(280)}>
              <span className="flex items-center gap-2">
                <span className="rec-dot h-1.5 w-1.5 rounded-full bg-red" /> Rec · Services — the call sheet
              </span>
              <span>
                Cam A · <Clock />
              </span>
            </div>
          </div>
        </section>

        {/* ROWS */}
        <section className="px-5 py-16 md:px-10 md:py-24">
          <div className="mx-auto max-w-[1440px]">
            <ServiceRows detailed />
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="px-5 pb-24 md:px-10 md:pb-32">
          <div className="mx-auto max-w-[1440px]">
            <p className="font-mono text-[10px] uppercase tracking-widest text-ink/60">How it works</p>
            <div className="mt-8 grid grid-cols-1 gap-px bg-ink/15 sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map(([title, text], i) => (
                <Reveal key={title} delay={i * 100} className="bg-cream p-6 md:p-8">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-ink/50">Step 0{i + 1}</p>
                  <p className={`${grotesk.className} mt-10 text-[30px] font-semibold tracking-[-0.04em]`}>{title}</p>
                  <p className="mt-3 text-[14px] leading-[1.6] text-ink/70">{text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* ON-SET BANNER */}
      <section className="relative h-[80svh] min-h-[460px] overflow-hidden bg-ink">
        <Image src="/images/about-1.jpg" alt="On set with Metrome Visions" fill sizes="100vw" className="object-cover brightness-[.75]" />
        <div aria-hidden className="pointer-events-none absolute inset-4 md:inset-6">
          {CORNERS.map((c) => (
            <span key={c} className={`absolute h-6 w-6 border-white/80 ${c}`} />
          ))}
        </div>
        <div className="absolute inset-x-0 bottom-0 p-8 md:p-14">
          <Reveal>
            <p className={`${marker.className} max-w-[900px] text-[34px] leading-[1.15] text-[#f5d742] md:text-[60px]`}>
              Every great photo begins with a real moment.
            </p>
          </Reveal>
          <div className="mt-8 flex justify-between font-mono text-[10px] uppercase tracking-widest text-white/80">
            <span className="flex items-center gap-2">
              <span className="rec-dot h-1.5 w-1.5 rounded-full bg-red" /> Rec · FR.01 · On set
            </span>
            <span>
              Cam A · 25P · <Clock />
            </span>
          </div>
        </div>
      </section>

      <HearFromYou />
      <Footer />
    </Shutter>
  );
}

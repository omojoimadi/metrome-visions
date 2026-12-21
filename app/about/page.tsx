import type { Metadata } from "next";
import Image from "next/image";
import type { CSSProperties } from "react";
import Clock from "../components/Clock";
import CountUp from "../components/CountUp";
import Footer from "../components/Footer";
import HearFromYou from "../components/HearFromYou";
import RawSlider from "../components/RawSlider";
import Reveal from "../components/Reveal";
import Shutter from "../components/Shutter";
import { grotesk, marker, serifUp } from "../fonts";

export const metadata: Metadata = {
  title: "About | Metrome Visions",
  description: "A small team of photographers turning real moments into timeless stories.",
  openGraph: { title: "About | Metrome Visions", description: "A small team of photographers turning real moments into timeless stories.", images: ["/images/photo-1.jpg"] },
};

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;
const CORNERS = ["left-0 top-0 border-l border-t", "right-0 top-0 border-r border-t", "bottom-0 left-0 border-b border-l", "bottom-0 right-0 border-b border-r"];

const VALUES = [
  { title: "Patience", color: "#3ddc84", text: "The best frame is usually the one after the one everyone else takes. We wait for it." },
  { title: "Honesty", color: "#ed1c2b", text: "No stiff poses, no fake smiles. Real people, real light, the day as it actually felt." },
  { title: "Craft", color: "#f5d742", text: "Every image is graded by hand, so your gallery looks like one story, not a pile of files." },
];

/** Case-file rows. Text inside [[ ]] is blacked out until you hover the row. */
const FILE = [
  ["Agent", "Metrome Visions. Photographers by day, [[storytellers by night]]."],
  ["Method", "Two primes and natural light. [[Flash only when the dance floor demands it.]]"],
  ["Visibility", "[[Nearly invisible.]] It's your day, not ours."],
  ["Contact", "hello@metromevisions.com"],
  ["Engagements", "Let's grab a coffee first. [[We'll bring the questions.]]"],
  ["Elsewhere", "Instagram ↗ · Behance ↗"],
];

const WORDS = ["honest", "Timeless", "Candid", "Warm", "Cinematic", "Real"];

export default function AboutPage() {
  return (
    <Shutter>
      <main className="bg-cream text-ink [--bg:#f3ede2]">
        {/* HERO */}
        <section className="px-5 pt-[90px] md:px-10 md:pt-[100px]">
          <div className="relative mx-auto max-w-[1440px] px-4 pb-8 pt-10 md:px-6">
            {CORNERS.map((c) => (
              <span key={c} aria-hidden className={`absolute h-5 w-5 border-ink/60 ${c}`} />
            ))}
            <p className="story-rise font-mono text-[10px] uppercase tracking-widest text-ink/60">About — Est. 2014</p>
            <h1
              className={`${grotesk.className} story-rise mt-5 text-[11vw] font-extrabold uppercase leading-[0.86] tracking-[-0.055em] md:text-[7.4vw]`}
              style={delay(80)}
            >
              We don&apos;t just take
              <br />
              photos. We keep{" "}
              <span className={`${marker.className} inline-block -rotate-3 text-[0.75em] normal-case tracking-normal text-red`}>
                memories.
              </span>
            </h1>
            <div className="story-rise mt-10 flex justify-between font-mono text-[10px] uppercase tracking-widest text-ink/60" style={delay(200)}>
              <span className="flex items-center gap-2">
                <span className="rec-dot h-1.5 w-1.5 rounded-full bg-red" /> Rec · SC.00 — About
              </span>
              <span>
                Cam A · <Clock />
              </span>
            </div>
          </div>
        </section>

        {/* PORTRAIT + BIO */}
        <section className="px-5 py-20 md:px-10 md:py-28">
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-14 lg:grid-cols-[1fr_1.3fr] lg:gap-24">
            <Reveal variant="zoom" className="relative p-2">
              {CORNERS.map((c) => (
                <span key={c} aria-hidden className={`absolute h-5 w-5 border-ink ${c}`} />
              ))}
              <div className="relative aspect-[4/5] overflow-hidden bg-ink">
                <Image src="/images/about-2.jpg" alt="The Metrome Visions team" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
                <span className="absolute inset-x-3 bottom-3 flex justify-between font-mono text-[10px] uppercase tracking-widest text-white">
                  <Clock />
                  <span>On location</span>
                </span>
              </div>
            </Reveal>
            <div className="lg:pt-10">
              <Reveal>
                <p className={`${grotesk.className} text-[28px] font-semibold leading-[1.15] tracking-[-0.035em] md:text-[40px]`}>
                  Metrome Visions is a small team of photographers turning real moments into
                  timeless stories: weddings, portraits, events and brands, shot with a
                  documentary eye.
                </p>
              </Reveal>
              <Reveal delay={120}>
                <p className="mt-8 max-w-[620px] text-[16px] leading-[1.75] text-ink/75">
                  Every shoot is a balance of instinct and patience. We plan the light, learn the
                  timeline, then step back and let things happen, catching the glance, the laugh
                  and the breath before the vows.
                </p>
                <p className="mt-5 max-w-[620px] text-[16px] leading-[1.75] text-ink/55">
                  Great photos aren&apos;t about perfect poses. They&apos;re about feeling the day
                  again years later, the moment you open the album.
                </p>
              </Reveal>
              <Reveal delay={200}>
                <div className="mt-12 grid grid-cols-3 gap-6 border-t border-ink pt-6">
                  {[
                    { to: 10, suffix: "+", label: "Years shooting" },
                    { to: 500, suffix: "+", label: "Moments captured" },
                    { to: 120, suffix: "", label: "Weddings" },
                  ].map((s) => (
                    <div key={s.label}>
                      <p className={`${grotesk.className} text-[32px] font-extrabold leading-none tracking-[-0.05em] sm:text-[44px] md:text-[60px]`}>
                        <CountUp to={s.to} suffix={s.suffix} />
                      </p>
                      <p className="mt-2 font-mono text-[10px] uppercase tracking-widest text-ink/60">{s.label}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      {/* VALUES (dark) */}
      <section className="bg-ink px-5 py-24 text-cream md:px-10 md:py-32">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 lg:grid-cols-[1fr_3fr]">
          <p className="font-mono text-[10px] uppercase tracking-widest text-cream/60">What we stand for</p>
          <div className="grid grid-cols-1 gap-px bg-line md:grid-cols-3">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 120} className="group relative bg-ink p-7 md:min-h-[300px]">
                {CORNERS.map((c) => (
                  <span key={c} aria-hidden className={`absolute h-4 w-4 ${c}`} style={{ borderColor: v.color }} />
                ))}
                <div className="flex items-start justify-between">
                  <span className="flex h-8 w-8 items-center justify-center border-2" style={{ borderColor: v.color }}>
                    <span className="h-3 w-3 transition-transform duration-500 group-hover:scale-150" style={{ background: v.color }} />
                  </span>
                  <span className="font-mono text-[10px] tracking-widest text-cream/50">FR.0{i + 1} / 03</span>
                </div>
                <p className={`${grotesk.className} mt-16 text-[34px] font-semibold tracking-[-0.04em]`}>{v.title}</p>
                <p className="mt-3 text-[14px] leading-[1.6] text-cream/70">{v.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="bg-cream text-ink [--bg:#f3ede2]">
        {/* RAW vs FINAL */}
        <section className="px-5 py-24 md:px-10 md:py-32">
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-14 lg:grid-cols-[1fr_1fr] lg:gap-24">
            <Reveal>
              <p className="font-mono text-[10px] uppercase tracking-widest text-ink/60">Fig. 02 — The edit</p>
              <h2 className={`${grotesk.className} mt-5 text-[48px] font-extrabold uppercase leading-[0.9] tracking-[-0.05em] md:text-[80px]`}>
                Where the{" "}
                <span className={`${marker.className} inline-block -rotate-2 text-[0.8em] normal-case tracking-normal text-red`}>magic</span>
                <br />
                happens
              </h2>
              <p className="mt-6 max-w-[460px] text-[16px] leading-[1.7] text-ink/75">
                Straight out of the camera, a photo is flat and grey on purpose: it keeps every
                detail. The grade is where the mood comes back. Drag the handle to see the
                difference.
              </p>
            </Reveal>
            <Reveal delay={120}>
              <RawSlider src="/images/photo-1.jpg" alt="Golden hour wedding portrait, final edit" />
            </Reveal>
          </div>
        </section>

        {/* THE FILE (redacted dossier) */}
        <section className="grid grid-cols-1 lg:grid-cols-2">
          <div className="relative min-h-[60svh] overflow-hidden bg-ink lg:min-h-[90svh]">
            <Image src="/images/photo-6.jpg" alt="" fill sizes="50vw" className="object-cover grayscale contrast-125" />
            <div className="absolute inset-0 flex items-center px-8 md:px-12">
              <p className={`${serifUp.className} text-[64px] leading-none text-white md:text-[96px]`}>
                Metrome<sup className="text-[0.35em]">©</sup>
                <span className="mt-2 block w-fit bg-ink px-2 font-mono text-[11px] uppercase tracking-widest">Friends of friends</span>
              </p>
            </div>
          </div>
          <div className="flex flex-col justify-center px-6 py-20 md:px-16">
            <div className="flex items-end justify-between">
              <h2 className={`${serifUp.className} text-[52px] leading-[0.95] md:text-[64px]`}>
                The last
                <br />
                <span className="pl-10">romantics</span>
              </h2>
              <span className="font-mono text-[10px] uppercase tracking-widest text-ink/60">File ©{new Date().getFullYear()}</span>
            </div>
            <dl className="mt-10 border-t border-ink/20">
              {FILE.map(([k, v]) => (
                <div key={k} tabIndex={0} className="dossier grid grid-cols-[110px_1fr] gap-4 border-b border-ink/20 py-3 font-mono text-[11px] uppercase tracking-wider outline-none">
                  <dt className="text-ink/50">{k}</dt>
                  <dd>
                    {v.split(/(\[\[.*?\]\])/).map((part, i) =>
                      part.startsWith("[[") ? (
                        <span key={i} className="redact">
                          {part.slice(2, -2)}
                        </span>
                      ) : (
                        <span key={i}>{part}</span>
                      )
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-ink/60">
              Hover or tap a line <span className="inline-block h-2.5 w-6 bg-ink" /> to reveal the hidden parts
            </p>
          </div>
        </section>

        {/* MARQUEE */}
        <section aria-hidden className="overflow-hidden border-y border-ink py-6">
          <div className="marquee flex w-max">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0 items-center">
                {WORDS.map((w, i) => (
                  <span key={w} className="flex items-center">
                    {i === 0 ? (
                      <span className={`${marker.className} px-8 text-[48px] text-red md:text-[64px]`}>{w}</span>
                    ) : (
                      <span className={`${grotesk.className} px-8 text-[56px] font-extrabold uppercase tracking-[-0.05em] md:text-[80px]`}>{w}</span>
                    )}
                    <span className="h-4 w-4 bg-ink" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </section>
      </div>

      <HearFromYou />
      <Footer />
    </Shutter>
  );
}

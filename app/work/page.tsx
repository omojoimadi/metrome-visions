import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Footer from "../components/Footer";
import HearFromYou from "../components/HearFromYou";
import Shutter from "../components/Shutter";
import WorkIndex from "../components/WorkIndex";
import { grotesk } from "../fonts";
import { shots } from "../lib/shots";

export const metadata: Metadata = {
  title: "Work | Metrome Visions",
  description: "Weddings, portraits, events, commercial and travel work by Metrome Visions.",
  openGraph: { title: "Work | Metrome Visions", description: "Weddings, portraits, events, commercial and travel work by Metrome Visions.", images: ["/images/photo-1.jpg"] },
};

export default function WorkPage() {
  return (
    <Shutter>
      <main className="bg-cream text-ink [--bg:#f3ede2]">
        <section className="px-5 pb-24 pt-[110px] md:px-10 md:pt-[130px]">
          <div className="mx-auto max-w-[1440px]">
            <p className="story-rise font-mono text-[10px] uppercase tracking-widest text-ink/60">Work</p>
            <div className="flex items-start gap-3">
              <h1
                className={`${grotesk.className} story-rise text-[28vw] font-extrabold uppercase leading-[0.78] tracking-[-0.06em] md:text-[19vw]`}
                style={{ "--d": "80ms" } as CSSProperties}
              >
                Work
              </h1>
              <sup className="story-rise mt-[2vw] font-mono text-[12px] text-ink/60">({shots.length})</sup>
            </div>
            <p className="story-rise mt-8 max-w-[440px] text-[16px] leading-[1.6] text-ink/75" style={{ "--d": "160ms" } as CSSProperties}>
              From first looks to launch nights: weddings, portraits, events and commercial
              work, one story at a time.
            </p>
            <div className="mt-14">
              <WorkIndex />
            </div>
          </div>
        </section>
      </main>
      <HearFromYou />
      <Footer />
    </Shutter>
  );
}

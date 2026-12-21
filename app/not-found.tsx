import type { Metadata } from "next";
import Link from "next/link";
import Footer from "./components/Footer";
import { grotesk, marker } from "./fonts";
import { Arrow } from "./components/Icon";

export const metadata: Metadata = {
  title: "Frame not found | Metrome Visions",
};

const CORNERS = ["left-0 top-0 border-l border-t", "right-0 top-0 border-r border-t", "bottom-0 left-0 border-b border-l", "bottom-0 right-0 border-b border-r"];

export default function NotFound() {
  return (
    <>
      <main className="flex min-h-[100svh] items-center bg-cream px-5 pb-16 pt-[110px] text-ink [--bg:#f3ede2] md:px-10">
        <div className="relative mx-auto w-full max-w-[1440px] px-6 py-14 md:px-10 md:py-20">
          {CORNERS.map((c) => (
            <span key={c} aria-hidden className={`absolute h-5 w-5 border-ink/60 ${c}`} />
          ))}
          <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-ink/60">
            <span className="h-1.5 w-1.5 rounded-full bg-red" /> Err · FR.404 · No signal
          </p>
          <h1 className={`${grotesk.className} mt-5 text-[22vw] font-extrabold uppercase leading-[0.8] tracking-[-0.06em] md:text-[15vw]`}>
            404
          </h1>
          <p className={`${grotesk.className} mt-6 max-w-[760px] text-[28px] font-semibold leading-[1.1] tracking-[-0.035em] md:text-[44px]`}>
            This frame didn&apos;t make the{" "}
            <span className={`${marker.className} inline-block -rotate-2 font-normal tracking-normal text-red`}>edit.</span>
          </p>
          <p className="mt-5 max-w-[440px] text-[16px] leading-[1.65] text-ink/70">
            The page you&apos;re after has moved or never existed. The rest of the roll is right
            this way.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/"
              transitionTypes={["shutter"]}
              className="flex h-12 items-center rounded-full bg-ink px-6 text-[14px] font-bold text-cream transition-colors hover:bg-red"
            >
              Back to home
            </Link>
            <Link
              href="/work"
              transitionTypes={["shutter"]}
              className="flex h-12 items-center rounded-full border border-ink/25 px-6 text-[14px] font-bold transition-colors hover:border-ink"
            >
              See the work <Arrow />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

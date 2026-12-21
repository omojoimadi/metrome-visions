import Link from "next/link";
import { grotesk, marker } from "../fonts";
import Reveal from "./Reveal";
import { Arrow } from "./Icon";

/** Closing call to action on a cream band, with a big round "book" button. */
export default function HearFromYou() {
  return (
    <section className="bg-cream px-5 py-24 text-ink [--bg:#f3ede2] md:px-10 md:py-36">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-end gap-12 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-ink/60">Contact</p>
          <h2 className={`${grotesk.className} mt-6 text-[56px] font-extrabold uppercase leading-[0.9] tracking-[-0.045em] md:text-[110px] lg:text-[130px]`}>
            <Reveal as="span" className="block">
              We would
            </Reveal>
            <Reveal as="span" delay={100} className="block">
              love to hear
            </Reveal>
            <Reveal as="span" delay={200} className="block">
              from{" "}
              <span className={`${marker.className} inline-block -rotate-3 text-[0.8em] normal-case tracking-normal text-red`}>
                you.
              </span>
            </Reveal>
          </h2>
        </div>
        <Reveal delay={250} className="lg:pb-6">
          <p className="max-w-[380px] text-[15px] leading-[1.65] text-ink/75">
            A wedding, a portrait, a launch or something you can&apos;t quite name yet. Tell us
            about it and we&apos;ll reply within a day.
          </p>
          <Link
            href="/contact"
            transitionTypes={["shutter"]}
            data-cursor="book"
            className="group mt-8 flex h-40 w-40 items-center justify-center rounded-full bg-ink text-center font-mono text-[11px] uppercase tracking-widest text-cream transition-[transform,background-color] duration-500 hover:scale-105 hover:bg-red md:h-48 md:w-48"
          >
            Book a{" "}
            <br />
            session <Arrow />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

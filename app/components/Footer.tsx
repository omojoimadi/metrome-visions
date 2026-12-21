import Link from "next/link";
import { bebas, grotesk, marker } from "../fonts";
import Clock from "./Clock";
import { Arrow } from "./Icon";

const INDEX = [
  ["Work", "/work"],
  ["Services", "/services"],
  ["About", "/about"],
  ["Contact", "/contact"],
] as const;

/** Site footer: framed call to action, index, studio, contact, giant wordmark. */
export default function Footer() {
  return (
    <footer className="overflow-hidden bg-ink px-5 pt-24 text-cream md:px-10 md:pt-32">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-14 lg:grid-cols-[1.1fr_1fr]">
        {/* framed CTA */}
        <Link href="/contact" transitionTypes={["shutter"]} className="group relative block px-6 py-8 md:px-8 md:py-10">
          {["left-0 top-0 border-l border-t", "right-0 top-0 border-r border-t", "bottom-0 left-0 border-b border-l", "bottom-0 right-0 border-b border-r"].map((c) => (
            <span
              key={c}
              aria-hidden
              className={`absolute h-5 w-5 border-cream/60 transition-all duration-500 group-hover:h-8 group-hover:w-8 group-hover:border-red ${c}`}
            />
          ))}
          <p className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-widest text-cream/60">
            <span className="flex items-center gap-1.5 text-cream">
              <span className="rec-dot h-1.5 w-1.5 rounded-full bg-red" /> Rec
            </span>
            Start a project
          </p>
          <p className={`${grotesk.className} mt-5 text-[52px] font-semibold leading-[0.95] tracking-[-0.04em] md:text-[80px]`}>
            Let&apos;s make
            <br />
            something{" "}
            <span className={`${marker.className} text-[0.85em] tracking-normal text-red transition-transform duration-500 group-hover:-rotate-3 inline-block`}>
              real.
            </span>
          </p>
        </Link>

        {/* columns */}
        <div className="grid grid-cols-2 gap-10 md:grid-cols-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-cream/50">Index</p>
            <ul className="mt-4 space-y-2 text-[15px]">
              {INDEX.map(([label, href]) => (
                <li key={href}>
                  <Link href={href} transitionTypes={["shutter"]} className="link-u">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-cream/50">Studio</p>
            <p className="mt-4 text-[15px] leading-[1.6]">
              Your city · travels worldwide
              <br />
              Est. 2014
            </p>
            <p className="mt-2 font-mono text-[10px] tracking-widest text-cream/50">
              <Clock />
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-cream/50">Contact</p>
            <ul className="mt-4 space-y-2 text-[15px]">
              <li>
                <a href="mailto:hello@metromevisions.com" className="link-u">
                  hello@metromevisions.com
                </a>
              </li>
              <li>
                <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer" className="link-u">
                  Instagram <Arrow dir="up-right" />
                </a>
              </li>
              <li>
                <Link href="/contact" transitionTypes={["shutter"]} className="link-u">
                  Book a session
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-20 flex max-w-[1440px] flex-wrap items-center justify-between gap-4 border-t border-line pt-6 font-mono text-[10px] uppercase tracking-widest text-cream/60">
        <span>© {new Date().getFullYear()} Metrome Visions · End of roll</span>
        <span className={`${marker.className} hidden text-[14px] normal-case tracking-normal text-cream/70 md:block`}>
          real moments, beautiful memories
        </span>
        <a href="#top" className="link-u">
          Back to top <Arrow dir="up" />
        </a>
      </div>

      {/* giant wordmark */}
      <p
        aria-hidden
        className={`${bebas.className} -mb-[2.2vw] mt-6 select-none whitespace-nowrap text-center text-[16.4vw] uppercase leading-[0.85] text-cream`}
      >
        Metrome Visions
      </p>
    </footer>
  );
}

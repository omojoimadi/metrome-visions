import Image from "next/image";
import Link from "next/link";
import { grotesk } from "../fonts";
import { services } from "../lib/services";
import { shots, slugOf } from "../lib/shots";
import Reveal from "./Reveal";
import { Arrow } from "./Icon";

/**
 * Scene-list of services (ProArt style): SC number + STBY, a coloured
 * marker, the name, a description and chips linking to related shoots.
 * Hovering a row turns STBY to REC and slides in a small preview frame.
 * `detailed` adds inclusions, price and a booking link (services page).
 */
export default function ServiceRows({ detailed = false }: { detailed?: boolean }) {
  return (
    <div className="border-b border-ink">
      {services.map((s, n) => (
        <Reveal key={s.key} className="group relative border-t border-ink">
          {["left-0 top-2 border-l border-t", "right-0 top-2 border-r border-t", "bottom-2 left-0 border-b border-l", "bottom-2 right-0 border-b border-r"].map((c) => (
            <span key={c} aria-hidden className={`absolute h-3 w-3 border-ink/30 transition-colors group-hover:border-ink ${c}`} />
          ))}
          <div className="grid grid-cols-1 gap-6 px-5 py-10 md:grid-cols-[90px_1fr_1fr] md:gap-10 md:px-6 md:py-12">
            <div className="flex gap-4 font-mono text-[10px] uppercase tracking-widest md:block md:space-y-1">
              <p className="text-ink/60">SC.0{n + 1}</p>
              <p className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-ink/30 group-hover:bg-red" />
                <span className="group-hover:hidden">Stby</span>
                <span className="hidden text-red group-hover:inline">Rec</span>
              </p>
              <p className="text-ink/40">TK.01</p>
            </div>

            <div className="flex items-start gap-4">
              <span
                aria-hidden
                className="mt-[0.35em] flex h-9 w-9 shrink-0 items-center justify-center border-2 md:mt-[0.45em] md:h-11 md:w-11"
                style={{ borderColor: s.color }}
              >
                <span className="h-3.5 w-3.5 transition-transform duration-500 group-hover:scale-150 md:h-4 md:w-4" style={{ background: s.color }} />
              </span>
              <div>
                <h3 className={`${grotesk.className} text-[48px] font-semibold leading-[0.95] tracking-[-0.05em] md:text-[80px]`}>
                  {s.key}
                </h3>
                {/* preview frame */}
                <div className="relative mt-4 hidden h-0 w-[240px] overflow-hidden transition-[height] duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:h-[150px] md:block">
                  <Image src={s.image} alt="" fill sizes="240px" className="object-cover" />
                </div>
              </div>
            </div>

            <div>
              <p className="max-w-[520px] text-[15px] leading-[1.65] text-ink/75">{s.description}</p>
              {detailed && (
                <ul className="mt-4 space-y-1 text-[14px] text-ink/80">
                  {s.includes.map((x) => (
                    <li key={x} className="flex items-center gap-2">
                      <span className="h-px w-3 bg-ink/50" /> {x}
                    </li>
                  ))}
                </ul>
              )}
              <div className="mt-5 flex flex-wrap gap-2">
                {s.related.map((title) => {
                  const shot = shots.find((x) => x.title === title);
                  if (!shot) return null;
                  return (
                    <Link
                      key={title}
                      href={`/work/${slugOf(shot)}`}
                      transitionTypes={["shutter"]}
                      className="flex items-center gap-1.5 border border-ink/20 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest transition-colors hover:border-ink hover:bg-ink hover:text-cream"
                    >
                      <span className="h-1.5 w-1.5" style={{ background: s.color }} />
                      {title}
                    </Link>
                  );
                })}
              </div>
              {detailed && (
                <div className="mt-7 flex flex-wrap items-center gap-5">
                  <span className={`${grotesk.className} text-[22px] font-semibold tracking-[-0.03em]`}>{s.from}</span>
                  <Link
                    href={`/contact?service=${encodeURIComponent(s.key)}`}
                    transitionTypes={["shutter"]}
                    className="group/b flex h-11 items-center gap-2 bg-ink px-5 font-mono text-[11px] uppercase tracking-widest text-cream transition-colors hover:bg-red"
                  >
                    Book {s.key.toLowerCase()}
                    <span aria-hidden className="transition-transform group-hover/b:translate-x-1"><Arrow /></span>
                  </Link>
                </div>
              )}
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

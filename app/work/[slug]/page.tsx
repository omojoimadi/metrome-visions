import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import Footer from "../../components/Footer";
import Reveal from "../../components/Reveal";
import Shutter from "../../components/Shutter";
import StoryRoll from "../../components/StoryRoll";
import { Viewfinder } from "../../components/Portfolio";
import { grotesk, marker, serif, serifUp } from "../../fonts";
import { shots, slugOf } from "../../lib/shots";
import { getStory, storySlugs } from "../../lib/stories";
import { Arrow } from "../../components/Icon";

export function generateStaticParams() {
  return storySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const story = getStory(slug);
  if (!story) return {};
  return {
    title: `${story.shot.title} | Metrome Visions`,
    description: story.intro,
    openGraph: { title: story.shot.title, description: story.intro, images: [story.shot.src] },
  };
}

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;
const pad = (n: number) => String(n).padStart(2, "0");

export default async function StoryPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const story = getStory(slug);
  if (!story) notFound();
  const { shot, next, prev, index } = story;

  const details = [
    ["Client", story.quoteBy],
    ["Session", shot.category],
    ["Date", story.date],
    ["Location", story.location],
    ["Delivered", story.delivered],
  ];

  return (
    <Shutter>
      <main className="bg-cream text-ink [--bg:#f3ede2]">
        {/* TITLE */}
        <section className="px-5 pt-[110px] md:px-10 md:pt-[130px]">
          <div className="mx-auto max-w-[1440px]">
            <p className="story-rise flex items-center gap-3 font-mono text-[10px] uppercase tracking-widest text-ink/60">
              <Link href="/work" transitionTypes={["shutter"]} className="link-u text-ink">
                <Arrow dir="left" /> Work
              </Link>
              <span>/ {pad(index + 1)}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-red" />
            </p>
            <h1
              className={`${grotesk.className} story-rise mt-4 text-[15vw] font-extrabold uppercase leading-[0.82] tracking-[-0.055em] md:text-[10.5vw]`}
              style={delay(80)}
            >
              {shot.title}
            </h1>
            <div
              className="story-rise mt-6 flex flex-wrap gap-x-10 gap-y-2 border-y border-ink/15 py-3 font-mono text-[10px] uppercase tracking-widest text-ink/70"
              style={delay(160)}
            >
              <span>{shot.lens} · {shot.aperture} · {shot.shutter}</span>
              <span className="border border-ink/30 px-1.5">{story.date}</span>
              <span>{story.location}</span>
              <span className="ml-auto">Roll {pad(index + 1)} / {pad(shots.length)}</span>
            </div>
          </div>
        </section>

        {/* COVER (framed, not full bleed) */}
        <section className="px-5 pt-8 md:px-10 md:pt-10">
          <div className="story-rise group relative mx-auto aspect-[16/9] max-w-[1440px] overflow-hidden bg-ink" style={delay(240)}>
            <Image src={shot.src} alt={shot.title} fill priority sizes="100vw" className="kenburns object-cover object-[50%_25%]" />
            <Viewfinder take={`TK.${pad(index + 1)}`} exposure={`${shot.shutter} · ${shot.aperture} · ISO ${shot.iso}`} />
          </div>
        </section>

        {/* DETAILS + WRITE-UP */}
        <section className="px-5 py-24 md:px-10 md:py-32">
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
            <Reveal>
              <dl>
                {details.map(([k, v], i) => (
                  <div key={k} className={`py-3 ${i === 0 ? "border-t border-ink" : "border-t border-ink/15"} ${i === details.length - 1 ? "border-b border-ink" : ""}`}>
                    <dt className="font-mono text-[9px] uppercase tracking-widest text-ink/50">{k}</dt>
                    <dd className="mt-1 text-[15px]">{v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            <div>
              <Reveal>
                <p className={`${grotesk.className} text-[30px] font-semibold leading-[1.15] tracking-[-0.035em] md:text-[42px]`}>
                  {story.intro}
                </p>
              </Reveal>
              <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2">
                {[
                  ["The brief", story.brief],
                  ["The approach", story.approach],
                ].map(([k, v], n) => (
                  <Reveal key={k} delay={n * 120}>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-ink/50">0{n + 1} — {k}</p>
                    <p className="mt-3 text-[16px] leading-[1.7] text-ink/80">{v}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ROLL INTRO */}
        <section className="px-5 text-center md:px-10">
          <Reveal>
            <p className={`${serifUp.className} text-[64px] leading-none md:text-[110px]`}>Roll {["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"][index]}</p>
            <p className="mt-6 font-mono text-[11px] text-ink/50">( ” )</p>
            <p className={`${serif.className} mx-auto mt-3 max-w-[640px] text-[24px] leading-[1.3] md:text-[30px]`}>
              {story.quote}
            </p>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-widest text-ink/50">— {story.quoteBy}</p>
          </Reveal>
        </section>

        {/* THE ROLL */}
        <section className="px-5 py-24 md:px-10 md:py-32">
          <div className="mx-auto max-w-[1440px]">
            <StoryRoll frames={story.gallery} rollNo={index + 1} label={shot.title} />
          </div>
        </section>

        {/* PREV / NEXT */}
        <nav aria-label="More stories" className="px-5 pb-6 md:px-10">
          <div className="mx-auto flex max-w-[1440px] items-center justify-between border-t border-ink/15 pt-4 font-mono text-[10px] uppercase tracking-widest text-ink/60">
            <Link href={`/work/${slugOf(prev)}`} transitionTypes={["shutter"]} className="link-u">
              <Arrow dir="left" /> {prev.title}
            </Link>
            <span className={`${marker.className} hidden text-[14px] normal-case tracking-normal md:block`}>keep going</span>
            <Link href="/work" transitionTypes={["shutter"]} className="link-u">
              All work <Arrow dir="up-right" />
            </Link>
          </div>
        </nav>
      </main>

      {/* NEXT STORY */}
      <Link
        href={`/work/${slugOf(next)}`}
        transitionTypes={["shutter"]}
        data-cursor="next"
        className="group relative block h-[70svh] min-h-[420px] overflow-hidden bg-ink"
      >
        <Image
          src={next.src}
          alt=""
          fill
          sizes="100vw"
          className="object-cover brightness-[.5] transition-[transform,filter] duration-[1400ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105 group-hover:brightness-[.7]"
        />
        <div className="absolute inset-0 flex flex-col justify-between p-5 md:p-10">
          <p className="font-mono text-[10px] uppercase tracking-widest text-cream/80">Next story</p>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-cream/80">{next.category}</p>
            <p className={`${grotesk.className} mt-2 text-[14vw] font-extrabold uppercase leading-[0.82] tracking-[-0.055em] text-cream md:text-[9vw]`}>
              {next.title}
            </p>
          </div>
        </div>
      </Link>

      <Footer />
    </Shutter>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import type { CSSProperties } from "react";
import BookingForm from "../components/BookingForm";
import Channels from "../components/Channels";
import Clock from "../components/Clock";
import Footer from "../components/Footer";
import Reveal from "../components/Reveal";
import Shutter from "../components/Shutter";
import { grotesk, marker } from "../fonts";

export const metadata: Metadata = {
  title: "Contact | Metrome Visions",
  description: "Request a date for your wedding, portrait, event or brand shoot.",
  openGraph: { title: "Contact | Metrome Visions", description: "Request a date for your wedding, portrait, event or brand shoot.", images: ["/images/photo-1.jpg"] },
};

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export default async function ContactPage({ searchParams }: PageProps<"/contact">) {
  const { service } = await searchParams;
  const preset = typeof service === "string" ? service : undefined;

  return (
    <Shutter>
      <main className="bg-cream text-ink [--bg:#f3ede2]">
        <section className="px-5 pb-24 pt-[110px] md:px-10 md:pb-32 md:pt-[130px]">
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
            {/* left */}
            <div>
              <p className="story-rise font-mono text-[10px] uppercase tracking-widest text-ink/60">Contact</p>
              <h1
                className={`${grotesk.className} story-rise mt-5 text-[16vw] font-extrabold uppercase leading-[0.86] tracking-[-0.055em] lg:text-[7vw]`}
                style={delay(80)}
              >
                We would love to hear from
              </h1>
              <p
                className={`${marker.className} story-rise -mt-1 inline-block -rotate-3 text-[18vw] leading-none text-red lg:text-[7.5vw]`}
                style={delay(180)}
              >
                you.
              </p>
              <p className="story-rise mt-8 max-w-[440px] text-[16px] leading-[1.65] text-ink/75" style={delay(240)}>
                Whether it&apos;s a wedding, a portrait, a launch or an idea you can&apos;t quite
                name yet, tell us about it. Replies usually land within a few hours.
              </p>
              <dl className="story-rise mt-10 grid max-w-[460px] grid-cols-1 gap-x-6 sm:grid-cols-2" style={delay(300)}>
                {[
                  ["Studio", "Your city · worldwide"],
                  ["Local time", <Clock key="c" />],
                  ["Email", "hello@metromevisions.com"],
                  ["Booking", "2026 – 2027 dates"],
                ].map(([k, v], i) => (
                  <div key={i} className="border-t border-ink py-3">
                    <dt className="font-mono text-[9px] uppercase tracking-widest text-ink/50">{k}</dt>
                    <dd className="mt-1 text-[14px]">{v}</dd>
                  </div>
                ))}
              </dl>
              <Reveal variant="zoom" className="mt-12 hidden max-w-[420px] lg:block">
                <div className="relative aspect-[4/5] overflow-hidden bg-ink">
                  <Image src="/images/about-1.jpg" alt="Behind the scenes on a shoot" fill sizes="420px" className="object-cover" />
                </div>
              </Reveal>
            </div>

            {/* right: the form */}
            <div className="story-rise lg:sticky lg:top-[100px] lg:self-start" style={delay(200)}>
              <BookingForm initialService={preset} />
            </div>
          </div>
        </section>
      </main>

      {/* channels (dark) */}
      <section className="bg-ink px-5 py-24 text-cream md:px-10 md:py-32">
        <div className="mx-auto max-w-[900px]">
          <Channels />
        </div>
      </section>

      <Footer />
    </Shutter>
  );
}

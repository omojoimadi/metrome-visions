import Link from "next/link";
import About from "./components/about";
import Footer from "./components/Footer";
import HearFromYou from "./components/HearFromYou";
import Hero from "./components/Hero";
import Intro from "./components/Intro";
import Portfolio from "./components/Portfolio";
import Reveal from "./components/Reveal";
import ServiceRows from "./components/ServiceRows";
import Shutter from "./components/Shutter";
import Testimonials from "./components/testimonials";
import { grotesk } from "./fonts";
import { Arrow } from "./components/Icon";

export default function Home() {
  return (
    <Shutter>
      <Intro />
      <main className="overflow-x-clip">
        <div id="home">
          <Hero />
        </div>
        <div id="about">
          <About />
        </div>
        <div id="work">
          <Portfolio />
        </div>

        {/* SERVICES teaser */}
        <section id="services" className="bg-cream px-5 pb-24 text-ink [--bg:#f3ede2] md:px-10 md:pb-32">
          <div className="mx-auto max-w-[1440px] border-t border-ink/15 pt-20 md:pt-28">
            <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-ink/60">SC.02 — What we do</p>
                <h2 className={`${grotesk.className} mt-4 max-w-[900px] text-[36px] font-semibold leading-[1.05] tracking-[-0.04em] md:text-[56px]`}>
                  From the first message to the final gallery, crafted with patience, honesty and
                  light.
                </h2>
              </div>
              <Link
                href="/services"
                transitionTypes={["shutter"]}
                className="group flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest"
              >
                <span className="link-u">All services &amp; prices</span>
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/30 transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-cream">
                  <Arrow />
                </span>
              </Link>
            </Reveal>
            <ServiceRows />
          </div>
        </section>

        <div id="words">
          <Testimonials />
        </div>
        <HearFromYou />
      </main>
      <Footer />
    </Shutter>
  );
}

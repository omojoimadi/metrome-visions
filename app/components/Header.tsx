"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { grotesk } from "../fonts";
import Clock from "./Clock";

const links = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/** Wordmark: a "lens" ring + METROME, VISIONS in mono. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <span className="relative flex h-[20px] w-[20px] shrink-0 items-center justify-center rounded-full border-2 border-current">
        <span className="h-[7px] w-[7px] rounded-full bg-current" />
      </span>
      <span className="flex items-baseline gap-1.5 leading-none">
        <span className={`${grotesk.className} text-[21px] font-extrabold uppercase tracking-[-0.04em]`}>Metrome</span>
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] opacity-70">Visions</span>
      </span>
    </span>
  );
}

/**
 * Minimal bar in the ProArt style: logo, page links, REC clock. Drawn with
 * mix-blend-difference so it reads over cream and black sections alike.
 * Hides while scrolling down, comes back on the slightest scroll up.
 */
export default function Header() {
  const path = usePathname();
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      if (y > 300 && y > lastY.current + 2) setHidden(true);
      else if (y < lastY.current - 2 || y < 300) setHidden(false);
      lastY.current = y;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const isActive = (href: string) => path === href || path.startsWith(href + "/");

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[100] text-white mix-blend-difference transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div className="mx-auto grid h-[64px] max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center gap-6 px-5 md:px-10">
          <Link href="/" transitionTypes={["shutter"]} aria-label="Metrome Visions, home" className="justify-self-start">
            <Logo />
          </Link>

          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center gap-8 text-[13px] font-semibold uppercase tracking-[0.02em]">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    transitionTypes={["shutter"]}
                    aria-current={isActive(l.href) ? "page" : undefined}
                    className={`relative py-1 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-current after:transition-transform after:duration-500 ${
                      isActive(l.href) ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100"
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-4 justify-self-end">
            <span className="hidden items-center gap-2 font-mono text-[11px] uppercase tracking-widest sm:flex">
              <span className="rec-dot h-1.5 w-1.5 rounded-full bg-white" />
              Rec{" "}
              <span className="opacity-60">
                <Clock />
              </span>
            </span>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="-m-3 p-3 font-mono text-[12px] uppercase tracking-widest md:hidden"
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </header>

      {/* mobile menu (outside the blended header so it renders normally) */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-[99] flex flex-col justify-end bg-ink px-5 pb-10 text-cream transition-[clip-path] duration-700 ease-[cubic-bezier(.22,1,.36,1)] md:hidden ${
          open ? "[clip-path:inset(0_0_0_0)]" : "pointer-events-none [clip-path:inset(0_0_100%_0)]"
        }`}
      >
        <ul>
          {[{ label: "Home", href: "/" }, ...links].map((l, i) => (
            <li key={l.href} className="border-t border-line">
              <Link
                href={l.href}
                transitionTypes={["shutter"]}
                tabIndex={open ? 0 : -1}
                onClick={() => setOpen(false)}
                className="flex items-baseline justify-between py-4"
              >
                <span className={`${grotesk.className} text-[44px] font-extrabold uppercase leading-none tracking-[-0.04em]`}>
                  {l.label}
                </span>
                <span className="font-mono text-[11px] text-muted">0{i}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

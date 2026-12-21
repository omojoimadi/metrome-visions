"use client";

import { useState } from "react";
import { bebas } from "../fonts";
import { Arrow } from "./Icon";

/* ---- Contact channels: replace the links and handles with the real ones ---- */
const EMAIL = "hello@metromevisions.com";

const channels = [
  { label: "Instagram", note: "@metromevisions", href: "https://instagram.com/", external: true },
  { label: "WhatsApp", note: "Chat with us", href: "https://wa.me/", external: true },
  { label: "Email", note: EMAIL, href: `mailto:${EMAIL}`, external: false, copy: EMAIL },
  { label: "Phone", note: "+1 000 000 0000", href: "tel:+10000000000", external: false },
];

/**
 * Big channel rows. On hover the label fills with red from left to right
 * (a clipped text layer), the note slides in and the arrow spins. Email gets
 * a one-click copy button.
 */
export default function Channels() {
  const [copied, setCopied] = useState(false);

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.assign(`mailto:${text}`);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-muted">
        <span>Or talk first</span>
        <span className="flex items-center gap-2">
          <span className="rec-dot h-2 w-2 rounded-full bg-[#3ddc84]" /> Online · replies in hours
        </span>
      </div>

      <ul className="mt-6 border-b border-line">
        {channels.map((c, n) => (
          <li key={c.label} className="relative border-t border-line">
            <a
              href={c.href}
              {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="chan group flex items-center gap-4 py-5 md:py-6"
            >
              <span className="w-6 font-mono text-[10px] text-muted">0{n + 1}</span>
              <span className="min-w-0 flex-1">
                <span className={`${bebas.className} chan-label relative block text-[44px] leading-[0.9] md:text-[60px]`} data-text={c.label}>
                  {c.label}
                </span>
                <span className="mt-1 block truncate font-mono text-[11px] uppercase tracking-wider text-muted transition-colors duration-300 group-hover:text-cream">
                  {c.note}
                </span>
              </span>
              {!c.copy && (
                <span
                  aria-hidden
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-line text-[18px] transition-all duration-500 group-hover:rotate-45 group-hover:border-red group-hover:bg-red group-hover:text-white"
                >
                  <Arrow dir="up-right" />
                </span>
              )}
            </a>
            {c.copy && (
              <button
                type="button"
                onClick={() => copy(c.copy!)}
                aria-label={`Copy ${c.copy}`}
                className={`absolute right-0 top-1/2 flex h-12 -translate-y-1/2 items-center gap-2 rounded-full border px-4 font-mono text-[11px] uppercase tracking-widest transition-colors duration-300 ${
                  copied ? "border-[#3ddc84] bg-[#3ddc84] text-ink" : "border-line text-cream hover:border-cream"
                }`}
              >
                {copied ? "Copied" : "Copy"}
              </button>
            )}
          </li>
        ))}
      </ul>

      <div className="mt-8 grid grid-cols-2 gap-6 font-mono text-[11px] uppercase tracking-widest">
        <div>
          <p className="text-muted">Based in</p>
          <p className="mt-1 text-cream">Your city · travels worldwide</p>
        </div>
        <div>
          <p className="text-muted">Booking</p>
          <p className="mt-1 text-cream">Now: 2026 – 2027 dates</p>
        </div>
      </div>
    </div>
  );
}

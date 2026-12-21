"use client";

import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
  type ReactNode,
} from "react";
import { SERVICE_EVENT } from "../lib/events";
import { bebas, serif } from "../fonts";

/* ---- Step 1 options ---- */
const SESSIONS = [
  { key: "Weddings", image: "/images/photo-1.jpg" },
  { key: "Portraits", image: "/images/photo-2.jpg" },
  { key: "Events", image: "/images/photo-3.jpg" },
  { key: "Commercial", image: "/images/photo-4.jpg" },
  { key: "Travel", image: "/images/about-3.jpg" },
  { key: "Something else", image: "/images/photo-7.jpg" },
];
export const SERVICES = SESSIONS.map((s) => s.key);

const WHEN = ["This month", "Next 3 months", "Later this year", "Not sure yet"];

type Fields = {
  service: string;
  date: string;
  flexible: string;
  location: string;
  name: string;
  email: string;
  message: string;
};
const EMPTY: Fields = { service: "", date: "", flexible: "", location: "", name: "", email: "", message: "" };

const STEPS = ["The shoot", "The date", "About you"];

function today() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

function prettyDate(iso: string) {
  return new Date(iso + "T12:00:00").toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

const whenText = (f: Fields) => (f.date ? prettyDate(f.date) : f.flexible.toLowerCase());

/** Errors for one step, so each step can be checked before moving on. */
function stepErrors(step: number, f: Fields): Partial<Record<keyof Fields, string>> {
  const e: Partial<Record<keyof Fields, string>> = {};
  if (step === 0 && !f.service) e.service = "Pick what we're shooting.";
  if (step === 1) {
    if (!f.date && !f.flexible) e.date = "Choose a date, or tell us roughly when.";
    else if (f.date && f.date < today()) e.date = "That date has already passed.";
  }
  if (step === 2) {
    if (f.name.trim().length < 2) e.name = "Tell us your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = "That email doesn't look right.";
  }
  return e;
}

/** Builds a downloadable calendar invite for the requested session. */
function downloadIcs(f: Fields) {
  if (!f.date) return;
  const day = f.date.replace(/-/g, "");
  const next = new Date(f.date + "T12:00:00");
  next.setDate(next.getDate() + 1);
  const end = next.toISOString().slice(0, 10).replace(/-/g, "");
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Metrome Visions//Booking//EN",
    "BEGIN:VEVENT",
    `UID:${Date.now()}@metromevisions`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").slice(0, 15)}Z`,
    `DTSTART;VALUE=DATE:${day}`,
    `DTEND;VALUE=DATE:${end}`,
    `SUMMARY:${f.service} session with Metrome Visions (pending)`,
    "DESCRIPTION:Requested through metromevisions. We'll confirm the time by email.",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = "metrome-visions-session.ics";
  a.click();
  URL.revokeObjectURL(url);
}

/**
 * Three-step booking flow styled like a roll of film: FR 01 → 02 → 03.
 * Each step is checked before moving on; "Book weddings" etc. elsewhere on
 * the page pre-select the shoot and skip straight to the date.
 */
export default function BookingForm({ initialService }: { initialService?: string }) {
  const preset = initialService && SERVICES.includes(initialService) ? initialService : "";
  const [f, setF] = useState<Fields>({ ...EMPTY, service: preset });
  const [step, setStep] = useState(preset ? 1 : 0);
  const [dir, setDir] = useState(1);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const panel = useRef<HTMLDivElement>(null);

  const set = (k: keyof Fields, v: string) => {
    setF((x) => ({ ...x, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const goto = (n: number) => {
    setDir(n > step ? 1 : -1);
    setStep(n);
    setErrors({});
  };

  const next = () => {
    const e = stepErrors(step, f);
    if (Object.keys(e).length) {
      setErrors(e);
      return false;
    }
    goto(step + 1);
    return true;
  };

  // Move focus into the new step for keyboard and screen reader users.
  useEffect(() => {
    panel.current?.querySelector<HTMLElement>("[data-autofocus]")?.focus({ preventScroll: true });
  }, [step]);

  // Booking shortcuts elsewhere on the page pre-select the shoot.
  useEffect(() => {
    const onService = (e: Event) => {
      const wanted = (e as CustomEvent<string>).detail;
      if (SERVICES.includes(wanted)) {
        setF((x) => ({ ...x, service: wanted }));
        setStatus("idle");
        setDir(1);
        setStep(1);
      }
    };
    window.addEventListener(SERVICE_EVENT, onService);
    return () => window.removeEventListener(SERVICE_EVENT, onService);
  }, []);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (step < 2) {
      next();
      return;
    }
    const errs = stepErrors(2, f);
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setStatus("sending");
    // Demo: no backend yet. Swap this for a fetch() to Formspree/Resend/an API route.
    await new Promise((r) => setTimeout(r, 1400));
    setStatus("sent");
  };

  const reset = () => {
    setF(EMPTY);
    setStatus("idle");
    goto(0);
  };

  const input =
    "w-full border-b bg-transparent py-3 text-[18px] text-cream placeholder:text-muted/70 outline-none transition-colors duration-300";
  const line = (k: keyof Fields) => (errors[k] ? "border-[#ffb547]" : "border-line focus:border-cream");

  if (status === "sent") {
    return (
      <div className="relative overflow-hidden rounded-[4px] border border-line bg-surface p-8 text-cream [color-scheme:dark] md:p-12" aria-live="polite">
        <div className="fade-up relative flex min-h-[460px] flex-col items-center justify-center text-center">
          <Confetti />
          <svg width="84" height="84" viewBox="0 0 84 84" aria-hidden>
            <circle cx="42" cy="42" r="40" fill="#ed1c2b" />
            <path d="M26 43l11 11 21-23" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" className="animate-draw" />
          </svg>
          <p className="mt-6 font-mono text-[11px] uppercase tracking-widest text-muted">Roll developed</p>
          <h3 className={`${bebas.className} mt-2 text-[48px] leading-none md:text-[64px]`}>
            It&apos;s a date, <span className={`${serif.className} text-red`}>{f.name.split(" ")[0]}</span>
          </h3>
          <p className="mt-4 max-w-[440px] text-[15px] leading-[1.6] text-cream/75">
            Your <strong className="text-cream">{f.service.toLowerCase()}</strong> request for{" "}
            <strong className="text-cream">{whenText(f)}</strong> is in. We&apos;ll reply to{" "}
            <strong className="text-cream">{f.email}</strong> within 24 hours.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {f.date && (
              <button
                type="button"
                onClick={() => downloadIcs(f)}
                className="rounded-full bg-red px-6 py-3.5 text-[14px] font-bold text-white transition-colors hover:bg-[#ff2d3b]"
              >
                Add to calendar
              </button>
            )}
            <button
              type="button"
              onClick={reset}
              className="rounded-full border border-line px-6 py-3.5 text-[14px] font-bold transition-colors hover:bg-cream hover:text-ink"
            >
              Send another request
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      noValidate
      className="relative overflow-hidden rounded-[4px] border border-line bg-surface text-cream [color-scheme:dark]"
    >
      {/* film-strip progress header */}
      <div className="flex items-stretch border-b border-line">
        {STEPS.map((label, n) => {
          const done = n < step;
          const on = n === step;
          return (
            <button
              key={label}
              type="button"
              onClick={() => (n < step ? goto(n) : n === step + 1 ? next() : undefined)}
              disabled={n > step + 1}
              aria-current={on ? "step" : undefined}
              className={`relative flex-1 px-4 py-4 text-left transition-colors md:px-6 ${
                n > 0 ? "border-l border-line" : ""
              } ${on ? "bg-ink" : "hover:bg-ink/50"}`}
            >
              <span className={`block font-mono text-[10px] uppercase tracking-widest ${on ? "text-red" : "text-muted"}`}>
                FR 0{n + 1} {done && "✓"}
              </span>
              <span className={`mt-1 block text-[13px] font-medium md:text-[14px] ${on || done ? "text-cream" : "text-muted"}`}>
                {label}
              </span>
              {on && <span className="absolute inset-x-0 bottom-0 h-[2px] bg-red" />}
            </button>
          );
        })}
      </div>

      <div ref={panel} className="relative min-h-[430px] p-6 md:p-10">
        <div
          key={step}
          className="step-in"
          style={{ "--from": `${dir * 40}px` } as CSSProperties}
        >
          {step === 0 && (
            <fieldset>
              <legend className={`${bebas.className} text-[36px] leading-none md:text-[44px]`}>
                What are we <span className={`${serif.className} text-red`}>shooting?</span>
              </legend>
              <div className="mt-7 grid grid-cols-2 gap-3 md:grid-cols-3">
                {SESSIONS.map((s, n) => {
                  const on = f.service === s.key;
                  return (
                    <label
                      key={s.key}
                      className={`group relative h-[110px] cursor-pointer overflow-hidden rounded-[4px] border-2 transition-colors md:h-[130px] ${
                        on ? "border-red" : "border-transparent"
                      } has-[:focus-visible]:border-cream`}
                    >
                      <input
                        type="radio"
                        name="service"
                        value={s.key}
                        checked={on}
                        data-autofocus={n === 0 ? "" : undefined}
                        onChange={() => set("service", s.key)}
                        className="sr-only"
                      />
                      <Image
                        src={s.image}
                        alt=""
                        fill
                        sizes="200px"
                        className={`object-cover transition-[transform,filter] duration-700 group-hover:scale-110 ${on ? "" : "grayscale"}`}
                      />
                      <span className={`absolute inset-0 transition-colors ${on ? "bg-red/35" : "bg-ink/55 group-hover:bg-ink/35"}`} />
                      <span className={`${bebas.className} absolute bottom-2.5 left-3 text-[24px] leading-none text-cream md:text-[28px]`}>
                        {s.key}
                      </span>
                      {on && (
                        <span className="absolute right-2.5 top-2.5 flex h-6 w-6 items-center justify-center rounded-full bg-red text-[12px] text-white">
                          ✓
                        </span>
                      )}
                    </label>
                  );
                })}
              </div>
              <Err msg={errors.service} />
            </fieldset>
          )}

          {step === 1 && (
            <div>
              <h3 className={`${bebas.className} text-[36px] leading-none md:text-[44px]`}>
                When&apos;s the <span className={`${serif.className} text-red`}>moment?</span>
              </h3>
              <p className="mt-2 text-[14px] text-muted">
                {f.service} · pick an exact date, or tell us roughly when.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
                <Field label="Exact date" error={errors.date}>
                  <input
                    type="date"
                    min={today()}
                    data-autofocus=""
                    value={f.date}
                    onChange={(e) => {
                      set("date", e.target.value);
                      set("flexible", "");
                    }}
                    className={`${input} ${line("date")} [color-scheme:dark]`}
                  />
                </Field>
                <Field label="Location (optional)">
                  <input
                    placeholder="City, venue or ‘no idea yet’"
                    value={f.location}
                    onChange={(e) => set("location", e.target.value)}
                    className={`${input} ${line("location")}`}
                  />
                </Field>
              </div>

              <p className="mt-8 font-mono text-[10px] uppercase tracking-widest text-muted">Or roughly</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {WHEN.map((w) => {
                  const on = f.flexible === w;
                  return (
                    <button
                      key={w}
                      type="button"
                      onClick={() => {
                        set("flexible", on ? "" : w);
                        set("date", "");
                      }}
                      className={`rounded-full border px-4 py-2 text-[13px] transition-colors ${
                        on ? "border-red bg-red text-white" : "border-line text-cream/85 hover:border-cream/60"
                      }`}
                    >
                      {w}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h3 className={`${bebas.className} text-[36px] leading-none md:text-[44px]`}>
                Who&apos;s in the <span className={`${serif.className} text-red`}>frame?</span>
              </h3>
              <p className="mt-2 text-[14px] text-muted">
                {f.service} · {whenText(f)}
                {f.location && ` · ${f.location}`}
              </p>
              <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
                <Field label="Your name" error={errors.name}>
                  <input
                    autoComplete="name"
                    data-autofocus=""
                    placeholder="Jane Doe"
                    value={f.name}
                    onChange={(e) => set("name", e.target.value)}
                    className={`${input} ${line("name")}`}
                  />
                </Field>
                <Field label="Email" error={errors.email}>
                  <input
                    type="email"
                    autoComplete="email"
                    placeholder="jane@email.com"
                    value={f.email}
                    onChange={(e) => set("email", e.target.value)}
                    className={`${input} ${line("email")}`}
                  />
                </Field>
              </div>
              <div className="mt-8">
                <Field label="Anything we should know? (optional)">
                  <textarea
                    rows={2}
                    placeholder="The vibe, how many people, a photo you love…"
                    value={f.message}
                    onChange={(e) => set("message", e.target.value)}
                    className={`${input} ${line("message")} resize-none`}
                  />
                </Field>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* nav */}
      <div className="flex items-center justify-between border-t border-line p-4 md:px-10 md:py-5">
        <button
          type="button"
          onClick={() => goto(step - 1)}
          className={`font-mono text-[11px] uppercase tracking-widest text-muted transition-colors hover:text-cream ${
            step === 0 ? "invisible" : ""
          }`}
        >
          ← Back
        </button>
        <button
          type="submit"
          disabled={status === "sending"}
          className="group flex h-12 items-center gap-3 rounded-full bg-red px-7 text-[14px] font-bold text-white transition-colors hover:bg-[#ff2d3b] disabled:cursor-wait disabled:opacity-80"
        >
          {status === "sending" ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
              Developing…
            </>
          ) : (
            <>
              {step < 2 ? "Next frame" : "Send request"}
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="block font-mono text-[10px] uppercase tracking-widest text-muted">{label}</span>
      {children}
      <Err msg={error} />
    </label>
  );
}

function Err({ msg }: { msg?: string }) {
  return (
    <span
      aria-live="polite"
      className={`block overflow-hidden text-[13px] font-medium text-[#ffb547] transition-all duration-300 ${
        msg ? "mt-2 max-h-6 opacity-100" : "max-h-0 opacity-0"
      }`}
    >
      {msg}
    </span>
  );
}

const COLORS = ["#ed1c2b", "#ffb547", "#f3ede2", "#ff7a59", "#ffffff"];

function Confetti() {
  // Fixed pseudo-random layout so server and client markup match.
  const pieces = Array.from({ length: 48 }, (_, i) => {
    const angle = (i / 48) * Math.PI * 2;
    const dist = 140 + ((i * 37) % 160);
    return {
      x: Math.cos(angle) * dist,
      y: Math.sin(angle) * dist - 60,
      rot: (i * 97) % 720,
      color: COLORS[i % COLORS.length],
      delay: (i % 6) * 30,
      w: 6 + (i % 3) * 3,
    };
  });
  return (
    <div aria-hidden className="pointer-events-none absolute left-1/2 top-[30%]">
      {pieces.map((p, i) => (
        <span
          key={i}
          className="confetti-piece absolute block rounded-[2px]"
          style={
            {
              width: p.w,
              height: p.w * 1.6,
              background: p.color,
              "--x": `${p.x}px`,
              "--y": `${p.y}px`,
              "--rot": `${p.rot}deg`,
              "--d": `${p.delay}ms`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

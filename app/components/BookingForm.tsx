"use client";

import { useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from "react";
import { grotesk, marker } from "../fonts";
import { services } from "../lib/services";
import Clock from "./Clock";
import { Arrow } from "./Icon";

/* ---- options ---- */
const SESSIONS = [...services.map((s) => ({ key: s.key, color: s.color })), { key: "Something else", color: "#8c857b" }];
const SERVICES = SESSIONS.map((s) => s.key);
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
type Errors = Partial<Record<keyof Fields, string>>;
const EMPTY: Fields = { service: "", date: "", flexible: "", location: "", name: "", email: "", message: "" };
const ORDER: (keyof Fields)[] = ["service", "date", "name", "email"];

function today() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

const shortDate = (iso: string) =>
  new Date(iso + "T12:00:00").toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
const longDate = (iso: string) =>
  new Date(iso + "T12:00:00").toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric", year: "numeric" });
const ROUGHLY: Record<string, string> = {
  "This month": "this month",
  "Next 3 months": "the next 3 months",
  "Later this year": "later this year",
  "Not sure yet": "a date we'll pick together",
};
const whenText = (f: Fields) => (f.date ? longDate(f.date) : ROUGHLY[f.flexible] ?? f.flexible.toLowerCase());

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (!f.service) e.service = "Pick what we're shooting.";
  if (!f.date && !f.flexible) e.date = "Choose a date, or tell us roughly when.";
  else if (f.date && f.date < today()) e.date = "That date has already passed.";
  if (f.name.trim().length < 2) e.name = "Tell us your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = "That email doesn't look right.";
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
 * The booking "call sheet": one light form, with a film clapperboard above
 * it that fills in (in chalk) as you type. Sending snaps the clapper shut.
 * `initialService` comes from /contact?service=… (the "Book X" buttons).
 */
export default function BookingForm({ initialService }: { initialService?: string }) {
  const preset = initialService && SERVICES.includes(initialService) ? initialService : "";
  const [f, setF] = useState<Fields>({ ...EMPTY, service: preset });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const form = useRef<HTMLFormElement>(null);

  const set = (k: keyof Fields, v: string) => {
    setF((x) => ({ ...x, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const ready = Object.keys(validate(f)).length === 0;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const errs = validate(f);
    if (Object.keys(errs).length) {
      setErrors(errs);
      const first = ORDER.find((k) => errs[k]);
      form.current?.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus();
      return;
    }
    setStatus("sending");
    // Demo: no backend yet. Swap this for a fetch() to Formspree/Resend/an API route.
    await new Promise((r) => setTimeout(r, 1300));
    setStatus("sent");
  };

  const reset = () => {
    setF(EMPTY);
    setErrors({});
    setStatus("idle");
  };

  const when = f.date ? shortDate(f.date) : f.flexible;
  const input =
    "w-full border-b bg-transparent py-2.5 text-[18px] text-ink placeholder:text-ink/30 outline-none transition-colors duration-300 [color-scheme:light]";
  const line = (k: keyof Fields) => (errors[k] ? "border-red" : "border-ink/25 focus:border-ink");

  return (
    <div>
      <Slate
        scene={f.service}
        when={when}
        location={f.location}
        client={f.name.trim().split(" ")[0]}
        state={status === "sent" ? "shut" : status === "sending" ? "clap" : ready ? "ready" : "open"}
      />

      {status === "sent" ? (
        <div className="relative mt-8 border-t border-ink pt-8" aria-live="polite">
          <Confetti />
          <p className="font-mono text-[10px] uppercase tracking-widest text-ink/60">Request sent · roll developed</p>
          <p className={`${grotesk.className} mt-3 text-[34px] font-semibold leading-[1.05] tracking-[-0.04em] md:text-[44px]`}>
            It&apos;s a date,{" "}
            <span className={`${marker.className} inline-block -rotate-2 font-normal tracking-normal text-red`}>
              {f.name.trim().split(" ")[0]}.
            </span>
          </p>
          <p className="mt-4 max-w-[480px] text-[16px] leading-[1.65] text-ink/75">
            Your <strong className="text-ink">{f.service.toLowerCase()}</strong> request for{" "}
            <strong className="text-ink">{whenText(f)}</strong> is in. We&apos;ll reply to{" "}
            <strong className="text-ink">{f.email}</strong> within 24 hours.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {f.date && (
              <button
                type="button"
                onClick={() => downloadIcs(f)}
                className="flex h-12 items-center rounded-full bg-ink px-6 text-[14px] font-bold text-cream transition-colors hover:bg-red"
              >
                Add to calendar
              </button>
            )}
            <button
              type="button"
              onClick={reset}
              className="flex h-12 items-center rounded-full border border-ink/25 px-6 text-[14px] font-bold transition-colors hover:border-ink"
            >
              Send another request
            </button>
          </div>
        </div>
      ) : (
        <form ref={form} onSubmit={submit} noValidate className="mt-8">
          {/* 01 */}
          <Question n="01" title="What are we shooting?" error={errors.service}>
            <div className="mt-4 flex flex-wrap gap-2" role="radiogroup" aria-label="What are we shooting?">
              {SESSIONS.map((s, i) => {
                const on = f.service === s.key;
                return (
                  <button
                    key={s.key}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    data-field={i === 0 ? "service" : undefined}
                    onClick={() => set("service", s.key)}
                    className={`flex h-10 items-center gap-2 border px-3.5 font-mono text-[11px] uppercase tracking-widest transition-colors ${
                      on ? "border-ink bg-ink text-cream" : "border-ink/20 hover:border-ink"
                    }`}
                  >
                    <span className="flex h-3.5 w-3.5 items-center justify-center border" style={{ borderColor: s.color }}>
                      <span className={`h-1.5 w-1.5 transition-transform ${on ? "scale-150" : ""}`} style={{ background: s.color }} />
                    </span>
                    {s.key}
                  </button>
                );
              })}
            </div>
          </Question>

          {/* 02 */}
          <Question n="02" title="When?" error={errors.date}>
            <div className="mt-3 grid grid-cols-1 gap-5 sm:grid-cols-[220px_1fr] sm:items-end">
              <input
                type="date"
                data-field="date"
                aria-label="Exact date"
                min={today()}
                value={f.date}
                onChange={(e) => {
                  set("date", e.target.value);
                  if (e.target.value) set("flexible", "");
                }}
                className={`${input} ${line("date")}`}
              />
              <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Or roughly when">
                {WHEN.map((w) => {
                  const on = f.flexible === w;
                  return (
                    <button
                      key={w}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      onClick={() => {
                        set("flexible", on ? "" : w);
                        set("date", "");
                      }}
                      className={`h-9 rounded-full border px-3.5 text-[13px] transition-colors ${
                        on ? "border-ink bg-ink text-cream" : "border-ink/20 hover:border-ink"
                      }`}
                    >
                      {w}
                    </button>
                  );
                })}
              </div>
            </div>
          </Question>

          {/* 03 */}
          <Question n="03" title="Where?" hint="Optional">
            <input
              type="text"
              value={f.location}
              onChange={(e) => set("location", e.target.value)}
              placeholder="City, venue, or 'no idea yet'"
              aria-label="Location"
              className={`${input} mt-2 ${line("location")}`}
            />
          </Question>

          {/* 04 */}
          <Question n="04" title="Who are we talking to?">
            <div className="mt-2 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
              <label className="block">
                <span className="sr-only">Your name</span>
                <input
                  type="text"
                  data-field="name"
                  autoComplete="name"
                  value={f.name}
                  onChange={(e) => set("name", e.target.value)}
                  placeholder="Your name"
                  aria-invalid={!!errors.name}
                  className={`${input} ${line("name")}`}
                />
                <Err msg={errors.name} />
              </label>
              <label className="block">
                <span className="sr-only">Email</span>
                <input
                  type="email"
                  data-field="email"
                  autoComplete="email"
                  value={f.email}
                  onChange={(e) => set("email", e.target.value)}
                  placeholder="Email address"
                  aria-invalid={!!errors.email}
                  className={`${input} ${line("email")}`}
                />
                <Err msg={errors.email} />
              </label>
            </div>
          </Question>

          {/* 05 */}
          <Question n="05" title="Anything we should know?" hint="Optional" last>
            <textarea
              rows={3}
              value={f.message}
              onChange={(e) => set("message", e.target.value)}
              placeholder="The vibe, the people, the must-have shots…"
              aria-label="Message"
              className={`${input} mt-2 resize-none ${line("message")}`}
            />
          </Question>

          <button
            type="submit"
            disabled={status === "sending"}
            className="group mt-8 flex h-14 w-full items-center justify-between bg-ink px-6 font-mono text-[12px] uppercase tracking-widest text-cream transition-colors hover:bg-red disabled:cursor-wait"
          >
            <span className="flex items-center gap-2.5">
              <span className={`h-2 w-2 rounded-full bg-red group-hover:bg-cream ${status === "sending" ? "rec-dot" : ""}`} />
              {status === "sending" ? "Rolling…" : "Send request"}
            </span>
            <Arrow className="text-[16px] transition-transform duration-300 group-hover:translate-x-1" />
          </button>
          <p className="mt-3 font-mono text-[10px] uppercase tracking-widest text-ink/50">
            Replies within 24 hours · no spam, ever
          </p>
        </form>
      )}
    </div>
  );
}

function Question({
  n,
  title,
  hint,
  error,
  last,
  children,
}: {
  n: string;
  title: string;
  hint?: string;
  error?: string;
  last?: boolean;
  children: ReactNode;
}) {
  return (
    <fieldset className={`border-t border-ink/15 py-6 ${last ? "border-b" : ""}`}>
      <legend className="contents">
        <span className="flex items-baseline gap-3">
          <span className="font-mono text-[10px] text-ink/50">{n}</span>
          <span className={`${grotesk.className} text-[22px] font-semibold tracking-[-0.03em] md:text-[26px]`}>{title}</span>
          {hint && <span className="font-mono text-[10px] uppercase tracking-widest text-ink/40">{hint}</span>}
        </span>
      </legend>
      {children}
      <Err msg={error} />
    </fieldset>
  );
}

function Err({ msg }: { msg?: string }) {
  return (
    <span
      aria-live="polite"
      className={`block overflow-hidden text-[13px] font-medium text-red transition-all duration-300 ${
        msg ? "mt-2 max-h-6 opacity-100" : "max-h-0 opacity-0"
      }`}
    >
      {msg}
    </span>
  );
}

/**
 * A film clapperboard that fills in as the form is filled. The clapper arm
 * opens wider once everything required is in, claps while sending and stays
 * shut when the request has gone.
 */
function Slate({
  scene,
  when,
  location,
  client,
  state,
}: {
  scene: string;
  when: string;
  location: string;
  client: string;
  state: "open" | "ready" | "clap" | "shut";
}) {
  const chalk = `${marker.className} block truncate text-[18px] leading-tight text-cream md:text-[22px]`;
  const empty = <span className="text-cream/20">—</span>;
  const cell = "border-cream/25 px-3 py-2 md:px-4";
  const label = "block font-mono text-[9px] uppercase tracking-widest text-cream/50";

  return (
    <div aria-hidden className="select-none pt-[calc(28px+min(14vw,88px))]">
      <div className="relative">
        {/* clapper arm */}
        <div
          className={`slate-arm absolute -top-7 left-0 right-0 h-7 origin-bottom-left ${state}`}
          style={{ background: "repeating-linear-gradient(-60deg, #f3ede2 0 18px, #0d0b0a 18px 36px)" } as CSSProperties}
        />
        {/* fixed stripe */}
        <div className="h-5" style={{ background: "repeating-linear-gradient(60deg, #f3ede2 0 18px, #0d0b0a 18px 36px)" }} />
        <div className="bg-ink text-cream">
          <div className="flex items-center justify-between border-b border-cream/25 px-3 py-2 md:px-4">
            <span className="font-mono text-[10px] uppercase tracking-widest text-cream/70">Prod. Metrome Visions</span>
            <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-cream/70">
              <span className={`h-1.5 w-1.5 rounded-full bg-red ${state === "shut" ? "" : "rec-dot"}`} />
              <Clock />
            </span>
          </div>
          {state === "shut" ? (
            <div className="slate-wrap flex h-[132px] items-center justify-center md:h-[150px]">
              <span className={`${marker.className} -rotate-3 text-[40px] text-cream md:text-[52px]`}>
                That&apos;s a <span className="text-red">wrap!</span>
              </span>
            </div>
          ) : (
            <div className="grid grid-cols-2">
              <div className={`${cell} border-b border-r`}>
                <span className={label}>Scene</span>
                <span className={chalk}>{scene || empty}</span>
              </div>
              <div className={`${cell} border-b`}>
                <span className={label}>Date</span>
                <span className={chalk}>{when || empty}</span>
              </div>
              <div className={`${cell} border-r`}>
                <span className={label}>Location</span>
                <span className={chalk}>{location || empty}</span>
              </div>
              <div className={cell}>
                <span className={label}>Client</span>
                <span className={chalk}>{client || empty}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const COLORS = ["#ed1c2b", "#ffb547", "#0d0b0a", "#ff7a59", "#8c857b"];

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
    <div aria-hidden className="pointer-events-none absolute left-1/2 top-0">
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

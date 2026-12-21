/**
 * Drawn icons instead of arrow characters: phones render ↗ ↔ ↖ etc. as
 * emoji, and the web fonts here don't include arrows at all.
 * Sized to the surrounding text (1em) and coloured with currentColor.
 */
type Dir = "right" | "left" | "up" | "up-right" | "up-left" | "left-right";

const ROTATE: Record<Exclude<Dir, "left-right">, number> = {
  right: 0,
  left: 180,
  up: -90,
  "up-right": -45,
  "up-left": -135,
};

const base = "inline-block shrink-0 align-[-0.125em]";

export function Arrow({ dir = "right", className = "" }: { dir?: Dir; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={`${base} ${className}`}
      style={dir === "left-right" ? undefined : { transform: `rotate(${ROTATE[dir]}deg)` }}
    >
      {dir === "left-right" ? <path d="M3 12h18M7 7l-5 5 5 5M17 7l5 5-5 5" /> : <path d="M4 12h16M14 6l6 6-6 6" />}
    </svg>
  );
}

export function Close({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden className={`${base} ${className}`}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function Check({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden className={`${base} ${className}`}>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

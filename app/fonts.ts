import { Bebas_Neue, Instrument_Serif, Inter_Tight, Permanent_Marker } from "next/font/google";

/** Condensed display face (kept for the "Ways of seeing" scatter and numbers). */
export const bebas = Bebas_Neue({ subsets: ["latin"], weight: "400" });

/** Italic serif accent, used for single emphasised words in headlines. */
export const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic" });

/** Upright serif for editorial titles ("Roll III", archive rows). */
export const serifUp = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "normal" });

/** Heavy grotesk for the big page headlines. */
export const grotesk = Inter_Tight({ subsets: ["latin"], weight: ["500", "600", "800"] });

/** Hand-drawn marker accent: one word per headline, like a note on a print. */
export const marker = Permanent_Marker({ subsets: ["latin"], weight: "400" });

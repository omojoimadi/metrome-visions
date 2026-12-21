/**
 * Portfolio photos. The camera data is illustrative for the demo:
 * replace with the real EXIF of each shot.
 */
export type Shot = {
  src: string;
  title: string;
  category: string;
  /** tall = 2 rows, wide = 2 columns in the grid view */
  size?: "tall" | "wide";
  lens: string;
  aperture: string;
  shutter: string;
  iso: number;
};

export const shots: Shot[] = [
  { src: "/images/photo-1.jpg", title: "Golden Hour Vows", category: "Weddings", size: "tall", lens: "85mm", aperture: "f/1.8", shutter: "1/500", iso: 200 },
  { src: "/images/photo-2.jpg", title: "Quiet Confidence", category: "Portraits", lens: "85mm", aperture: "f/2.0", shutter: "1/250", iso: 400 },
  { src: "/images/about-3.jpg", title: "Above the Clouds", category: "Travel", size: "wide", lens: "24mm", aperture: "f/8", shutter: "1/1000", iso: 100 },
  { src: "/images/photo-3.jpg", title: "Night of Lights", category: "Events", lens: "35mm", aperture: "f/1.4", shutter: "1/125", iso: 1600 },
  { src: "/images/photo-5.jpg", title: "Street Couture", category: "Fashion", size: "tall", lens: "50mm", aperture: "f/2.8", shutter: "1/320", iso: 200 },
  { src: "/images/photo-4.jpg", title: "Brand in Focus", category: "Commercial", lens: "100mm", aperture: "f/5.6", shutter: "1/160", iso: 100 },
  { src: "/images/about-1.jpg", title: "Behind the Lens", category: "Portraits", size: "tall", lens: "35mm", aperture: "f/2.0", shutter: "1/200", iso: 400 },
  { src: "/images/photo-6.jpg", title: "Caps in the Air", category: "Graduation", lens: "24mm", aperture: "f/4", shutter: "1/800", iso: 200 },
  { src: "/images/about-2.jpg", title: "Old Friends", category: "Events", size: "wide", lens: "35mm", aperture: "f/2.8", shutter: "1/250", iso: 800 },
  { src: "/images/photo-7.jpg", title: "Long Road Home", category: "Travel", lens: "50mm", aperture: "f/5.6", shutter: "1/640", iso: 100 },
  { src: "/images/ghazi.jpg", title: "Wanderlust", category: "Travel", lens: "35mm", aperture: "f/4", shutter: "1/500", iso: 200 },
];

export const frameNo = (s: Shot) => `FR.${String(shots.indexOf(s) + 1).padStart(2, "0")}`;

export const exifLine = (s: Shot) => `${s.lens} · ${s.aperture} · ${s.shutter} · ISO ${s.iso}`;

/** URL slug for a shot's story page, e.g. "golden-hour-vows". */
export const slugOf = (s: Shot) =>
  s.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

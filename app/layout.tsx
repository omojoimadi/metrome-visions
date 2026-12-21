import type { Metadata, Viewport } from "next";
import { DM_Sans, JetBrains_Mono } from "next/font/google";
import Cursor from "./components/Cursor";
import Header from "./components/Header";
import ScrollProgress from "./components/ScrollProgress";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const mono = JetBrains_Mono({
  variable: "--font-jb-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Metrome Visions | Real Moments. Beautiful Memories.",
  description:
    "Wedding, portrait, event, commercial and travel photography that captures real emotion in a timeless way. Book your session with Metrome Visions.",
  openGraph: {
    title: "Metrome Visions",
    description: "Real moments. Beautiful memories.",
    images: ["/images/photo-1.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#ed1c2b",
};

/**
 * Runs before first paint: skips the film-leader intro if it already played
 * this visit, the visit started on another page (e.g. a shared story link),
 * or the visitor prefers reduced motion, so it never flashes.
 */
const introGate = `try{if(location.pathname!=='/'){sessionStorage.setItem('metrome-intro','1')}if(sessionStorage.getItem('metrome-intro')||matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('intro-seen')}}catch(e){document.documentElement.classList.add('intro-seen')}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${mono.variable} antialiased`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: introGate }} />
      </head>
      <body id="top" className="font-sans">
        <div aria-hidden className="grain" />
        <Cursor />
        <ScrollProgress />
        <Header />
        {children}
      </body>
    </html>
  );
}

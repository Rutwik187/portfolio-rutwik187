import { Instrument_Serif, Kalam, Manrope } from "next/font/google"
import localFont from "next/font/local"
import { GeistSans } from "geist/font/sans"

import { cn } from "@/lib/utils"

const fontSans = GeistSans

// The labels' face. The `geist` package gives it an Arial-shaped fallback,
// which is proportional, so mono labels re-wrapped when the font arrived and
// moved the hero. A monospace fallback keeps every character the same width
// (Geist Mono's advance is 0.6em, like Menlo's and Courier's), so the swap
// changes the letters, not the lines.
const fontMono = localFont({
  src: "../../node_modules/geist/dist/fonts/geist-mono/GeistMono-Variable.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
  adjustFontFallback: false,
  fallback: [
    "ui-monospace",
    "SFMono-Regular",
    "Menlo",
    "Consolas",
    "monospace",
  ],
})

const fontStory = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-story",
})

const fontDisplay = Manrope({
  subsets: ["latin"],
  display: "swap",
  adjustFontFallback: true,
  variable: "--font-manrope",
})

// Reviewer's ink: a hand used only for short marks a person would make on a
// proof. Never preloaded; nothing a visitor must read is set in it.
const fontHand = Kalam({
  weight: "400",
  subsets: ["latin", "devanagari"],
  display: "swap",
  preload: false,
  variable: "--font-kalam",
})

export const fontVariables = cn(
  fontSans.variable,
  fontMono.variable,
  fontDisplay.variable,
  fontHand.variable,
  fontStory.variable,
  "[--font-display:var(--font-manrope)] [--font-handwritten:var(--font-kalam)] [--font-mono:var(--font-geist-mono)] [--font-sans:var(--font-geist-sans)]"
)

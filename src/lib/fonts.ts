import { Anek_Latin, Geist_Mono, Kalam } from "next/font/google"

import { cn } from "@/lib/utils"

/*
 * One family for everything, by Ek Type in Mumbai. Its width axis does the
 * work of a second typeface: titles are narrow and heavy, text is normal.
 */
const fontText = Anek_Latin({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-anek",
  display: "swap",
})

// The terminal and code. A proportional fallback can rewrap mono text when
// the font arrives.
const fontMono = Geist_Mono({
  subsets: ["latin"],
  preload: false,
  variable: "--font-geist-mono",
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

// A hand used only for short marks a person would make. Never preloaded;
// nothing a visitor must read is set in it.
const fontHand = Kalam({
  weight: "400",
  subsets: ["latin", "devanagari"],
  display: "swap",
  preload: false,
  variable: "--font-kalam",
})

export const fontVariables = cn(
  fontText.variable,
  fontMono.variable,
  fontHand.variable,
  "[--font-display:var(--font-anek)] [--font-handwritten:var(--font-kalam)] [--font-mono:var(--font-geist-mono)] [--font-sans:var(--font-anek)]"
)

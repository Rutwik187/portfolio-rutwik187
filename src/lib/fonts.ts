import { Geist, Geist_Mono, Kalam, Space_Grotesk } from "next/font/google"

import { cn } from "@/lib/utils"

const fontSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
})

// A proportional fallback can rewrap the mono labels when the font arrives.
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

const fontDisplay = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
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
  fontHand.variable,
  fontDisplay.variable,
  "[--font-handwritten:var(--font-kalam)] [--font-mono:var(--font-geist-mono)] [--font-sans:var(--font-geist-sans)]"
)

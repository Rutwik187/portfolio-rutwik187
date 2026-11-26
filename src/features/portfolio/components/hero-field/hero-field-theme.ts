import { isDarkMode, readCssColor, type Rgb } from "@/lib/css-color"

export type FieldColors = {
  dark: boolean
  /** The sketch: chalk on the night paper, graphite on the day paper. */
  ink: Rgb
  /** The highlights. A deeper saffron by day, so it holds on paper. */
  brand: Rgb
  /** The reviewer's hand, on particles crossing the seam. */
  ballpoint: Rgb
}

/** Reads the field's colours from the theme tokens. */
export function readFieldColors(): FieldColors {
  const dark = isDarkMode()
  return {
    dark,
    ink: readCssColor("--ink", dark ? [0.95, 0.94, 0.92] : [0.13, 0.12, 0.11]),
    brand: readCssColor(dark ? "--brand" : "--brand-2", [1, 0.6, 0.2]),
    ballpoint: readCssColor("--ballpoint", [0.3, 0.4, 0.9]),
  }
}

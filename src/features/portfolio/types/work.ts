import type { StaticImageData } from "next/image"

export type Device = "desktop" | "phone"

export type Shot = {
  src: StaticImageData
  alt: string
  caption: string
  device: Device
}

export type WorkLink = {
  label: string
  href: string
}

export type WorkStep = {
  title: string
  detail: string
}

export type DemoHotspot = {
  label: string
  target: string
  /** Centre of the target as percentages of the full capture. */
  x: number
  y: number
}

export type DemoFrame = {
  id: string
  caption: string
  src: StaticImageData
  hotspots: DemoHotspot[]
  view?: {
    zoom?: number
    align?: "left" | "center" | "right"
    /** Initial position as a fraction of the available vertical scroll. */
    scroll?: number
  }
}

export type DemoFlow = {
  device: Device
  host?: string
  frames: DemoFrame[]
}

export type WorkDemo = {
  flows: DemoFlow[]
}

export type ReviewPart = string | { before: string; after: string }

export type VignetteStep = {
  input: string
  result: string
  tone: "accent" | "pass" | "blocked"
}

export type CaseVignetteData = {
  title: string
  description: string
} & (
  | { kind: "review"; passage: ReviewPart[] }
  | { kind: "race"; requests: number; rooms: number; bookings: number }
  | {
      kind: "scan" | "safety" | "pricing" | "payment" | "archive"
      steps: VignetteStep[]
    }
)

export type Work = {
  id: string
  title: string
  client: string
  kind: "Web" | "Mobile" | "AI"
  /** Override the default preview when the gallery opens on a different screen. */
  cover?: { kind: "magazines" | "screen"; src: StaticImageData }
  year: string
  /** The picture on the home page: a screen and a phone, or three phones. */
  scene:
    | { screen: StaticImageData; phone: StaticImageData }
    | { phones: StaticImageData[] }
  role?: string
  /** One line for the list. */
  summary: string
  /** A short paragraph for the details dialog. */
  description: string
  highlights: string[]
  /** What the client brought, in a line or two: the request side. */
  brief: string
  /**
   * The step between a person and the outcome. `label` is five words or
   * fewer; `highlight` points at the sentence in `highlights` that proves it.
   */
  checkpoint: { label: string; highlight: number }
  /** The interactive devices and checkpoint demonstration on the case opener. */
  demo: WorkDemo
  vignette: CaseVignetteData
  /** Optional step-by-step lanes, for example how a RAG pipeline runs. */
  process?: {
    title: string
    lanes: { title: string; steps: WorkStep[] }[]
    /** The real screen of the checkpoint step, shown under it on phones. */
    checkpointShot?: { src: StaticImageData; alt: string }
  }
  stack: string[]
  links: WorkLink[]
  /** Every screenshot in the details dialog, in order. */
  shots: Shot[]
}

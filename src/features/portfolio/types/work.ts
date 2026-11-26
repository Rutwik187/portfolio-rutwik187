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

/** One screen on a case opener, with a phone capture to use below 768px. */
export type EvidenceShot = {
  src: StaticImageData
  alt: string
  device: Device
  /** A phone capture of the same screen, shown on phones instead. */
  phone?: StaticImageData
  /** A build-time crop of this screen, readable at phone width. */
  phoneCrop?: StaticImageData
  /** Hidden on phones, where one screen per case is enough. */
  hideOnPhone?: boolean
}

export type Work = {
  id: string
  title: string
  client: string
  /** Short product type for the list: "Web", "Mobile" or "AI". */
  kind: string
  year: string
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
  /** The screens a case opener shows, in order. */
  evidence: EvidenceShot[]
  /** One line under the evidence. */
  evidenceCaption: string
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

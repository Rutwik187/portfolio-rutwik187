/**
 * The specimen in the hero: one real passage from the Knowledge Hub review
 * screen (`knowledge-hub/anonymised.webp`), before and after a person checks
 * it. It is demo data (`quantum-demo.test`), so it is safe to show.
 */

export type ReviewToken = {
  /** What the uploaded document said. */
  raw: string
  /** What the reviewed text says, the only version that gets indexed. */
  reviewed: string
  /** What kind of detail it is, for the screen-reader list. */
  kind: string
}

export type ReviewSegment = string | ReviewToken

export const REVIEW_SPECIMEN: ReviewSegment[] = [
  "Prepared for ",
  { raw: "Veloro Motors", reviewed: "Automotive", kind: "client name" },
  ", Product Strategy team. Lead researcher: ",
  { raw: "Ananya Joshi", reviewed: "Senior Researcher A", kind: "person" },
  " (",
  {
    raw: "ananya.joshi@quantum-demo.test",
    reviewed: "email@company.com",
    kind: "email",
  },
  ", ",
  { raw: "+91 98200 11234", reviewed: "+XX XXX XXX XXXX", kind: "phone" },
  "). ",
  { raw: "Veloro Motors", reviewed: "Automotive", kind: "client name" },
  " launched the ",
  { raw: "Kestrel", reviewed: "Product A", kind: "code name" },
  " e-scooter in Pune in March 2024.",
]

export const REVIEW_TOKENS = REVIEW_SPECIMEN.filter(
  (segment): segment is ReviewToken => typeof segment !== "string"
)

/** Where the seam rests on arrival, as a share of the strip's width. */
export const SEAM_REST = 0.55

export const REVIEW_CAPTION =
  "A researcher checks anonymised text before it enters the search index."

/** The example question's title and the answer's heading, as on the screen. */
export const ANSWER_TOPIC = "Gen Z trust signals in money apps"
export const ANSWER_HEADING = "Trust is borrowed before it is earned"

export const ANSWER_CAPTION =
  "An answer about Gen Z trust signals shows four numbered sources. Demo data."

export function reviewedCountLabel(count: number) {
  return `${count} of ${REVIEW_TOKENS.length} details replaced before indexing.`
}

import type { ReviewSegment, ReviewToken } from "./review-data"

/** Punctuation that belongs with the word before it, like "Motors,". */
const TRAILING = /^[,.;:)]+/
/** Punctuation that belongs with the word after it, like "(email". */
const LEADING = /\($/

/**
 * One personal detail in the specimen. Both values sit in the same grid cell,
 * so the token always takes the width of the longer one and the line never
 * re-wraps while the seam moves. Each value carries the punctuation after it,
 * so a short reviewed word keeps its comma and the spare room falls after.
 *
 * The reviewer's marks sit on the word itself, not on the slot: the circle
 * round the raw word, the tick and the wash on the reviewed one. The
 * container's `data-review-mode` decides what shows: the seam's live state,
 * a proof with both, or one of the two.
 */
export function ReviewTokenView({
  token,
  state,
  trail = "",
  lead = "",
}: {
  token: ReviewToken
  state: "raw" | "reviewed"
  trail?: string
  lead?: string
}) {
  return (
    <span className="review-token" data-token data-state={state}>
      <span className="review-raw">
        {lead && <span className="review-trail">{lead}</span>}
        <span className="review-word">
          {token.raw}
          <svg
            className="review-circle"
            viewBox="0 0 100 40"
            preserveAspectRatio="none"
            aria-hidden
          >
            <path
              pathLength={1}
              d="M8 25 C4 10 38 2 70 4 C95 6 99 19 93 28 C86 38 32 40 11 34 C2 30 2 19 14 12"
            />
          </svg>
        </span>
        {trail && <span className="review-trail">{trail}</span>}
      </span>
      <span className="review-gap"> </span>
      <span className="review-reviewed">
        {lead}
        <span className="review-word">
          {token.reviewed}
          <svg className="review-tick" viewBox="0 0 24 24" aria-hidden>
            <path pathLength={1} d="M3 13 C6 15 8 18 9.5 21 C12 13 16 7 22 2" />
          </svg>
        </span>
        {trail && <span className="review-trail">{trail}</span>}
      </span>
    </span>
  )
}

/**
 * The passage as marked-up text. `reviewedUpTo` sets the first state of each
 * token before the browser measures where the seam really falls.
 */
export function ReviewSpecimenText({
  segments,
  reviewedUpTo = 0,
}: {
  segments: ReviewSegment[]
  reviewedUpTo?: number
}) {
  let tokenIndex = 0

  return segments.map((segment, index) => {
    if (typeof segment === "string") {
      // Punctuation touching a token is set inside the token.
      const previous = segments[index - 1]
      const next = segments[index + 1]
      let text = segment
      if (previous && typeof previous !== "string") {
        text = text.replace(TRAILING, "")
      }
      if (next && typeof next !== "string") text = text.replace(LEADING, "")
      return text
    }
    const next = segments[index + 1]
    const previous = segments[index - 1]
    const lead =
      typeof previous === "string" ? (previous.match(LEADING)?.[0] ?? "") : ""
    const trail =
      typeof next === "string" ? (next.match(TRAILING)?.[0] ?? "") : ""
    const state = tokenIndex < reviewedUpTo ? "reviewed" : "raw"
    tokenIndex++
    return (
      <ReviewTokenView
        key={index}
        token={segment}
        state={state}
        trail={trail}
        lead={lead}
      />
    )
  })
}

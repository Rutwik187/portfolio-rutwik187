import { describe, expect, it } from "vitest"

import { WORK } from "../../data/work"
import {
  REVIEW_SPECIMEN,
  REVIEW_TOKENS,
  reviewedCountLabel,
} from "./review-data"

describe("review specimen", () => {
  it("holds six personal details, each replaced by something else", () => {
    expect(REVIEW_TOKENS).toHaveLength(6)
    for (const token of REVIEW_TOKENS) {
      expect(token.reviewed).not.toBe(token.raw)
    }
  })

  it("reads as the real reviewed sentence", () => {
    const reviewed = REVIEW_SPECIMEN.map((segment) =>
      typeof segment === "string" ? segment : segment.reviewed
    ).join("")
    expect(reviewed).toContain(
      "Lead researcher: Senior Researcher A (email@company.com, +XX XXX XXX XXXX)."
    )
  })

  it("counts reviewed details in words", () => {
    expect(reviewedCountLabel(4)).toBe(
      "4 of 6 details replaced before indexing."
    )
  })
})

describe("case checkpoints", () => {
  it("point at a real highlight, in five words or fewer", () => {
    for (const work of WORK) {
      expect(work.highlights[work.checkpoint.highlight]).toBeTruthy()
      expect(work.checkpoint.label.split(" ").length).toBeLessThanOrEqual(5)
      expect(work.evidence.length).toBeGreaterThan(0)
    }
  })
})

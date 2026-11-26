import { describe, expect, it } from "vitest"

import { REVIEW_PASSAGE, reviewText, WORK } from "../../data/work"

describe("Knowledge Hub before and after", () => {
  it("replaces every marked detail with something else", () => {
    const details = REVIEW_PASSAGE.filter((part) => typeof part !== "string")
    expect(details.length).toBeGreaterThan(0)
    for (const detail of details) {
      expect(detail.after).not.toBe(detail.before)
    }
  })

  it("reads as the real passage on both sides", () => {
    expect(reviewText(REVIEW_PASSAGE, "before")).toBe(
      "Prepared for Veloro Motors. Lead researcher: Ananya Joshi, +91 98200 11234."
    )
    expect(reviewText(REVIEW_PASSAGE, "after")).toBe(
      "Prepared for Automotive. Lead researcher: Senior Researcher A, +XX XXX XXX XXXX."
    )
  })
})

describe("case checkpoints", () => {
  it("point at a real highlight, in five words or fewer", () => {
    for (const work of WORK) {
      expect(work.highlights[work.checkpoint.highlight]).toBeTruthy()
      expect(work.checkpoint.label.split(" ").length).toBeLessThanOrEqual(5)
    }
  })

  it("show a screenshot and a vignette for each case", () => {
    for (const work of WORK) {
      expect(work.cover).toBeDefined()
      expect(work.vignette).toBeDefined()
    }
  })
})

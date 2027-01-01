import { existsSync } from "node:fs"
import { resolve } from "node:path"
import { describe, expect, it } from "vitest"

import {
  REVIEW_PASSAGE,
  reviewText,
  SELECTED_WORK,
  WORK,
} from "../../data/work"
import { SCENES } from "./scenes"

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

describe("projects on the home page", () => {
  it("each have their own scene", () => {
    expect(Object.keys(SCENES).sort()).toEqual(
      SELECTED_WORK.map(({ id }) => id).sort()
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

  it("has a vignette for every case", () => {
    for (const work of WORK) {
      expect(work.vignette).toBeDefined()
    }
  })
})

describe("project device demos", () => {
  it.each(WORK)("$title has a laptop and phone flow", (work) => {
    expect(work.demo.flows.map((flow) => flow.device).sort()).toEqual([
      "desktop",
      "phone",
    ])
  })

  it.each(WORK)(
    "$title has real captures and valid hotspot targets",
    (work) => {
      for (const flow of work.demo.flows) {
        expect(flow.frames.length).toBeGreaterThanOrEqual(3)
        expect(flow.frames.length).toBeLessThanOrEqual(5)
        if (flow.device === "desktop") expect(flow.host).toBeTruthy()
        const ids = new Set(flow.frames.map((frame) => frame.id))
        expect(ids.size).toBe(flow.frames.length)

        for (const frame of flow.frames) {
          expect(frame.id).toBeTruthy()
          expect(frame.caption).toBeTruthy()
          expectCapture(frame.src)
          for (const hotspot of frame.hotspots) {
            expect(hotspot.label).toBeTruthy()
            expect(ids.has(hotspot.target), hotspot.label).toBe(true)
            expect(hotspot.target).not.toBe(frame.id)
            for (const coordinate of [hotspot.x, hotspot.y]) {
              expect(coordinate).toBeGreaterThan(0)
              expect(coordinate).toBeLessThan(100)
            }
          }
        }
      }
    }
  )

  it.each(WORK)("$title keeps its case-study captures", (work) => {
    for (const shot of work.shots) expectCapture(shot.src)
  })
})

function expectCapture(src: unknown) {
  // Vitest resolves static asset imports to URL strings.
  const path = "/" + String(src).replace(/^\/+/, "")
  expect(existsSync(resolve(process.cwd(), "." + path)), path).toBe(true)
}

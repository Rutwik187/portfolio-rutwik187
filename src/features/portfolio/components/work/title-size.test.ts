import { describe, expect, it } from "vitest"

import { SELECTED_WORK } from "../../data/work"
import { linesOf } from "./title-size"

describe("linesOf", () => {
  it("keeps one word on one line", () => {
    expect(linesOf("Camofeed")).toEqual(["Camofeed"])
  })

  it("splits a longer name as evenly as its words allow", () => {
    expect(linesOf("Quantum Knowledge Hub")).toEqual([
      "Quantum",
      "Knowledge Hub",
    ])
    expect(linesOf("The Entrepreneurial Chronicles")).toEqual([
      "The Entrepreneurial",
      "Chronicles",
    ])
  })

  it("loses no word of a project on the home page", () => {
    for (const { title } of SELECTED_WORK)
      expect(linesOf(title).join(" ")).toBe(title)
  })
})

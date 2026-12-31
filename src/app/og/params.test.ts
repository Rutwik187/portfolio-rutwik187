import { describe, expect, it } from "vitest"

import { cardField, clampParam, posterLines } from "./params"

describe("clampParam", () => {
  it("returns the default fallback for null", () => {
    expect(clampParam(null, 10)).toBe("")
  })

  it("returns a custom fallback for null", () => {
    expect(clampParam(null, 10, "fallback")).toBe("fallback")
  })

  it("passes through a short value unchanged", () => {
    expect(clampParam("hello", 10)).toBe("hello")
  })

  it("passes through a value exactly at maxLength unchanged", () => {
    expect(clampParam("0123456789", 10)).toBe("0123456789")
  })

  it("truncates a value over maxLength, ending in an ellipsis", () => {
    expect(clampParam("01234567890", 10)).toBe("012345678…")
  })

  it("trims whitespace-padded values", () => {
    expect(clampParam("  hello  ", 10)).toBe("hello")
  })
})

describe("cardField", () => {
  it("accepts the colour of a project", () => {
    expect(cardField("marigold")).toBe("marigold")
  })

  it("falls back to the poster for anything else", () => {
    expect(cardField(null)).toBe("poster")
    expect(cardField("constructor")).toBe("poster")
  })
})

describe("posterLines", () => {
  it("keeps a short title on one line", () => {
    expect(posterLines("Disha")).toEqual(["Disha"])
  })

  it("breaks a long title into even lines, in order", () => {
    expect(posterLines("Prathamesh Resorts")).toEqual(["Prathamesh", "Resorts"])
    expect(posterLines("Freelance full-stack developer in Pune")).toEqual([
      "Freelance",
      "full-stack",
      "developer",
      "in Pune",
    ])
  })

  it("never breaks inside a word", () => {
    expect(posterLines("Entrepreneurialism")).toEqual(["Entrepreneurialism"])
  })
})

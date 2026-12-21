import { describe, expect, it } from "vitest"

import { getHighlights } from "./highlights"

function days(counts: number[]) {
  return counts.map((count, index) => ({
    date: new Date(Date.UTC(2026, 0, 29 + index)).toISOString().slice(0, 10),
    count,
    level: 0,
  }))
}

describe("contribution highlights", () => {
  it("keeps streaks across months and separates peak days from monthly totals", () => {
    const result = getHighlights(days([8, 0, 1, 4, 4, 4]))
    expect(result).toMatchObject({
      activeDays: 5,
      longest: 4,
      streakEnd: 5,
      peak: 0,
      bestMonth: { start: 3, end: 5, total: 12, peak: 3 },
    })
  })
  it("handles an inactive year without inventing a streak", () => {
    expect(getHighlights(days([0, 0, 0]))).toMatchObject({
      activeDays: 0,
      longest: 0,
    })
  })
})

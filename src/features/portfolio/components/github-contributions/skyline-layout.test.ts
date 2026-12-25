import { describe, expect, it } from "vitest"

import { layoutSkyline, skylineBounds } from "./skyline-layout"

describe("GitHub skyline", () => {
  it("keeps leading and trailing days in their calendar columns", () => {
    const quiet = { date: "2026-12-19", count: 0, level: 0 }
    const busy = { date: "2026-12-20", count: 8, level: 4 }
    const days = layoutSkyline([
      [...Array(6).fill(undefined), quiet],
      [busy, { date: "2026-12-21", count: 2, level: 1 }],
    ])

    expect(
      days.map(({ weekIndex, dayIndex }) => [weekIndex, dayIndex])
    ).toEqual([
      [0, 6],
      [1, 0],
      [1, 1],
    ])
    expect(days[1].height).toBeGreaterThan(days[2].height)
    expect(days[2].height).toBeGreaterThan(days[0].height)
  })

  it("keeps the ground visible for a short, inactive history", () => {
    const [day] = layoutSkyline([[{ date: "2026-12-20", count: 0, level: 0 }]])
    const bounds = skylineBounds(1, 4.4)
    expect(day.height).toBeGreaterThan(0)
    expect(bounds.bottom).toBeLessThan(0)
    expect(day.height).toBeLessThan(bounds.bottom + bounds.height)
    expect(bounds.width / bounds.height).toBeCloseTo(4.4)
  })
})

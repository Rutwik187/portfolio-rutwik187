import { afterEach, describe, expect, it, vi } from "vitest"

import { getCachedContributions } from "./get-cached-contributions"

vi.mock("next/cache", () => ({ unstable_cache: (fetcher: unknown) => fetcher }))

const first = { date: "2024-02-28", count: 1, level: 1 }
const leapDay = { date: "2024-02-29", count: 0, level: 0 }
const last = { date: "2024-03-01", count: 5, level: 4 }

function request(contributions: unknown, status = 200) {
  vi.stubEnv("NEXT_PUBLIC_GITHUB_CONTRIBUTIONS_API_URL", "https://example.com")
  vi.stubGlobal("fetch", async () =>
    Response.json({ contributions }, { status })
  )
  return getCachedContributions("test")
}

afterEach(() => {
  vi.unstubAllGlobals()
  vi.unstubAllEnvs()
})

describe("GitHub activity feed", () => {
  it("orders the days consistently across a leap year boundary", async () => {
    await expect(request([last, first, leapDay])).resolves.toEqual([
      first,
      leapDay,
      last,
    ])
  })

  it.each([
    [first, first],
    [first, last],
    [{ ...first, date: "2024-02-30" }],
    [{ ...first, level: 5 }],
    [{ ...first, count: -1 }],
    [],
  ])("falls back instead of showing incorrect days for %j", async (...days) => {
    await expect(request(days)).rejects.toThrow()
  })

  it("does not cache a service outage as a year of no activity", async () => {
    await expect(request([], 503)).rejects.toThrow("503")
  })
})

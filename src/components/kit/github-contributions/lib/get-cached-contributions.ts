import { unstable_cache } from "next/cache"
import { z } from "zod"

const feed = z.object({
  contributions: z
    .array(
      z.object({
        date: z.string().date(),
        count: z.number().int().nonnegative(),
        level: z.number().int().min(0).max(4),
      })
    )
    .min(1),
})

export const getCachedContributions = unstable_cache(
  async (username: string) => {
    const apiUrl = process.env.NEXT_PUBLIC_GITHUB_CONTRIBUTIONS_API_URL
    if (!apiUrl) {
      throw new Error("NEXT_PUBLIC_GITHUB_CONTRIBUTIONS_API_URL is not set")
    }

    // A failed request should use the profile fallback, without caching a
    // temporary outage as a successful empty year.
    const res = await fetch(`${apiUrl}/${username}?y=last`, {
      signal: AbortSignal.timeout(6000),
    })
    if (!res.ok) throw new Error(`Contribution feed returned ${res.status}`)
    const { contributions } = feed.parse(await res.json())
    contributions.sort((a, b) => a.date.localeCompare(b.date))

    // Orbit, calendar and skyline must agree on every day index. A gap
    // would also make unrelated days count towards the same streak.
    for (let i = 1; i < contributions.length; i++) {
      const day = Date.parse(contributions[i].date)
      const previous = Date.parse(contributions[i - 1].date)
      if (day - previous !== 86_400_000) {
        throw new Error("Expected one contribution record per day")
      }
    }
    return contributions
  },
  ["github-contributions"],
  { revalidate: 86400 }
)

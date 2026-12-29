import { describe, expect, it } from "vitest"

import { SITE_INFO } from "@/config/site"
import { WORK } from "@/features/portfolio/data/work"

import sitemap from "./sitemap"

describe("Portfolio sitemap", () => {
  it("includes each public page once, with a stable URL", () => {
    const urls = sitemap().map(({ url }) => url)
    expect(new Set(urls).size).toBe(WORK.length + 3)
    expect(urls).toContain(`${SITE_INFO.url}/`)
    expect(urls).toContain(`${SITE_INFO.url}/hire`)
    expect(urls).toContain(`${SITE_INFO.url}/play`)
    for (const { id } of WORK) {
      expect(id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/)
      expect(urls).toContain(`${SITE_INFO.url}/work/${id}`)
    }
  })
})

import { describe, expect, it } from "vitest"

import { SITE_ORIGIN } from "@/config/origin"
import { SERVICES } from "@/features/portfolio/data/hiring"
import { USER } from "@/features/portfolio/data/user"
import { WORK } from "@/features/portfolio/data/work"

import { GET as fullProfile } from "./llms-full.txt/route"
import { GET as index } from "./llms.txt/route"

describe("Portfolio discovery", () => {
  it("links each service to a published case study", () => {
    for (const { projectId } of SERVICES) {
      expect(WORK.some(({ id }) => id === projectId)).toBe(true)
    }
  })

  it("provides a complete profile with absolute links and an index", async () => {
    const summary = await (await index()).text()
    const response = fullProfile()
    expect(response.headers.get("content-type")).toContain("text/markdown")
    const profile = await response.text()
    expect(summary).toContain(`${SITE_ORIGIN}/llms-full.txt`)
    expect(profile).toContain(USER.displayName)
    expect(profile).toContain(USER.address)
    expect(profile).toContain(`${SITE_ORIGIN}/#contact`)
    expect(profile).not.toMatch(/\]\(\/|\bundefined\b/)
    for (const { id } of WORK) {
      const url = `${SITE_ORIGIN}/work/${id}`
      expect(summary).toContain(url)
      expect(profile).toContain(url)
    }
  })
})

import { describe, expect, it } from "vitest"

import { getAgentCatalog } from "./agent-catalog"
import { planFor } from "./agent-plan"
import { ASK_PLACEHOLDERS, ASK_SUGGESTIONS } from "./agent-questions"

describe("questions about the portfolio", () => {
  const catalog = getAgentCatalog()

  it("uses the earliest employment year across month-year dates", () => {
    const { answer } = planFor("Show me his experience", catalog)
    expect(answer).toContain("since 2021")
    expect(answer).toContain("Senior Software Engineer at GlobalBees")
  })

  it.each([
    "The Entrepreneurial Chronicles",
    "Entrepreneurial Chronicle",
    "Chronicles",
  ])(
    "opens the magazine for %s and reports its approximate traffic",
    (name) => {
      const plan = planFor(`Open ${name}`, catalog)
      expect(plan.intent).toBe('open_project("chronicles")')
      expect(plan.answer).toContain("around 10k daily visits")
    }
  )
})

describe("the ask bar's example questions", () => {
  const catalog = getAgentCatalog()

  it("all have a real answer on the page", () => {
    const questions = [
      ...ASK_SUGGESTIONS.map((suggestion) => suggestion.question),
      // The first placeholder is an invitation, not a question.
      ...ASK_PLACEHOLDERS.slice(1),
    ]
    for (const question of questions) {
      expect(planFor(question, catalog).intent, question).not.toBe("unknown()")
    }
  })

  it("stay short enough to fit a phone", () => {
    for (const suggestion of ASK_SUGGESTIONS) {
      expect(suggestion.label.length).toBeLessThanOrEqual(12)
    }
    for (const placeholder of ASK_PLACEHOLDERS) {
      expect(placeholder.length).toBeLessThanOrEqual(24)
    }
  })
})

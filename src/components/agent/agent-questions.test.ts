import { describe, expect, it } from "vitest"

import { getAgentCatalog } from "./agent-catalog"
import { planFor } from "./agent-plan"
import { ASK_PLACEHOLDERS, ASK_SUGGESTIONS } from "./agent-questions"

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

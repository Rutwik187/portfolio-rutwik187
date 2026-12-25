import { describe, expect, it } from "vitest"

import { getAgentCatalog } from "./agent-catalog"
import { planFor } from "./agent-plan"
import { ASK_PLACEHOLDERS, STARTER_QUESTIONS } from "./agent-questions"

describe("questions about the portfolio", () => {
  const catalog = getAgentCatalog()

  it("shows the activity graph when asked about GitHub", () => {
    const plan = planFor("Show me his GitHub activity", catalog)
    expect(plan.steps).toMatchObject([{ kind: "scroll", target: "#github" }])
  })

  it("shows the site source when asked how this site is built", () => {
    expect(planFor("How is this site built?", catalog).steps).toMatchObject([
      { kind: "xray" },
    ])
  })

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
      ...Object.values(STARTER_QUESTIONS),
      "Has he used Razorpay?",
      "Show me the Quantum hub",
      "How is this site built?",
      "What’s his experience?",
    ]
    for (const question of questions) {
      expect(planFor(question, catalog).intent, question).not.toBe("unknown()")
    }
  })

  it("stay short enough to fit a phone", () => {
    for (const question of Object.values(STARTER_QUESTIONS)) {
      expect(question.length).toBeLessThanOrEqual(40)
    }
    for (const placeholder of Object.values(ASK_PLACEHOLDERS)) {
      expect(placeholder.length).toBeLessThanOrEqual(24)
    }
  })
})

import { describe, expect, it } from "vitest"

import { AGENT_TARGET, planFor, type AgentCatalog } from "./agent-plan"

const CATALOG: AgentCatalog = {
  work: [
    {
      id: "knowledge-hub",
      title: "Quantum Knowledge Hub",
      client: "Quantum CS",
      kind: "AI",
      year: "2025–26",
      summary: "Document ingestion and RAG search",
      stack: ["Next.js 15", "Python", "Gemini"],
      isOnPage: true,
    },
    {
      id: "govats",
      title: "Govats devotee app",
      client: "Govats seva organisation",
      kind: "Mobile",
      year: "2026",
      summary: "QR meal passes",
      stack: ["Expo SDK 54", "React Native"],
      isOnPage: true,
    },
    {
      id: "disha",
      title: "Disha",
      client: "NISAU, UK",
      kind: "AI",
      year: "2026",
      summary: "An AI assistant for students",
      stack: ["Next.js 16", "Claude"],
      isOnPage: false,
    },
    {
      id: "high-octane",
      title: "High Octane",
      client: "High Octane, Pune",
      kind: "Web",
      year: "2026",
      summary: "Online booking",
      stack: ["Next.js 16"],
      isOnPage: false,
    },
    {
      id: "camofeed",
      title: "Camofeed",
      kind: "Extension",
      year: "2027",
      summary: "X that looks like a work app",
      stack: ["JavaScript"],
      isOnPage: true,
    },
  ],
  tech: [
    { key: "python", title: "Python" },
    { key: "nextjs", title: "Next.js" },
    { key: "docker", title: "Docker" },
    { key: "claude", title: "Claude" },
  ],
  currentRole: { title: "Full Stack AI Developer", company: "AIEdX" },
  roleCount: 3,
  firstYear: "2022",
}

const plan = (question: string) => planFor(question, CATALOG)

describe("planFor", () => {
  it("opens a project named by title or by client", () => {
    expect(plan("Tell me about Disha").intent).toBe('open_project("disha")')
    expect(plan("what did you build for NISAU?").intent).toBe(
      'open_project("disha")'
    )
    expect(plan("govats").steps.at(-1)).toMatchObject({
      kind: "click",
      target: AGENT_TARGET.work("govats"),
    })
  })

  it("opens a project that is not on the page without pointing at it", () => {
    expect(plan("Tell me about Disha").steps).toEqual([
      { kind: "open", id: "disha", label: "Open Disha" },
    ])
  })

  it("does not name a client for his own product", () => {
    const result = plan("what is Camofeed?")
    expect(result.intent).toBe('open_project("camofeed")')
    expect(result.answer).toContain("Camofeed, his own product (2027).")
    expect(plan("any Chrome extension?").intent).toBe(
      'filter_work(kind: "Extension")'
    )
  })

  it("needs a distinctive word to match a project", () => {
    expect(plan("high quality work").intent).toBe("list_work()")
  })

  it("checks a skill and points at where it shipped", () => {
    const result = plan("Does he know Python?")
    expect(result.intent).toBe('check_skill("python")')
    expect(result.answer).toContain("Quantum Knowledge Hub")
    expect(result.steps.map((step) => step.kind)).toEqual([
      "scroll",
      "point",
      "scroll",
      "point",
    ])
  })

  it("names a project for a skill, and points only if it is on the page", () => {
    const result = plan("has he used Claude?")
    expect(result.answer).toBe("Yes. He used Claude in Disha.")
    expect(result.steps.map((step) => step.kind)).toEqual(["scroll", "point"])
  })

  it("opens Skills for general questions and keeps specific tools searchable", () => {
    for (const question of [
      "What are his skills?",
      "Show me the tech stack",
      "Which tools does he use?",
    ]) {
      expect(plan(question).steps).toEqual([
        {
          kind: "scroll",
          target: "#stack",
          label: "Scroll to Skills and tools",
        },
      ])
    }
    expect(plan("Is Python one of his skills?").intent).toBe(
      'check_skill("python")'
    )
  })

  it("reads punctuated tech names", () => {
    expect(plan("any next.js work?").intent).toBe('check_skill("nextjs")')
  })

  it("does not claim a skill was shipped when it was not", () => {
    expect(plan("docker?").answer).toBe("Yes. He uses Docker.")
  })

  it("filters work by kind, matching whole words only", () => {
    const result = plan("show me his AI work")
    expect(result.answer).toContain("2 AI projects")
    expect(result.answer).toContain("Quantum Knowledge Hub and Disha")
    expect(result.steps.slice(1)).toEqual([
      {
        kind: "point",
        target: AGENT_TARGET.work("knowledge-hub"),
        label: "Find Quantum Knowledge Hub",
      },
      {
        kind: "click",
        target: AGENT_TARGET.work("knowledge-hub"),
        label: "Open Quantum Knowledge Hub",
      },
    ])
    // "available" contains "ai" but is a hiring question.
    expect(plan("is he available?").intent).toBe("start_brief()")
  })

  it("routes hiring, code and fallback questions", () => {
    expect(plan("How much does he cost").steps.at(-1)).toMatchObject({
      target: AGENT_TARGET.hire,
    })
    expect(plan("show me the code").steps).toEqual([
      { kind: "xray", label: "Turn on X-ray" },
    ])
    const unknown = plan("what is the weather")
    expect(unknown.intent).toBe("unknown()")
    expect(unknown.steps).toEqual([])
  })

  it("answers experience questions from the catalog", () => {
    expect(plan("how many years of experience?").answer).toBe(
      "3 roles since 2022. Today he is a Full Stack AI Developer at AIEdX."
    )
  })
})

/** These questions double as on-device commands when the AI is offline. */
export const STARTER_QUESTIONS = {
  ai: "Show me his AI work",
  mobile: "Can he build a mobile app?",
  availability: "Is he available for a project?",
  github: "Show me his GitHub activity",
} as const

export const ASK_PLACEHOLDERS = {
  desk: "Ask AI about my work…",
  dock: "Ask my AI…",
} as const

/**
 * The example questions the hero's ask bar offers. Each one has a real answer
 * on this page, even from the on-device planner, so a click never ends in
 * "I don't know".
 */

/** Short chips under the ask bar: the label, and the question it asks. */
export const ASK_SUGGESTIONS = [
  { label: "His AI work", question: "Show me his AI work" },
  { label: "Mobile apps", question: "Can he build a mobile app?" },
  { label: "Is he free?", question: "Is he available for a project?" },
] as const

/**
 * The ask bar's placeholder cycles through these while it is empty. Each
 * fits the field on a 360px phone without being cut off.
 */
export const ASK_PLACEHOLDERS = [
  "Ask my agent anything…",
  "Has he used Razorpay?",
  "Show me the Quantum hub",
  "How is this site built?",
  "What’s his experience?",
] as const

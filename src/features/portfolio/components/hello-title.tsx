"use client"

import { useSyncExternalStore } from "react"

import { InlineScript } from "@/components/inline-script"

const ID = "about"
const SSR_TEXT = "Hello there"

/**
 * नमस्कार in reviewer's ink, then the visitor's local greeting in the
 * display face. The section's real heading is the h2 beside it.
 */
export function HelloTitle() {
  // Server renders a neutral greeting; the client snapshot resolves the viewer's local
  // greeting, which also covers client-side navigation (no inline script).
  const greeting = useSyncExternalStore(
    () => () => {},
    getGreeting,
    () => SSR_TEXT
  )

  return (
    <>
      <div aria-hidden>
        <p
          lang="mr"
          className="-ml-1 -rotate-2 ink text-[clamp(2.25rem,1.8rem+1.6vw,3.25rem)] leading-[1.35]"
        >
          नमस्कार
        </p>
        <p className="mt-1 type-display text-display">
          <span id={`${ID}-greeting`} suppressHydrationWarning>
            {greeting}
          </span>
          .
        </p>
      </div>

      <InlineScript html={getInlineScript(`${ID}-greeting`)} />
    </>
  )
}

// Self-contained (globals only) so it can be serialized via `.toString()` into
// the pre-hydration script as well as used as the client snapshot.
function getGreeting() {
  const hour = new Date().getHours()
  if (hour >= 0 && hour < 12) return "Good morning"
  if (hour >= 12 && hour < 17) return "Good afternoon"
  return "Good evening"
}

function runGreetingScript(elementId: string, compute: typeof getGreeting) {
  try {
    const el = document.getElementById(elementId)
    if (el) el.textContent = compute()
  } catch {}
}

// Blocking inline script that paints the greeting before hydration on the
// initial document load (Next.js "prevent flash before hydration").
function getInlineScript(elementId: string) {
  return `(${runGreetingScript.toString()})(${JSON.stringify(elementId)},${getGreeting.toString()})`
}

"use client"

import { useEffect, useRef } from "react"
import { ChevronDownIcon } from "lucide-react"

const ID = "knowledge-hub-process"

/**
 * A native disclosure for the pipeline. Open from 1024px, where there is room
 * beside the case; closed on smaller screens. A link to its anchor, like the
 * hero's "How the search works", opens it.
 */
export function CaseProcessDisclosure({
  summary,
  children,
}: {
  summary: string
  children: React.ReactNode
}) {
  const ref = useRef<HTMLDetailsElement>(null)

  useEffect(() => {
    const details = ref.current
    if (!details) return
    if (!window.matchMedia("(min-width: 64rem)").matches) details.open = false

    const openFromHash = () => {
      if (window.location.hash === `#${ID}`) details.open = true
    }
    openFromHash()
    window.addEventListener("hashchange", openFromHash)
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.(
        `a[href="#${ID}"]`
      )
      if (link) details.open = true
    }
    document.addEventListener("click", onClick, true)
    return () => {
      window.removeEventListener("hashchange", openFromHash)
      document.removeEventListener("click", onClick, true)
    }
  }, [])

  return (
    <details ref={ref} id={ID} open className="group/process">
      <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 text-[0.9375rem] font-medium [&::-webkit-details-marker]:hidden">
        <ChevronDownIcon
          className="size-4 text-brand-strong transition-transform duration-150 group-open/process:rotate-180"
          aria-hidden
        />
        {summary}
      </summary>
      <div className="pt-4">{children}</div>
    </details>
  )
}

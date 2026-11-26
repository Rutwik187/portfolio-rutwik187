"use client"

import dynamic from "next/dynamic"
import { useAtomValue } from "jotai"

import type { XRaySectionId } from "@/config/x-ray"
import { cn } from "@/lib/utils"

import { xRayDataAtom, xRayPhaseAtom } from "./x-ray-state"

// The code renderer and the reader only load once X-ray mode is on.
const XRayLensCode = dynamic(() =>
  import("./x-ray-code-view").then((mod) => mod.XRayLensCode)
)
const XRaySourceDialog = dynamic(() =>
  import("./x-ray-source-dialog").then((mod) => mod.XRaySourceDialog)
)

/**
 * Wraps a home page section. In X-ray mode it lays the section's own source
 * code over it, masked to the lens at the cursor (see `XRayController`).
 */
export function XRaySection({
  id,
  className,
  children,
}: {
  id: XRaySectionId
  className?: string
  children: React.ReactNode
}) {
  const phase = useAtomValue(xRayPhaseAtom)
  const data = useAtomValue(xRayDataAtom)
  const source = phase === "off" ? undefined : data?.sections[id]

  return (
    <div
      data-x-ray-section={id}
      data-x-ray-component={source?.component}
      className={cn(
        "relative rounded-2xl outline-offset-4 transition-[outline-color] duration-500",
        source
          ? "outline-1 outline-brand/25 outline-dashed"
          : "outline-transparent",
        className
      )}
    >
      {children}

      {source && (
        <>
          <div
            data-x-ray-overlay
            className="pointer-events-none absolute inset-0 z-30 overflow-hidden rounded-2xl bg-background bg-[repeating-linear-gradient(to_bottom,transparent_0_3px,color-mix(in_oklab,var(--brand)_5%,transparent)_3px_4px)] x-ray-mask"
            aria-hidden
          >
            <XRayLensCode source={source} />
          </div>

          <span
            className="pointer-events-none absolute -top-2.5 right-4 z-31 rounded-md bg-brand px-1.5 py-0.5 font-mono text-[0.6875rem]/none font-medium text-brand-foreground shadow-sm"
            aria-hidden
          >
            {`<${source.component} />`}
          </span>
          <XRaySourceDialog source={source} />
        </>
      )}
    </div>
  )
}

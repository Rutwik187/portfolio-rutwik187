"use client"

import dynamic from "next/dynamic"
import { useAtomValue } from "jotai"

import type { XRaySectionId } from "@/config/x-ray"
import { cn } from "@/lib/utils"

import { xRayDataAtom, xRayPhaseAtom } from "./x-ray-state"

// The code renderer and the reader only load once X-ray mode is on. Without
// `loading` React would hide the sections for that moment.
const XRayLensCode = dynamic(
  () => import("./x-ray-code-view").then((mod) => mod.XRayLensCode),
  { loading: () => null }
)
const XRaySourceDialog = dynamic(
  () => import("./x-ray-source-dialog").then((mod) => mod.XRaySourceDialog),
  { loading: () => null }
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
        "relative -outline-offset-4 transition-[outline-color] duration-500",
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
            className="pointer-events-none absolute inset-0 z-30 overflow-clip bg-background x-ray-mask [[data-x-ray-section]_[data-x-ray-section]>&]:z-31"
            aria-hidden
          >
            <XRayLensCode source={source} />
          </div>

          <span
            className="pointer-events-none absolute top-[calc(var(--x-ray-top,0px)+1.125rem)] right-(--gutter) z-32 bg-ink px-2 py-1.5 font-mono text-sm/none text-paper max-sm:hidden"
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

"use client"

import { useAtomValue } from "jotai"

import { xRayPhaseAtom } from "./x-ray-state"

/**
 * In X-ray mode, a seam tab also names the component file that draws it, so
 * the label points at the source.
 */
export function XRayFileLabel({ file }: { file: string }) {
  const phase = useAtomValue(xRayPhaseAtom)
  if (phase !== "on") return null
  return <span className="font-normal opacity-80"> · {file}</span>
}

"use client"

import { usePathname } from "next/navigation"
import { useAtomValue } from "jotai"
import { ScanEyeIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

import { useXRayToggle } from "./x-ray-controller"
import { xRayPhaseAtom } from "./x-ray-state"

export function XRayToggle({ onToggle }: { onToggle: () => void }) {
  const pathname = usePathname()
  const isOn = useAtomValue(xRayPhaseAtom) === "on"
  const toggle = useXRayToggle()

  if (pathname !== "/") return null

  return (
    <Button
      variant="ghost"
      size="lg"
      className="px-3"
      aria-pressed={isOn}
      onClick={() => {
        onToggle()
        toggle("header")
      }}
    >
      <ScanEyeIcon aria-hidden />
      X-ray mode
    </Button>
  )
}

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
      className="h-11 gap-2 px-3 font-normal aria-pressed:text-brand-strong"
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

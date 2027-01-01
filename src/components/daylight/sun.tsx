import Image from "next/image"
import moon from "@/assets/night/moon.webp"

import { cn } from "@/lib/utils"

/** Every moon asks for the same file, so the page loads it once. */
export const MOON_SIZES = "(width < 48rem) 80vw, 60vh"

/** One place where the sun rests. At night a large one shows its craters. */
export function Sun({
  isMoon = false,
  className,
}: {
  isMoon?: boolean
  className?: string
}) {
  return (
    <span
      data-sun={isMoon ? "moon" : "sun"}
      className={className}
      aria-hidden
      // The engine can mark it before React reaches this part of the page.
      suppressHydrationWarning
    >
      {isMoon && <Image src={moon} alt="" sizes={MOON_SIZES} />}
    </span>
  )
}

/** The sun in the light theme and the moon in the dark one. */
export function SunOrMoon({ className }: { className?: string }) {
  return (
    <>
      <Sun className={cn(className, "dark:hidden")} />
      <Sun isMoon className={cn(className, "hidden dark:block")} />
    </>
  )
}

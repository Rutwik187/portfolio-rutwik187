import Image from "next/image"

import { cn } from "@/lib/utils"

import type { EvidenceShot, Work } from "../../types/work"

const DESKTOP_SIZES =
  "(min-width: 120rem) 1100px, (min-width: 64rem) 62vw, (min-width: 48rem) 60vw, 92vw"

/**
 * The shipped side of a case: the real screens, held still. A screen with a
 * phone capture shows that capture on phones, so a phone never downloads a
 * desktop frame it would shrink to nothing. Screens marked `hideOnPhone`
 * wait for the gallery.
 */
export function CaseEvidence({ work }: { work: Work }) {
  const shots = work.evidence
  const devices = shots.map((shot) => shot.device)
  const isDesktopPair =
    shots.length === 2 && devices.every((d) => d === "desktop")
  const isPhoneRow = devices.every((d) => d === "phone")
  const isMixed = !isDesktopPair && !isPhoneRow && shots.length > 1

  return (
    <div
      className={cn(
        "flex gap-2 sm:gap-4",
        isDesktopPair && "md:grid md:grid-cols-2",
        isPhoneRow && "items-start",
        isMixed && "items-start md:grid md:grid-cols-[0.462fr_1.6fr]"
      )}
    >
      {shots.map((shot, index) => (
        <Shot
          key={index}
          shot={shot}
          sizes={
            shot.device === "phone"
              ? "(min-width: 64rem) 300px, 160px"
              : isDesktopPair || isMixed
                ? "(min-width: 120rem) 640px, (min-width: 48rem) 34vw, 92vw"
                : DESKTOP_SIZES
          }
          className={cn(
            shot.hideOnPhone && "max-md:hidden",
            shot.device === "phone" &&
              !isMixed &&
              "h-80 w-auto md:h-96 lg:h-120 3xl:h-144",
            shot.device === "phone" && isMixed && "max-md:h-80 max-md:w-auto"
          )}
        />
      ))}
    </div>
  )
}

function Shot({
  shot,
  sizes,
  className,
}: {
  shot: EvidenceShot
  sizes: string
  className?: string
}) {
  const frame =
    "h-auto w-full outline-1 -outline-offset-1 outline-rule-2 bg-paper-2"

  if (shot.phoneCrop) {
    return (
      <>
        <Image
          src={shot.phoneCrop}
          alt={shot.alt}
          sizes="92vw"
          className={cn(frame, "rounded-[4px] md:hidden", className)}
        />
        <Image
          src={shot.src}
          alt={shot.alt}
          sizes={sizes}
          className={cn(frame, "rounded-[4px] max-md:hidden", className)}
        />
      </>
    )
  }

  if (shot.phone) {
    return (
      <>
        <Image
          src={shot.phone}
          alt={shot.alt}
          sizes="200px"
          className={cn(
            frame,
            "h-96 w-auto rounded-[12px] md:hidden",
            className
          )}
        />
        <Image
          src={shot.src}
          alt={shot.alt}
          sizes={sizes}
          className={cn(frame, "rounded-[4px] max-md:hidden", className)}
        />
      </>
    )
  }

  return (
    <Image
      src={shot.src}
      alt={shot.alt}
      sizes={sizes}
      className={cn(
        frame,
        shot.device === "phone" ? "rounded-[12px]" : "rounded-[4px]",
        "min-w-0",
        className
      )}
    />
  )
}

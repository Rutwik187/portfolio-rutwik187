import Image from "next/image"

import { cn } from "@/lib/utils"

import type { CoverShot } from "../../types/work"

const DESKTOP_SIZES =
  "(min-width: 160rem) 1131px, (min-width: 120rem) 928px, (min-width: 90rem) 752px, (min-width: 64rem) 56vw, (min-width: 48rem) 56vw, 92vw"

/**
 * A case's one screen, on a paper mat of the same shape for every case, so
 * the six cases keep one rhythm. A desktop capture fills the mat from the
 * top. A phone capture stands in the middle, cut off by the bottom edge. On phones, a desktop screen with a
 * phone capture shows that capture, so a phone never downloads a desktop
 * frame it would shrink to nothing.
 */
export function CaseCover({
  shot,
  className,
}: {
  shot: CoverShot
  className?: string
}) {
  const mat =
    "relative overflow-hidden rounded-[10px] bg-paper-2 outline-1 -outline-offset-1 outline-rule"

  if (shot.device === "phone") {
    return (
      <div className={cn(mat, "aspect-4/3 md:aspect-video", className)}>
        <PhoneShot src={shot.src} alt={shot.alt} />
      </div>
    )
  }

  return (
    <div className={className}>
      {shot.phone && (
        <div className={cn(mat, "aspect-4/3 md:hidden")}>
          <PhoneShot src={shot.phone} alt={shot.alt} />
        </div>
      )}
      <div
        className={cn(
          mat,
          "aspect-16/10 md:aspect-video",
          shot.phone && "max-md:hidden"
        )}
      >
        <Image
          src={shot.src}
          alt={shot.alt}
          sizes={DESKTOP_SIZES}
          className="absolute inset-0 size-full object-cover object-top"
        />
      </div>
    </div>
  )
}

/** A phone screen, upright in the mat, cut off by the mat's bottom edge. */
function PhoneShot({ src, alt }: { src: CoverShot["src"]; alt: string }) {
  return (
    <Image
      src={src}
      alt={alt}
      sizes="(min-width: 160rem) 385px, (min-width: 120rem) 320px, (min-width: 90rem) 256px, (min-width: 48rem) 22vw, 46vw"
      className="absolute top-[8%] left-1/2 h-auto w-[46%] -translate-x-1/2 rounded-[14px] shadow-[0_1px_2px_oklch(0_0_0/0.06),0_12px_32px_-12px_oklch(0_0_0/0.25)] outline-1 -outline-offset-1 outline-rule md:w-[38%] lg:w-[34%]"
    />
  )
}

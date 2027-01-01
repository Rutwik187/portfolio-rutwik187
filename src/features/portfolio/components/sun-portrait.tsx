import Image from "next/image"
import portrait from "@/assets/portrait/sun.webp"

import { cn } from "@/lib/utils"
import { Sun } from "@/components/daylight/sun"
import { USER } from "@/features/portfolio/data/user"

import styles from "./sun-portrait.module.css"

/** My photo in the sun. `className` has to give it a position. */
export function SunPortrait({
  className,
  sizes,
  isFirst = false,
}: {
  className: string
  sizes: string
  /** Set where this is the largest picture of the first screen. */
  isFirst?: boolean
}) {
  return (
    <div className={cn(styles.portrait, className)}>
      <Sun className={styles.sun} />
      <div className={styles.frame}>
        <Image
          src={portrait}
          alt={`Portrait of ${USER.displayName}, smiling, in a dark jacket`}
          sizes={sizes}
          {...(isFirst && { loading: "eager", fetchPriority: "high" })}
        />
      </div>
    </div>
  )
}

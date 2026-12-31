import { cn } from "@/lib/utils"

import styles from "./section-head.module.css"

/** The headline of a section, set as large as a poster title. */
export function SectionHead({
  id,
  href,
  title,
  className,
}: {
  id: string
  href: `#${string}`
  title: string
  className?: string
}) {
  return (
    <h2 id={id} className={cn("type-poster", styles.head, className)}>
      <a href={href}>{title}</a>
    </h2>
  )
}

import { cn } from "@/lib/utils"

/** The name of a section. Every section opens with this same line. */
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
    <h2 id={id} className={cn("type-display text-display", className)}>
      <a href={href}>{title}</a>
    </h2>
  )
}

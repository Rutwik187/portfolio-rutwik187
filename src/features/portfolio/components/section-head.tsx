import { cn } from "@/lib/utils"

/**
 * A section's head block: the head in the display face on the left, its one
 * line on the right, baselines aligned. Sentence case throughout.
 */
export function SectionHead({
  id,
  href,
  title,
  line,
  className,
}: {
  id: string
  /** The section's own anchor, so the head links to itself. */
  href: `#${string}`
  title: React.ReactNode
  line?: React.ReactNode
  className?: string
}) {
  return (
    <header
      className={cn(
        "mb-10 grid gap-y-4 md:grid-cols-8 md:gap-x-(--gap-columns) lg:mb-14 lg:grid-cols-12 lg:items-end",
        className
      )}
    >
      <h2
        id={id}
        className="type-display text-display text-balance md:col-span-8 lg:col-span-7"
      >
        <a href={href} className="underline-offset-[0.12em] hover:underline">
          {title}
        </a>
      </h2>
      {line && (
        <p className="max-w-[44ch] text-lead text-pretty text-muted-foreground md:col-span-6 lg:col-span-4 lg:col-start-9">
          {line}
        </p>
      )}
    </header>
  )
}

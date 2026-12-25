import { cn } from "@/lib/utils"

export function SectionHead({
  id,
  href,
  title,
  line,
  className,
}: {
  id: string
  href: `#${string}`
  title: React.ReactNode
  line?: React.ReactNode
  className?: string
}) {
  return (
    <header
      className={cn(
        "flex flex-wrap items-baseline justify-between gap-3",
        className
      )}
    >
      <h2
        id={id}
        className="text-[clamp(2.25rem,3.45vw,3.5rem)] leading-[1.09] font-[650] tracking-[-0.06em] max-md:text-[1.95rem]"
      >
        <a href={href} className="flex items-center gap-3.5">
          <svg
            viewBox="0 0 40 40"
            fill="none"
            stroke="currentColor"
            strokeWidth="4.75"
            className="size-[0.77em] section-spark text-brand"
            aria-hidden
          >
            <path d="M20 0v40M0 20h40M10 2.68l20 34.64M2.68 10l34.64 20M30 2.68L10 37.32M2.68 30l34.64-20" />
          </svg>
          {title}
        </a>
      </h2>
      {line && <p className="max-w-[46ch] text-muted-foreground">{line}</p>}
    </header>
  )
}

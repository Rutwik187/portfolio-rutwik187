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
        className="font-display text-[clamp(1.875rem,2.5vw,2.375rem)] leading-[1.1] font-[720] tracking-[-0.052em] max-md:text-[1.625rem]"
      >
        <a href={href} className="flex items-center gap-3">
          <svg
            viewBox="0 0 18 18"
            fill="currentColor"
            className="size-[0.78em] section-spark text-brand"
            aria-hidden
          >
            <path d="M7.5 0h3v5H12V3.5h1.5V2H16v2.5h-1.5V6H13v1.5h5v3h-5V12h1.5v1.5H16V16h-2.5v-1.5H12V13h-1.5v5h-3v-5H6v1.5H4.5V16H2v-2.5h1.5V12H5v-1.5H0v-3h5V6H3.5V4.5H2V2h2.5v1.5H6V5h1.5z" />
          </svg>
          {title}
        </a>
      </h2>
      {line && <p className="max-w-[46ch] text-muted-foreground">{line}</p>}
    </header>
  )
}

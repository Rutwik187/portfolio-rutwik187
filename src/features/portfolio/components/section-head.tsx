import { MAIN_NAV } from "@/config/site"
import { cn } from "@/lib/utils"

export function ChapterMark({ href }: { href: `#${string}` }) {
  const index = MAIN_NAV.findIndex((item) => item.href === `/${href}`)
  return (
    <span
      aria-hidden
      className="relative inline-grid h-[0.9em] w-[1.04em] shrink-0 place-items-center text-brand-strong"
    >
      <svg
        className="absolute inset-0 size-full overflow-visible text-brand"
        viewBox="0 0 60 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      >
        <ellipse
          cx="30"
          cy="24"
          rx="29"
          ry="16"
          strokeWidth="1.2"
          transform="rotate(-28 30 24)"
        />
        <path
          fill="currentColor"
          stroke="none"
          d="M49 1Q49 10 58 10Q49 10 49 19Q49 10 40 10Q49 10 49 1"
        />
      </svg>
      <span className="font-mono text-[max(0.25em,0.7rem)] leading-none font-medium tracking-tight">
        {String(index + 1).padStart(2, "0")}
      </span>
    </span>
  )
}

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
  const split = title.lastIndexOf(" ")
  return (
    <h2
      id={id}
      className={cn(
        "font-story text-[clamp(2.25rem,4.2vw,4rem)] leading-none font-normal tracking-[-0.025em] text-balance",
        className
      )}
    >
      <a
        href={href}
        className="inline-flex items-center gap-2.5 align-top sm:gap-4"
      >
        <ChapterMark href={href} />
        <span>
          {title.slice(0, split + 1)}
          <em className="ml-[0.045em]">{title.slice(split + 1)}</em>
        </span>
      </a>
    </h2>
  )
}

import { MAIN_NAV } from "@/config/site"
import { cn } from "@/lib/utils"

export function ChapterMark({ href }: { href: `#${string}` }) {
  const index = MAIN_NAV.findIndex((item) => item.href === `/${href}`)
  return (
    <span
      aria-hidden
      className="relative inline-grid h-[0.92em] w-[1.14em] shrink-0 -rotate-6 place-items-center text-brand-strong"
    >
      <svg
        className="absolute inset-0 size-full overflow-visible text-brand"
        viewBox="0 0 60 48"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      >
        <path d="M47 7C34 0 4 8 3 25S31 49 50 36C63 27 59 11 44 6 33 2 17 4 10 10" />
        <path strokeWidth="1" d="M3 21C-2 38 22 49 43 40M39 3Q51 5 56 14" />
      </svg>
      <span className="font-handwritten text-[0.49em] leading-none">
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
  title: React.ReactNode
  className?: string
}) {
  return (
    <h2
      id={id}
      className={cn(
        "text-[clamp(1.85rem,3.6vw,3.625rem)] leading-[1.09] font-[620] tracking-[-0.055em] text-balance",
        className
      )}
    >
      <a
        href={href}
        className="inline-flex items-center gap-3 align-top sm:gap-5"
      >
        <ChapterMark href={href} />
        <span>{title}</span>
      </a>
    </h2>
  )
}

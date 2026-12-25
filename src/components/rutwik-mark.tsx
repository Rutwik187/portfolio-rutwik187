import { cn } from "@/lib/utils"

export function SignatureUnderline(props: React.ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 388 30" aria-hidden fill="currentColor" {...props}>
      <path d="M3 21C65 4 215 -10 381 19Q393 22 382 22C264 7 130 8 21 28L32 24L10 28Q-7 29 3 21Z" />
      <path d="M70 28Q183 7 319 22C208 15 127 23 80 29Q60 32 70 28Z" />
    </svg>
  )
}

// The curved leg stays visible at 16px in the matching app/icon.svg.
export const R_GLYPH =
  "M6 5H16.8C22.1 5 25 7.9 25 12.4C25 15.7 23.2 18 20.2 19L22.4 21.8C24 23.9 25.5 24.2 28.4 22.9C26.6 28.2 20.2 28.5 17 24L14 20H12V27H6ZM12 10V15H16.4C18.3 15 19.2 14 19.2 12.5C19.2 11 18.2 10 16.4 10Z"

export function RutwikMark({
  className,
  blink = false,
  ...props
}: React.ComponentProps<"svg"> & { blink?: boolean }) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden
      className={cn("size-7", className)}
      {...props}
    >
      <rect width="32" height="32" rx="8" fill="var(--brand)" />
      <path
        d={R_GLYPH}
        fill="var(--brand-foreground)"
        fillRule="evenodd"
        className={cn(blink && "motion-safe:animate-pulse")}
      />
    </svg>
  )
}

export function RutwikLogo({
  accent = "var(--brand)",
  ...props
}: React.ComponentProps<"svg"> & { accent?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 46 26"
      className="h-7 w-auto sm:h-8"
      fill="currentColor"
      {...props}
    >
      <path d={R_GLYPH} transform="translate(-6 -3)" fillRule="evenodd" />
      <path
        fill={accent}
        d="M35.5 8.1C39.8 5.8 41.6 4.1 40.9 3.9C37.9 3.4 25.3 9.5 25.5 11.2C25.7 12.5 40.7 9.9 40.1 15.2C39.4 21.4 22.5 27.4 16.9 25.5C15.2 25 14.2 23.6 14.1 22.6L18.6 21.1L17 22.3C23.1 21.4 34.7 17.2 35.2 15.4C35.6 13.9 18.4 17.9 20.9 11C22.7 5.9 35.1 -0.3 41 0.2C44.3 0.4 46.3 3.8 44.2 6.1C42.8 7.6 36.6 9.9 35.5 8.1Z"
      />
    </svg>
  )
}

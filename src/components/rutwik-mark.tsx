import { cn } from "@/lib/utils"

export const PIXEL_SMILE =
  "M4 2h2v4H4zM10 2h2v4h-2zM1 8h2v2h2v2h6v-2h2V8h2v2h-2v2h-2v2H5v-2H3v-2H1z"

export function RutwikMark({
  className,
  blink = false,
  ...props
}: React.ComponentProps<"svg"> & { blink?: boolean }) {
  return (
    <svg
      viewBox="-3 -3 22 22"
      aria-hidden
      className={cn("size-7 rounded-[26%] bg-neutral-900", className)}
      {...props}
    >
      <path
        d={PIXEL_SMILE}
        fill="var(--brand)"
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
      viewBox="0 0 60 28"
      className="h-6 w-auto sm:h-7"
      fill="currentColor"
      {...props}
    >
      <path
        d="M0 0H20V4H24V16H20V20H24V28H16V20H12V16H8V28H0ZM8 6V11H16V6Z"
        fillRule="evenodd"
      />
      <path d="M32 0H48V6H35V11H46V15H50V24H46V28H28V22H42V17H31V13H27V4H32Z" />
      <path d="M53 21H60V28H53Z" fill={accent} />
    </svg>
  )
}

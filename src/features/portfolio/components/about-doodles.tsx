import { cn } from "@/lib/utils"

/**
 * Reviewer's-ink doodles for the bio: cutting chai, the dog, the guitar,
 * games and films. One small inline sprite, decorative only; the bio says
 * the same things in words. Phones keep the chai glass.
 */
const DOODLES: { name: string; body: React.ReactNode }[] = [
  {
    name: "chai",
    body: (
      <>
        <path pathLength={1} d="M14 20 L18.5 50 H37.5 L42 20 Z" />
        <path pathLength={1} d="M15.6 31 H40.4" />
        <path pathLength={1} d="M17 41 H39" />
        <path
          pathLength={1}
          d="M24 15 C21 12 27 9 24 5 M32 15 C29 12 35 9 32 5"
        />
      </>
    ),
  },
  {
    name: "dog",
    body: (
      <>
        <path
          pathLength={1}
          d="M18 22 C18 13 38 13 38 22 C40 34 35 46 28 46 C21 46 16 34 18 22 Z"
        />
        <path
          pathLength={1}
          d="M18 21 C11 20 9 33 14 38 M38 21 C45 20 47 33 42 38"
        />
        <path pathLength={1} d="M24 27 v1.5 M32 27 v1.5" />
        <path pathLength={1} d="M25.5 36 C27 38 29 38 30.5 36 M28 34 v3" />
      </>
    ),
  },
  {
    name: "guitar",
    body: (
      <>
        <path
          pathLength={1}
          d="M24 30 C17 27 9 33 12 41 C14 48 22 51 28 46 C33 42 33 36 30 33 C33 29 30 25 26 27 Z"
        />
        <circle pathLength={1} cx="21.5" cy="39" r="3" />
        <path pathLength={1} d="M27 33 L46 12 M43 9 L49 15" />
      </>
    ),
  },
  {
    name: "gamepad",
    body: (
      <>
        <path
          pathLength={1}
          d="M16 24 H40 C47 24 50 40 46 44 C43 47 39 44 37 40 H19 C17 44 13 47 10 44 C6 40 9 24 16 24 Z"
        />
        <path pathLength={1} d="M18 29 V36 M14.5 32.5 H21.5" />
        <circle pathLength={1} cx="36" cy="30.5" r="1.6" />
        <circle pathLength={1} cx="40" cy="34.5" r="1.6" />
      </>
    ),
  },
  {
    name: "film",
    body: (
      <>
        <circle pathLength={1} cx="26" cy="28" r="15" />
        <circle pathLength={1} cx="26" cy="19.5" r="3.2" />
        <circle pathLength={1} cx="34" cy="25.5" r="3.2" />
        <circle pathLength={1} cx="31" cy="35" r="3.2" />
        <circle pathLength={1} cx="21" cy="35" r="3.2" />
        <circle pathLength={1} cx="18" cy="25.5" r="3.2" />
        <path pathLength={1} d="M40 34 C43 43 47 48 53 50" />
      </>
    ),
  },
]

export function AboutDoodles({ className }: { className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-x-5 gap-y-2", className)} aria-hidden>
      {DOODLES.map((doodle) => (
        <li
          key={doodle.name}
          className={cn(doodle.name !== "chai" && "max-sm:hidden")}
        >
          <svg
            viewBox="0 0 56 56"
            className="doodle size-12 fill-none stroke-brand-strong stroke-[1.6] [stroke-linecap:round] [stroke-linejoin:round]"
          >
            {doodle.body}
          </svg>
        </li>
      ))}
    </ul>
  )
}

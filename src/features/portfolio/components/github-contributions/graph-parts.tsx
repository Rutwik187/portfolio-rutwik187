import { Boxes, Grid3X3, Orbit } from "lucide-react"

import styles from "./github.module.css"

// Shared with the loading state, so this file stays free of the graph's own
// libraries.

const VIEWS = [
  { value: "3d", label: "Skyline", icon: Boxes },
  { value: "flat", label: "Calendar", icon: Grid3X3 },
  { value: "orbit", label: "Orbit", icon: Orbit },
] as const

export type GraphView = (typeof VIEWS)[number]["value"]

export function ViewSwitch({
  view,
  onChange,
  supportsSkyline = true,
}: {
  view: GraphView
  onChange?: (view: GraphView) => void
  supportsSkyline?: boolean
}) {
  return (
    <div role="group" aria-label="Graph view" className={styles.views}>
      {VIEWS.filter(({ value }) => value !== "3d" || supportsSkyline).map(
        ({ value, label, icon: Icon }) => (
          <button
            key={value}
            type="button"
            aria-pressed={view === value}
            onClick={() => onChange?.(value)}
          >
            <Icon className="max-[23rem]:hidden" aria-hidden />
            {label}
          </button>
        )
      )}
    </div>
  )
}

export function SkylineHint() {
  return (
    <span className={styles.hint}>
      <span className="md:hidden">Swipe to explore. One building per day.</span>
      <span className="hidden md:inline">
        One building per day. Taller means more contributions.
      </span>
    </span>
  )
}

export function YearTable({
  records,
}: {
  records: { label: string; value: string | number; unit?: string }[]
}) {
  return (
    <dl className={styles.year}>
      {records.map(({ label, value, unit }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>
            {value}
            {unit && <span>{unit}</span>}
          </dd>
        </div>
      ))}
    </dl>
  )
}

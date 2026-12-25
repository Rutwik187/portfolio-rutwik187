import type { Activity } from "@/components/kit/contribution-graph"

export const ELEVATION = 0.5
export const DEPTH = 0.34
export const FOOTPRINT = 0.86

// Frame both projections around the same street level, even for partial years.
export function skylineBounds(weekCount: number, aspect: number) {
  const width = Math.max(weekCount + 3.8, 12 * aspect)
  return {
    width,
    height: width / aspect,
    bottom: -3.5 * Math.sin(ELEVATION) - 0.15,
  }
}

// Both the first paint and the interactive scene use the same data and scale.
export function layoutSkyline(weeks: Array<Array<Activity | undefined>>) {
  const days = weeks.flatMap((week, weekIndex) =>
    week.flatMap((activity, dayIndex) =>
      activity ? [{ activity, weekIndex, dayIndex }] : []
    )
  )
  const peak = Math.max(1, ...days.map(({ activity }) => activity.count))
  return days.map((day) => ({
    ...day,
    height:
      day.activity.count === 0
        ? 0.08
        : 0.25 + Math.pow(day.activity.count / peak, 0.6) * 8.4,
  }))
}

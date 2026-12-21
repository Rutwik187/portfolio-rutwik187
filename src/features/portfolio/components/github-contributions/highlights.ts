import type { Activity } from "@/components/kit/contribution-graph"

export function getHighlights(data: Activity[]) {
  const months = new Map<
    string,
    { start: number; end: number; total: number; peak: number }
  >()
  let activeDays = 0
  let streak = 0
  let longest = 0
  let streakEnd = 0
  let peak = 0
  data.forEach(({ date, count }, index) => {
    const key = date.slice(0, 7)
    const month = months.get(key) ?? {
      start: index,
      end: index,
      total: 0,
      peak: index,
    }
    month.total += count
    month.end = index
    if (count > data[month.peak].count) month.peak = index
    months.set(key, month)
    if (count > data[peak].count) peak = index
    if (count) activeDays++
    streak = count ? streak + 1 : 0
    if (streak > longest) {
      longest = streak
      streakEnd = index
    }
  })
  const ranges = Array.from(months.values())
  const bestMonth = ranges.reduce((best, month) =>
    month.total > best.total ? month : best
  )
  return { months: ranges, activeDays, longest, streakEnd, peak, bestMonth }
}

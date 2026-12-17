"use client"

import { useEffect, useState } from "react"

import { USER } from "@/features/portfolio/data/user"

const format = new Intl.DateTimeFormat("en-IN", {
  timeZone: USER.timeZone,
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
})

/** "Pune · 5:53 pm", in Pune's time, for the header. Empty on the server. */
export function PuneClock({ className }: { className?: string }) {
  const [time, setTime] = useState<string | null>(null)

  useEffect(() => {
    const update = () => setTime(format.format(new Date()).toLowerCase())
    update()
    const interval = setInterval(update, 30_000)
    return () => clearInterval(interval)
  }, [])

  return (
    <p className={className}>
      Pune, IN
      <span aria-hidden> · </span>
      <span className="sr-only">, local time </span>
      <time className="tabular-nums" suppressHydrationWarning>
        {time ?? "—"}
      </time>
    </p>
  )
}

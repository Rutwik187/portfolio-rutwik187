"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import {
  ArrowRightIcon,
  CheckIcon,
  CreditCardIcon,
  FileTextIcon,
  KeyRoundIcon,
  QrCodeIcon,
  RotateCcwIcon,
  ShieldCheckIcon,
  ShoppingBagIcon,
  XIcon,
} from "lucide-react"
import { motion, useReducedMotion } from "motion/react"

import { cn } from "@/lib/utils"

import type { CaseVignetteData, VignetteStep } from "../../types/work"
import { CaseReview } from "./case-review"

const STEP_TIMES = [450, 1150, 1850, 2600]
const FINISHED = STEP_TIMES.length

const ICONS = {
  archive: FileTextIcon,
  review: FileTextIcon,
  scan: QrCodeIcon,
  race: KeyRoundIcon,
  safety: ShieldCheckIcon,
  pricing: ShoppingBagIcon,
  payment: CreditCardIcon,
}

export function CaseVignette({
  data,
  className,
}: {
  data: CaseVignetteData
  className?: string
}) {
  const figureRef = useRef<HTMLElement>(null)
  const hasPlayed = useRef(false)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])
  const reduceMotion = useReducedMotion()
  const [step, setStep] = useState(FINISHED)
  const [run, setRun] = useState(0)
  const visibleStep = reduceMotion ? FINISHED : step
  const Icon = ICONS[data.kind]

  const cancel = useCallback(() => {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }, [])

  const play = useCallback(() => {
    cancel()
    hasPlayed.current = true
    setRun((previous) => previous + 1)
    setStep(0)
    timers.current = STEP_TIMES.map((time, index) =>
      setTimeout(() => setStep(index + 1), time)
    )
  }, [cancel])

  useEffect(() => {
    const figure = figureRef.current
    if (!figure || reduceMotion !== false || !window.IntersectionObserver)
      return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (hasPlayed.current) {
          observer.disconnect()
          return
        }
        if (entry.intersectionRatio < 0.75) {
          setStep(0)
          return
        }
        observer.disconnect()
        play()
      },
      { threshold: 0.75 }
    )
    observer.observe(figure)
    return () => {
      observer.disconnect()
      cancel()
    }
  }, [cancel, play, reduceMotion])

  const scans = data.kind === "scan" && run > 0 && (step === 0 || step === 2)

  return (
    <figure
      ref={figureRef}
      data-vignette={data.kind}
      data-step={visibleStep}
      className={cn(
        "min-w-0 overflow-hidden rounded-xl border border-rule bg-card",
        className
      )}
    >
      <figcaption className="sr-only">
        {data.title}. {data.description}
      </figcaption>
      <div className="flex h-10 items-center gap-2 border-b border-rule bg-paper-2/50 pl-3">
        <span className="relative shrink-0 text-brand-strong" aria-hidden>
          <Icon className="size-4" />
          {scans && !reduceMotion && (
            <motion.span
              key={`${run}:${step}`}
              className="absolute inset-x-[-2px] top-0 h-px bg-ballpoint"
              initial={{ transform: "translateY(0)", opacity: 0 }}
              animate={{ transform: "translateY(16px)", opacity: [0, 1, 0] }}
              transition={{ duration: step === 0 ? 0.45 : 0.7 }}
            />
          )}
        </span>
        <span
          className="min-w-0 flex-1 text-sm/tight font-medium text-foreground"
          aria-hidden
        >
          {data.title}
        </span>
        <button
          type="button"
          data-replay-vignette
          onClick={play}
          aria-label={`Replay ${data.title.toLowerCase()}`}
          title="Replay animation"
          className="grid size-11 shrink-0 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring motion-reduce:hidden"
        >
          <RotateCcwIcon className="size-3.5" aria-hidden />
        </button>
      </div>

      <div className="grid h-20 px-3 py-1.5" aria-hidden>
        {data.kind === "review" ? (
          <CaseReview passage={data.passage} step={visibleStep} run={run} />
        ) : data.kind === "race" ? (
          <>
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm text-ink-2">
                {data.requests} requests
              </span>
              <span className="grid w-36 grid-cols-10 gap-[3px] lg:w-41">
                {Array.from({ length: data.requests }, (_, index) => (
                  <span
                    key={index}
                    className={cn(
                      "h-2 rounded-[2px] border border-rule-2 bg-paper-2 motion-safe:transition-colors motion-safe:duration-200",
                      visibleStep > 0 &&
                        visibleStep < 3 &&
                        "border-ballpoint/40 bg-ballpoint/30",
                      visibleStep >= 3 &&
                        index < data.bookings &&
                        "border-brand-strong bg-brand"
                    )}
                  />
                ))}
              </span>
            </div>
            <VignetteRow
              item={{
                input: `${data.rooms} room left`,
                result: `${data.bookings} booking`,
                tone: "pass",
              }}
              revealed={visibleStep >= 3}
            />
          </>
        ) : (
          data.steps.map((item, index) => (
            <VignetteRow
              key={item.input}
              item={item}
              revealed={visibleStep >= 1 + index * 2}
            />
          ))
        )}
      </div>
    </figure>
  )
}

const TONES = {
  accent: "bg-brand/12 text-brand-strong",
  pass: "bg-emerald-700/10 text-emerald-800 dark:bg-emerald-400/12 dark:text-emerald-300",
  blocked: "bg-red-700/10 text-red-800 dark:bg-red-400/12 dark:text-red-300",
}

function VignetteRow({
  item,
  revealed,
}: {
  item: VignetteStep
  revealed: boolean
}) {
  const Icon = { accent: ArrowRightIcon, pass: CheckIcon, blocked: XIcon }[
    item.tone
  ]

  return (
    <div className="flex min-w-0 items-center justify-between gap-2">
      <span className="text-sm/tight text-ink-2">{item.input}</span>
      <span
        className={cn(
          "relative inline-flex min-h-6 w-36 shrink-0 items-center gap-1 rounded-md px-1.5 font-mono text-[0.6875rem] leading-tight lg:w-41 lg:px-2 lg:text-xs",
          revealed ? TONES[item.tone] : "bg-paper-2 text-muted-foreground",
          "motion-safe:transition-colors motion-safe:duration-200"
        )}
      >
        <span className={cn("absolute left-2", revealed && "opacity-0")}>
          ···
        </span>
        <span
          className={cn(
            "inline-flex items-center gap-1 whitespace-nowrap motion-safe:transition-[opacity,translate] motion-safe:duration-200 motion-safe:ease-out",
            !revealed && "opacity-0 motion-safe:-translate-x-1"
          )}
        >
          <Icon className="size-3 shrink-0" />
          {item.result}
        </span>
      </span>
    </div>
  )
}

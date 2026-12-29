"use client"

import { useId, useRef, useState } from "react"
import Image from "next/image"
import { addQueryParams } from "@/utils/url"
import { useAtom } from "jotai"
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  ImagesIcon,
  MousePointerClickIcon,
  XIcon,
} from "lucide-react"

import { UTM_PARAMS } from "@/config/site"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog"
import { Tag } from "@/components/ui/tag"

import { WORK } from "../../data/work"
import type { Work } from "../../types/work"
import { CaseCover } from "./case-cover"
import { CaseProcess } from "./case-process"
import { CaseVignette } from "./case-vignette"
import { BrowserFrame, PhoneFrame } from "./device-frames"
import { workDialogAtom } from "./work-state"

/** A touch drag shorter than this is a tap, not a swipe. */
const SWIPE_DISTANCE = 40

const pad = (value: number) => String(value).padStart(2, "0")

export function WorkDialog() {
  const [state, setState] = useAtom(workDialogAtom)
  const work = WORK.find((item) => item.id === state.id)

  return (
    <Dialog
      open={state.open}
      onOpenChange={(open) => setState((current) => ({ ...current, open }))}
    >
      <DialogContent
        showCloseButton={false}
        className="flex max-h-[calc(100dvh-2rem)] flex-col gap-0 overflow-hidden p-0 sm:max-w-4xl"
      >
        {/* A new key per project resets the screenshot index. */}
        {work && (
          <WorkDetails
            key={`${work.id}-${state.shot ?? 0}`}
            work={work}
            initialShot={state.shot ?? 0}
          />
        )}
      </DialogContent>
    </Dialog>
  )
}

function WorkDetails({
  work,
  initialShot,
}: {
  work: Work
  initialShot: number
}) {
  const [index, setIndex] = useState(initialShot)
  const [demo, setDemo] = useState(false)
  const scroller = useRef<HTMLDivElement>(null)
  const firstLink = work.links[0]
  const swipeStartX = useRef<number | null>(null)

  const count = work.shots.length
  const shot = work.shots[index]
  const go = (step: number) =>
    setIndex((current) => (current + step + count) % count)

  return (
    <div
      className="flex min-h-0 flex-col"
      onKeyDown={(event) => {
        if (demo) return
        if (event.key === "ArrowRight") go(1)
        if (event.key === "ArrowLeft") go(-1)
      }}
    >
      <header className="relative shrink-0 border-b border-rule py-3.5 pr-16 pl-5 sm:py-4 sm:pl-6">
        <p className="mb-1 text-sm text-muted-foreground">
          {work.client} · {work.year} ·{" "}
          <a
            className="underline decoration-brand underline-offset-4"
            href={`/work/${work.id}`}
          >
            Full case study
          </a>
        </p>
        <DialogTitle className="font-display text-xl font-[680] tracking-tight text-pretty sm:text-2xl">
          {work.title}
        </DialogTitle>
        <DialogClose
          render={
            <Button
              variant="outline"
              size="icon-sm"
              className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full sm:right-4"
            />
          }
        >
          <XIcon />
          <span className="sr-only">Close</span>
        </DialogClose>
      </header>

      <div className="flex shrink-0 items-center justify-between gap-1 border-b border-rule px-3 py-2 sm:px-6">
        <Button
          variant="secondary"
          size="sm"
          className="h-10 gap-2 rounded-full px-3"
          aria-pressed={demo}
          onClick={() => {
            setDemo(!demo)
            scroller.current?.scrollTo({ top: 0 })
          }}
        >
          {demo ? (
            <>
              <ImagesIcon /> Screenshots
            </>
          ) : (
            <>
              <MousePointerClickIcon /> Try demo
            </>
          )}
        </Button>
        {firstLink && (
          <a
            href={addQueryParams(firstLink.href, UTM_PARAMS)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-10 items-center gap-1 text-sm font-medium underline-offset-4 hover:underline"
          >
            Live project <ArrowUpRightIcon className="size-4" />
          </a>
        )}
      </div>
      <div
        ref={scroller}
        className="min-h-0 overflow-y-auto overscroll-contain"
      >
        {demo ? (
          <div className="border-b border-rule bg-paper-2 p-3 sm:p-4">
            <p className="mb-3 text-center text-sm text-muted-foreground">
              Use the highlighted spots or arrows to explore these captured
              screens.
            </p>
            <div className="mx-auto max-w-2xl">
              <CaseCover demo={work.demo} />
            </div>
          </div>
        ) : (
          <>
            <figure>
              <div
                className={cn(
                  "relative flex h-(--stage-height) touch-pan-y items-center justify-center overflow-hidden bg-paper-2 px-9 py-6 [--stage-height:min(48dvh,28rem)] sm:px-16",
                  shot.device === "desktop" && "max-sm:aspect-4/3 max-sm:h-auto"
                )}
                onPointerDown={(event) => {
                  if (event.pointerType !== "mouse")
                    swipeStartX.current = event.clientX
                }}
                onPointerUp={(event) => {
                  if (swipeStartX.current === null) return
                  const distance = event.clientX - swipeStartX.current
                  swipeStartX.current = null
                  if (Math.abs(distance) > SWIPE_DISTANCE)
                    go(distance < 0 ? 1 : -1)
                }}
                onPointerCancel={() => {
                  swipeStartX.current = null
                }}
              >
                {shot.device === "desktop" ? (
                  <BrowserFrame
                    key={index}
                    src={shot.src}
                    alt={shot.alt}
                    sizes="(min-width: 56rem) 760px, 92vw"
                    className="w-[min(100%,calc((var(--stage-height)-4.75rem)*1.6))] motion-safe:animate-in motion-safe:duration-300 motion-safe:fade-in-0"
                  />
                ) : (
                  <PhoneFrame
                    key={index}
                    src={shot.src}
                    alt={shot.alt}
                    sizes="240px"
                    className="w-[min(70%,calc((var(--stage-height)-3rem)*0.44))] motion-safe:animate-in motion-safe:duration-300 motion-safe:fade-in-0"
                  />
                )}

                <Button
                  variant="outline"
                  size="icon-sm"
                  className="absolute top-1/2 left-2 -translate-y-1/2 rounded-full bg-background sm:left-4"
                  onClick={() => go(-1)}
                  aria-label="Previous screenshot"
                >
                  <ArrowLeftIcon />
                </Button>
                <Button
                  variant="outline"
                  size="icon-sm"
                  className="absolute top-1/2 right-2 -translate-y-1/2 rounded-full bg-background sm:right-4"
                  onClick={() => go(1)}
                  aria-label="Next screenshot"
                >
                  <ArrowRightIcon />
                </Button>

                <span className="absolute bottom-3 left-4 rounded-full bg-background px-2.5 py-0.5 text-xs text-muted-foreground tabular-nums">
                  {pad(index + 1)} / {pad(count)}
                </span>
              </div>

              <figcaption
                className="flex min-h-11 items-center border-y border-rule px-5 py-2.5 text-sm text-pretty text-muted-foreground sm:px-6"
                aria-live="polite"
              >
                {shot.caption}
              </figcaption>
            </figure>

            <ul
              className="no-scrollbar flex gap-2 overflow-x-auto border-b border-rule px-5 py-3 sm:px-6"
              aria-label="Screenshots"
            >
              {work.shots.map((item, itemIndex) => (
                <li key={itemIndex} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => setIndex(itemIndex)}
                    aria-label={`Screenshot ${itemIndex + 1}: ${item.alt}`}
                    aria-current={itemIndex === index}
                    className={cn(
                      "relative block h-12 overflow-hidden rounded-md ring-1 ring-rule transition-[opacity,box-shadow] duration-150",
                      item.device === "desktop"
                        ? "aspect-16/10"
                        : "aspect-9/19",
                      itemIndex === index
                        ? "ring-2 ring-brand"
                        : "opacity-55 hover:opacity-100"
                    )}
                  >
                    <Image
                      src={item.src}
                      alt=""
                      sizes="80px"
                      className="size-full object-cover object-top"
                    />
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
        <div className="grid gap-8 p-5 sm:grid-cols-[minmax(0,1fr)_14rem] sm:gap-10 sm:p-6">
          <div className="space-y-5">
            <DialogDescription className="text-base/relaxed text-pretty text-muted-foreground">
              {work.description}
            </DialogDescription>

            <CaseVignette data={work.vignette} />
            <ul className="space-y-2.5">
              {work.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="relative pl-5 text-sm/relaxed text-pretty"
                >
                  <span
                    className="absolute top-[0.65em] left-0.5 size-1.5 rounded-full bg-brand"
                    aria-hidden
                  />
                  {highlight}
                </li>
              ))}
            </ul>
          </div>

          <aside className="space-y-6 sm:border-l sm:border-rule sm:pl-6">
            {work.links.length > 1 && (
              <div className="flex flex-wrap gap-2 sm:flex-col">
                {work.links.slice(1).map((link) => (
                  <Button
                    key={link.href}
                    variant="outline"
                    size="pill"
                    className="sm:justify-between"
                    nativeButton={false}
                    render={
                      <a
                        href={addQueryParams(link.href, UTM_PARAMS)}
                        target="_blank"
                        rel="noopener"
                      >
                        {link.label}
                        <ArrowUpRightIcon data-icon="inline-end" />
                      </a>
                    }
                  />
                ))}
              </div>
            )}

            <dl className="space-y-5 text-sm">
              {work.role && (
                <div>
                  <dt className="type-label text-muted-foreground">Role</dt>
                  <dd className="mt-1">{work.role}</dd>
                </div>
              )}
              <div>
                <dt className="type-label text-muted-foreground">Tools used</dt>
                <dd className="mt-2">
                  <ul className="flex flex-wrap gap-1.5">
                    {work.stack.map((item) => (
                      <li key={item} className="flex">
                        <Tag>{item}</Tag>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
          </aside>

          {work.process && <Process process={work.process} />}
        </div>
      </div>
    </div>
  )
}

function Process({ process }: { process: NonNullable<Work["process"]> }) {
  const titleId = useId()

  return (
    <section
      aria-labelledby={titleId}
      className="space-y-6 border-t border-rule pt-8 sm:col-span-2"
    >
      <h3 id={titleId} className="type-display text-title">
        {process.title}
      </h3>
      <CaseProcess process={process} />
    </section>
  )
}

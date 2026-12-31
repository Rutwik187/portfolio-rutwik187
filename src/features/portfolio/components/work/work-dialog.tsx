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

import { WORK } from "../../data/work"
import type { Work } from "../../types/work"
import { CaseCover } from "./case-cover"
import { CaseProcess } from "./case-process"
import { CaseVignette } from "./case-vignette"
import { BrowserFrame, PhoneFrame } from "./device-frames"
import { workDialogAtom } from "./work-state"

/** A touch drag shorter than this is a tap, not a swipe. */
const SWIPE_DISTANCE = 40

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
        className="flex max-h-[calc(100dvh-1rem)] flex-col gap-0 overflow-hidden p-0 sm:max-w-5xl"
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
      ref={scroller}
      className="min-h-0 overflow-y-auto overscroll-contain"
      onKeyDown={(event) => {
        if (demo) return
        if (event.key === "ArrowRight") go(1)
        if (event.key === "ArrowLeft") go(-1)
      }}
    >
      {/* The close button stays in reach while the story scrolls under it. */}
      <div className="sticky top-0 z-10 h-0">
        <DialogClose
          render={
            <Button
              size="icon-lg"
              className="absolute top-4 right-4 sm:right-6"
            />
          }
        >
          <XIcon className="size-5" />
          <span className="sr-only">Close</span>
        </DialogClose>
      </div>

      <div data-field={work.field}>
        <header className="px-5 pt-5 pr-20 sm:px-9 sm:pt-7 sm:pr-24">
          <p className="font-medium">
            {work.client} · {work.year}
          </p>
          <DialogTitle className="mt-2 type-poster text-tile font-extrabold text-balance">
            {work.title}
          </DialogTitle>
        </header>
        <div className="mt-5 flex flex-wrap items-center gap-2 px-5 sm:px-9">
          <Button
            variant="outline"
            size="pill"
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
            <Button
              variant="outline"
              size="pill"
              nativeButton={false}
              render={
                <a
                  href={addQueryParams(firstLink.href, UTM_PARAMS)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live project <ArrowUpRightIcon />
                </a>
              }
            />
          )}
          <Button
            variant="outline"
            size="pill"
            nativeButton={false}
            render={<a href={`/work/${work.id}`}>Full case study</a>}
          />
        </div>

        {demo ? (
          <div className="px-3 pt-6 pb-5 sm:px-9">
            <div className="mx-auto max-w-3xl">
              <CaseCover demo={work.demo} />
            </div>
            <p className="mt-4 text-center text-pretty">
              Use the highlighted spots or arrows to explore these captured
              screens.
            </p>
          </div>
        ) : (
          <div
            className={cn(
              "relative flex h-(--stage-height) touch-pan-y items-center justify-center overflow-hidden px-5 py-7 [--stage-height:min(54dvh,34rem)] sm:px-24",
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
              if (Math.abs(distance) > SWIPE_DISTANCE) go(distance < 0 ? 1 : -1)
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
                sizes="(min-width: 64rem) 820px, 92vw"
                className="w-[min(100%,calc((var(--stage-height)-3.5rem)*1.6))] motion-safe:animate-in motion-safe:duration-300 motion-safe:fade-in-0"
              />
            ) : (
              <PhoneFrame
                key={index}
                src={shot.src}
                alt={shot.alt}
                sizes="240px"
                className="w-[min(70%,calc((var(--stage-height)-3.5rem)*0.46))] motion-safe:animate-in motion-safe:duration-300 motion-safe:fade-in-0"
              />
            )}
          </div>
        )}
      </div>

      {!demo && (
        <>
          <div className="flex items-center gap-2 px-5 pt-5 sm:px-9">
            <Button
              variant="outline"
              size="icon-lg"
              onClick={() => go(-1)}
              aria-label="Previous screenshot"
            >
              <ArrowLeftIcon />
            </Button>
            <Button
              variant="outline"
              size="icon-lg"
              onClick={() => go(1)}
              aria-label="Next screenshot"
            >
              <ArrowRightIcon />
            </Button>
            <p
              className="mx-2 flex-1 text-[1.0625rem]/snug font-semibold text-pretty"
              aria-live="polite"
            >
              {shot.caption}
            </p>
            <span className="shrink-0 text-muted-ink tabular-nums max-sm:hidden">
              {index + 1} of {count}
            </span>
          </div>

          <ul
            className="mt-4 no-scrollbar flex gap-2 overflow-x-auto px-5 py-1 sm:px-9"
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
                    "relative block h-15 cursor-pointer overflow-hidden rounded-md",
                    item.device === "desktop" ? "aspect-16/10" : "aspect-9/19",
                    itemIndex === index
                      ? "ring-3 ring-ink"
                      : "opacity-60 hover:opacity-100"
                  )}
                >
                  <Image
                    src={item.src}
                    alt=""
                    sizes="100px"
                    className="size-full object-cover object-top"
                  />
                </button>
              </li>
            ))}
          </ul>
        </>
      )}

      <div className="grid gap-x-12 gap-y-9 px-5 pt-8 pb-9 sm:grid-cols-[minmax(0,1fr)_16rem] sm:px-9">
        <div className="space-y-7">
          <DialogDescription className="text-xl/snug font-medium text-pretty text-ink">
            {work.description}
          </DialogDescription>

          <CaseVignette data={work.vignette} />
          <ul className="border-b-2 border-ink">
            {work.highlights.map((highlight) => (
              <li
                key={highlight}
                className="border-t-2 border-ink py-3.5 text-[1.0625rem]/normal text-pretty"
              >
                {highlight}
              </li>
            ))}
          </ul>
        </div>

        <dl className="space-y-6 text-[1.0625rem]/normal">
          {work.role && (
            <div>
              <dt className="font-semibold">Role</dt>
              <dd className="text-muted-ink">{work.role}</dd>
            </div>
          )}
          <div>
            <dt className="font-semibold">Tools used</dt>
            <dd className="text-pretty text-muted-ink">
              {work.stack.join(", ")}
            </dd>
          </div>
          {work.links.length > 1 && (
            <div>
              <dt className="font-semibold">More links</dt>
              {work.links.slice(1).map((link) => (
                <dd key={link.href}>
                  <a
                    href={addQueryParams(link.href, UTM_PARAMS)}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex min-h-9 items-center gap-1 underline decoration-2 underline-offset-4 hover:decoration-4"
                  >
                    {link.label}
                    <ArrowUpRightIcon aria-hidden className="size-[1.1em]" />
                  </a>
                </dd>
              ))}
            </div>
          )}
        </dl>

        {work.process && <Process process={work.process} />}
      </div>
    </div>
  )
}

function Process({ process }: { process: NonNullable<Work["process"]> }) {
  const titleId = useId()

  return (
    <section
      aria-labelledby={titleId}
      className="space-y-6 border-t-2 border-ink pt-7 sm:col-span-2"
    >
      <h3 id={titleId} className="type-display text-display">
        {process.title}
      </h3>
      <CaseProcess process={process} />
    </section>
  )
}

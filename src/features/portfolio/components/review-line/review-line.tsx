import Image from "next/image"
import answerCrop from "@/assets/work/knowledge-hub/crops/answer.webp"
import sourcesCrop from "@/assets/work/knowledge-hub/crops/sources.webp"

import { cn } from "@/lib/utils"

import { ReviewCaseActions } from "./review-case-actions"
import {
  ANSWER_CAPTION,
  ANSWER_HEADING,
  ANSWER_TOPIC,
  REVIEW_CAPTION,
  REVIEW_SPECIMEN,
  REVIEW_TOKENS,
  reviewedCountLabel,
} from "./review-data"
import { ReviewSeam } from "./review-seam"
import { ReviewProof } from "./review-toggle"
import { ReviewSpecimenText } from "./review-token"

/** Tokens left of the resting seam before the browser measures it. */
const RESTING_REVIEWED = 4

const SOURCES_ALT = "The answer’s source row: Sources 1, 2, 3 and 4"

/**
 * The hero's proof, right under the field: one shipped AI product, Quantum
 * Knowledge Hub. First the review step, where a person checks anonymised text
 * before it is indexed, then a real answer with numbered sources. The two
 * come from two different flows, so nothing here links them: no arrows, no
 * matched numbers.
 *
 * Each width gets its own arrangement: a proof slip on phones, an open spread
 * on tablets, and a review desk from 1024px, where a mouse drags the seam and
 * a touch screen gets the labelled proof modes.
 */
export function ReviewLine({ className }: { className?: string }) {
  return (
    <section
      id="review-line"
      aria-labelledby="review-line-title"
      className={cn("min-w-0 scroll-mt-20", className)}
    >
      <header className="mb-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-rule pb-3 lg:mb-7">
        <h2 id="review-line-title" className="type-label text-muted-foreground">
          From a shipped product:{" "}
          <span className="text-foreground">Quantum Knowledge Hub</span>
        </h2>
        <p className="type-label text-muted-foreground max-md:hidden">
          Demo data from the review screen
        </p>
      </header>

      {/* The passage once, for screen readers: reviewed text, then the raw. */}
      <div className="sr-only">
        <p>
          The reviewed passage:{" "}
          {REVIEW_SPECIMEN.map((segment) =>
            typeof segment === "string" ? segment : segment.reviewed
          ).join("")}
        </p>
        <p>Before review, it named:</p>
        <ul>
          {REVIEW_TOKENS.map((token, index) => (
            <li key={index}>
              {token.kind}: {token.raw}, replaced with {token.reviewed}
            </li>
          ))}
        </ul>
      </div>

      <ProofSlip className="md:hidden" />
      <Spread className="max-md:hidden lg:hidden" />
      <Desk className="max-lg:hidden" />
    </section>
  )
}

function Label({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <p className={cn("type-label text-muted-foreground", className)}>
      {children}
    </p>
  )
}

function Caption({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <p
      className={cn(
        "max-w-[48ch] text-sm text-pretty text-muted-foreground",
        className
      )}
    >
      {children}
    </p>
  )
}

/** The real source row, enlarged from the screenshot, with its own label. */
function SourcesCloseUp({
  className,
  imageClassName,
}: {
  className?: string
  imageClassName?: string
}) {
  return (
    <div className={cn("shrink-0", className)}>
      <Image
        src={sourcesCrop}
        alt={SOURCES_ALT}
        sizes="250px"
        className={cn(
          "h-auto w-[13.8rem] max-w-full rounded-[4px] outline-1 -outline-offset-1 outline-rule-2 [image-rendering:-webkit-optimize-contrast]",
          imageClassName
        )}
      />
      <p className="mt-2 type-label text-muted-foreground">
        Source row, enlarged from the screen
      </p>
    </div>
  )
}

/** The passage on the desk: the paper the seam crosses. */
function DeskPassage({ resting }: { resting?: number }) {
  return (
    <p
      className="p-7 text-[1.0625rem]/[28px] text-ink [--ruled-offset:-0.5rem] 3xl:px-8"
      aria-hidden
    >
      <ReviewSpecimenText segments={REVIEW_SPECIMEN} reviewedUpTo={resting} />
    </p>
  )
}

/**
 * ≥ 1024px: the review desk. The two figures share a top line: each label
 * row is the same height. A mouse gets the draggable seam; a touch screen
 * this wide gets the labelled proof modes instead.
 */
function Desk({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "grid grid-cols-12 gap-x-(--gap-columns) 3xl:grid-cols-16",
        className
      )}
    >
      <figure className="col-span-7 min-w-0 3xl:col-span-9">
        <ReviewSeam
          label={<span>Preparing the library</span>}
          className="pointer-coarse:hidden"
        >
          <DeskPassage resting={RESTING_REVIEWED} />
        </ReviewSeam>
        <ReviewProof
          label="Preparing the library"
          className="pointer-fine:hidden"
        >
          <p
            className="rounded-[4px] border border-rule-2 ruled p-7 text-[1.0625rem]/[28px] text-ink [--ruled-offset:-0.5rem]"
            aria-hidden
          >
            <ReviewSpecimenText segments={REVIEW_SPECIMEN} />
          </p>
        </ReviewProof>
        <figcaption className="mt-3">
          <Caption>{REVIEW_CAPTION}</Caption>
        </figcaption>
        <div className="mt-8">
          <ReviewCaseActions />
        </div>
      </figure>

      <figure className="col-span-5 min-w-0 3xl:col-span-7">
        <Label className="mb-3">Answering a question</Label>
        <div className="flex flex-col gap-5">
          <Image
            src={answerCrop}
            alt="An answer headed “Trust is borrowed before it is earned”, with four sections and a row of sources numbered 1 to 4"
            sizes="(min-width: 120rem) 760px, 40vw"
            className="size-auto max-h-[max(18rem,calc(100svh-16rem))] max-w-full rounded-[4px] outline-1 -outline-offset-1 outline-rule-2"
          />
          <div className="flex flex-wrap items-start gap-x-6 gap-y-3">
            <SourcesCloseUp />
            <figcaption className="min-w-52 flex-1 basis-52">
              <Caption>{ANSWER_CAPTION}</Caption>
            </figcaption>
          </div>
        </div>
      </figure>
    </div>
  )
}

/**
 * 768–1023px: the open spread. The left leaf is the raw upload, every detail
 * circled; the binding between the leaves is the seam; the right leaf is the
 * reviewed text that gets indexed, then the answer. Both states show at once,
 * so nothing needs a gesture.
 */
function Spread({ className }: { className?: string }) {
  return (
    <div className={className}>
      <div className="grid grid-cols-8 gap-x-(--gap-columns) gap-y-6">
        <div className="col-span-3">
          <Label>The upload</Label>
          <p
            data-review-mode="raw"
            className="mt-3 rounded-[4px] border border-rule ruled px-4 pt-7 pb-8.25 text-[0.9375rem]/[28px] text-ink [--ruled-offset:-0.5rem]"
            aria-hidden
          >
            <ReviewSpecimenText segments={REVIEW_SPECIMEN} />
          </p>
          <Caption className="mt-3">{REVIEW_CAPTION}</Caption>
        </div>

        <div className="relative col-span-5 space-y-8">
          {/* The binding: the seam, with its tag at the top. */}
          <div
            className="absolute -inset-y-2 -left-[calc(var(--gap-columns)/2)] w-[3px] -translate-x-1/2 bg-brand-2"
            aria-hidden
          />
          <div>
            <Label>
              <span className="text-foreground">Human review</span> · after it,
              what gets indexed
            </Label>
            <p
              data-review-mode="reviewed"
              className="mt-3 text-[1.0625rem]/[28px] text-pretty text-ink"
              aria-hidden
            >
              <ReviewSpecimenText segments={REVIEW_SPECIMEN} reviewedUpTo={6} />
            </p>
            <p className="mt-3 type-label text-muted-foreground">
              {reviewedCountLabel(REVIEW_TOKENS.length)}
            </p>
          </div>
          <figure>
            <Label>Answering a question</Label>
            <Image
              src={answerCrop}
              alt="An answer headed “Trust is borrowed before it is earned”, with four sections and a row of sources numbered 1 to 4"
              sizes="440px"
              className="mt-3 h-auto w-full rounded-[4px] outline-1 -outline-offset-1 outline-rule-2"
            />
            <div className="mt-4 flex flex-wrap items-start gap-x-6 gap-y-3">
              <SourcesCloseUp />
              <figcaption className="min-w-48 flex-1 basis-48">
                <Caption>{ANSWER_CAPTION}</Caption>
              </figcaption>
            </div>
          </figure>
        </div>
      </div>
      <div className="mt-6">
        <ReviewCaseActions />
      </div>
    </div>
  )
}

/**
 * < 768px: the proof slip. The first raw-to-reviewed pair leads, before any
 * control. Under the seam, the answer's real heading, set in type so it
 * reads at phone size, and the real source row from the screen, so a phone
 * never loads the whole desktop card.
 */
function ProofSlip({ className }: { className?: string }) {
  return (
    <div className={className}>
      <ReviewProof label="Preparing the library" bleed>
        <p
          className="rounded-t-[4px] border border-b-0 border-rule ruled px-4 pt-7 pb-8.25 text-[1.0625rem]/[28px] text-ink [--ruled-offset:-0.5rem]"
          aria-hidden
        >
          <ReviewSpecimenText segments={REVIEW_SPECIMEN} />
        </p>
      </ReviewProof>
      <Caption className="mt-1">{REVIEW_CAPTION}</Caption>

      <figure className="mt-9">
        <Label>Answering a question</Label>
        <div className="mt-3 rounded-[4px] border border-rule bg-card px-4 pt-4 pb-5">
          <p className="type-label text-muted-foreground">{ANSWER_TOPIC}</p>
          <p className="mt-2 font-display text-[1.375rem]/[1.15] font-[680] tracking-[-0.01em] text-pretty text-foreground">
            {ANSWER_HEADING}
          </p>
          <SourcesCloseUp className="mt-4" />
        </div>
        <figcaption className="mt-3">
          <Caption>{ANSWER_CAPTION}</Caption>
        </figcaption>
      </figure>

      <div className="mt-5">
        <ReviewCaseActions />
      </div>
    </div>
  )
}

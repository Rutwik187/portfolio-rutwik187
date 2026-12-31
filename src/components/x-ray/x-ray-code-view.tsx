"use client"

import { useId, useMemo, useState } from "react"
import { tokenizeTsx, type TokenType } from "@/utils/tokenize-tsx"
import { WrapTextIcon } from "lucide-react"

import type { XRaySource } from "@/config/x-ray"
import { cn } from "@/lib/utils"

const TOKEN_CLASS: Record<TokenType, string> = {
  comment: "text-muted-foreground italic",
  string: "text-success",
  tag: "text-brand-strong",
  keyword: "text-info",
  number: "text-brand-strong",
  attr: "text-ink-2",
  plain: "text-foreground",
}

function TokenLine({ line }: { line: ReturnType<typeof tokenizeTsx>[number] }) {
  return line.map((token, index) => (
    <span key={index} className={TOKEN_CLASS[token.type]}>
      {token.text}
    </span>
  ))
}

/**
 * The code laid over a section in X-ray mode. It only ever shows through the
 * lens, so lines that run past their column are clipped here, and only here.
 * It stays on screen while a tall section scrolls, so the lens is never empty.
 */
export function XRayLensCode({ source }: { source: XRaySource }) {
  const lines = useMemo(() => tokenizeTsx(source.code), [source.code])

  return (
    <div className="sticky top-(--header-height) h-[calc(100svh-var(--header-height))] gap-10 overflow-hidden px-(--gutter) py-5 font-mono text-[clamp(0.75rem,1.05vw,1.25rem)]/[1.6] [column-fill:auto] sm:columns-2">
      <div className="mb-1 truncate text-muted-foreground italic">
        {`// ${source.file} · ${source.lines} lines`}
      </div>
      {lines.map((line, index) => (
        <div key={index} className="flex break-inside-avoid whitespace-pre">
          <span className="w-8 shrink-0 pr-3 text-right text-muted-foreground/70 tabular-nums select-none">
            {source.startLine + index}
          </span>
          <span className="min-w-0 overflow-hidden">
            <TokenLine line={line} />
          </span>
        </div>
      ))}
    </div>
  )
}

/**
 * The source as a reader, for the View source dialog: whole lines in one
 * scroll region that a keyboard can focus and scroll both ways, with an
 * optional wrap so a phone can read a long line without scrolling sideways.
 */
export function XRaySourceReader({ source }: { source: XRaySource }) {
  const lines = useMemo(() => tokenizeTsx(source.code), [source.code])
  const [wrap, setWrap] = useState(false)
  const labelId = useId()

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex items-center justify-between gap-3 border-b-2 border-ink px-5 py-2">
        <p id={labelId} className="font-medium text-muted-ink">
          {source.file}, from line {source.startLine}
        </p>
        <button
          type="button"
          aria-pressed={wrap}
          onClick={() => setWrap((value) => !value)}
          className="flex min-h-9 shrink-0 items-center gap-1.5 rounded-full border-2 border-ink px-3.5 font-semibold text-foreground transition-colors hover:bg-ink hover:text-paper aria-pressed:bg-ink aria-pressed:text-paper"
        >
          <WrapTextIcon className="size-3.5" aria-hidden />
          Wrap lines
        </button>
      </div>
      <pre
        tabIndex={0}
        role="region"
        aria-labelledby={labelId}
        className={cn(
          "min-h-0 flex-1 overflow-auto overscroll-contain py-4 font-mono text-sm/[1.65] select-text focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
          wrap ? "whitespace-pre-wrap" : "whitespace-pre"
        )}
      >
        <code
          className="grid min-w-max grid-cols-[auto_minmax(0,1fr)] data-[wrap=true]:min-w-0"
          data-wrap={wrap}
        >
          {lines.map((line, index) => (
            <span key={index} className="contents">
              <span
                className="pr-4 pl-5 text-right text-muted-foreground tabular-nums select-none"
                aria-hidden
              >
                {source.startLine + index}
              </span>
              <span className={cn("pr-5", wrap && "wrap-break-word")}>
                <TokenLine line={line} />
              </span>
            </span>
          ))}
        </code>
      </pre>
    </div>
  )
}

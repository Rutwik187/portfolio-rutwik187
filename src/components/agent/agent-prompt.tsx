"use client"

import { useState } from "react"
import { useSetAtom } from "jotai"
import { ArrowUpIcon, ChevronDownIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

import { AgentMark } from "./agent-mark"
import { askAgentAtom } from "./agent-state"

/** One example stays in view; the rest wait behind "More questions". */
const EXAMPLE = "Has he built anything with payments?"

const MORE_QUESTIONS = [
  "Show me his AI work",
  "Can he build a mobile app?",
  "Is he available for a project?",
  "How is this site built?",
]

/**
 * The hero's question box: a real field. Ask, and the agent answers, then
 * shows you around the page. Laptops and up; phones and tablets reach the
 * same agent from the Ask button in the dock.
 */
export function AgentPrompt({ className }: { className?: string }) {
  const ask = useSetAtom(askAgentAtom)
  const [value, setValue] = useState("")
  const [isMoreOpen, setIsMoreOpen] = useState(false)
  const canSend = value.trim().length > 0

  return (
    <form
      data-agent="prompt"
      className={cn("w-full", className)}
      onSubmit={(event) => {
        event.preventDefault()
        if (!canSend) return
        ask(value.trim())
        setValue("")
        event.currentTarget.querySelector("input")?.blur()
      }}
    >
      <div className="flex items-baseline justify-between gap-4">
        <label
          htmlFor="agent-question"
          className="type-label text-muted-foreground"
        >
          Ask my agent. It answers, then shows you around.
        </label>
        <KbdGroup className="hidden gap-0.5 in-[.os-macos_&]:flex">
          <Kbd className="size-5 min-w-auto text-xs">⌘</Kbd>
          <Kbd className="size-5 min-w-auto text-xs">I</Kbd>
        </KbdGroup>
        <KbdGroup className="hidden gap-0.5 not-[.os-macos_&]:flex">
          <Kbd className="h-5 text-xs">Ctrl</Kbd>
          <Kbd className="size-5 min-w-auto text-xs">I</Kbd>
        </KbdGroup>
      </div>

      <div className="mt-2.5 flex h-13 items-center gap-2.5 rounded-[10px] border border-input bg-card pr-1.5 pl-2.5 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring">
        <AgentMark className="size-8" />
        <input
          id="agent-question"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          maxLength={200}
          autoComplete="off"
          placeholder="Ask about Rutwik’s work…"
          className="h-11 min-w-0 flex-1 bg-transparent text-base text-foreground outline-none placeholder:text-muted-foreground"
        />
        <button
          type="submit"
          aria-label="Ask"
          aria-disabled={!canSend}
          className={cn(
            "flex size-10 shrink-0 items-center justify-center rounded-[8px] transition-[background-color,color,scale] duration-150 ease-out active:scale-95 aria-disabled:cursor-not-allowed",
            canSend
              ? "bg-brand text-brand-foreground"
              : "bg-paper-3 text-muted-foreground"
          )}
        >
          <ArrowUpIcon className="size-4.5" aria-hidden />
        </button>
      </div>

      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
        <span>e.g.</span>
        <button
          type="button"
          onClick={() => ask(EXAMPLE)}
          className="min-h-9 text-left text-ink-2 underline decoration-rule-2 underline-offset-4 hover:text-foreground hover:decoration-brand-2"
        >
          {EXAMPLE}
        </button>
        <Popover open={isMoreOpen} onOpenChange={setIsMoreOpen}>
          <PopoverTrigger
            className="flex min-h-9 items-center gap-1 hover:text-foreground"
            type="button"
          >
            More questions
            <ChevronDownIcon className="size-3.5" aria-hidden />
          </PopoverTrigger>
          <PopoverContent align="start" className="w-64 gap-0 p-1">
            {MORE_QUESTIONS.map((question) => (
              <button
                key={question}
                type="button"
                onClick={() => {
                  setIsMoreOpen(false)
                  ask(question)
                }}
                className="rounded-md px-3 py-2 text-left text-sm hover:bg-paper-2"
              >
                {question}
              </button>
            ))}
          </PopoverContent>
        </Popover>
      </div>
    </form>
  )
}

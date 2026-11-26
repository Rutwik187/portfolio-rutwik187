"use client"

import { CodeXmlIcon } from "lucide-react"

import type { XRaySource } from "@/config/x-ray"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { CopyButton } from "@/components/copy-button"

import { XRaySourceReader } from "./x-ray-code-view"

/**
 * X-ray for touch and keyboard: a "View source" button on each section. It
 * opens the same code the lens shows, as selectable, scrollable text that
 * screen readers can read, and returns focus to the button on close.
 */
export function XRaySourceDialog({ source }: { source: XRaySource }) {
  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button
            variant="outline"
            size="sm"
            className="absolute -top-4 left-4 z-31 h-9 rounded-full border-ink bg-background px-3 font-mono text-xs"
          />
        }
      >
        <CodeXmlIcon data-icon="inline-start" />
        View source
      </DialogTrigger>
      <DialogContent className="flex max-h-[calc(100dvh-2rem)] flex-col gap-0 overflow-hidden p-0 sm:max-w-4xl">
        <div className="flex items-start justify-between gap-4 border-b border-rule px-5 py-4 pr-14">
          <div className="min-w-0">
            <DialogTitle className="type-display text-title">
              {`<${source.component} />`}
            </DialogTitle>
            <DialogDescription className="mt-1 truncate font-mono text-xs text-muted-foreground">
              {source.file} · {source.lines} lines
            </DialogDescription>
          </div>
          <CopyButton text={source.code} />
        </div>
        <XRaySourceReader source={source} />
      </DialogContent>
    </Dialog>
  )
}

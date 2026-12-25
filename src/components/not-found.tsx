import Link from "next/link"
import { ArrowRightIcon, Gamepad2Icon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { RutwikMark } from "@/components/rutwik-mark"
import { Sky } from "@/components/sky/sky"

export function NotFound() {
  return (
    <div className="relative isolate grid min-h-svh place-items-center px-4 py-6">
      <Sky />
      <section className="flex max-w-md flex-col items-center gap-6 text-center">
        <RutwikMark className="size-12" blink />

        <div className="space-y-2">
          <h1 className="font-mono text-7xl font-medium tracking-tight">
            4<span className="text-brand">0</span>4
          </h1>
          <p className="text-sm text-muted-foreground">
            <samp className="font-mono">zsh: no such file or directory</samp>
          </p>
        </div>

        <p className="text-balance text-muted-foreground">
          This page got eaten by the snake. Want revenge?
        </p>

        <div className="flex flex-wrap justify-center gap-2">
          <Button
            variant="outline"
            nativeButton={false}
            render={
              <Link href="/">
                Go home
                <ArrowRightIcon />
              </Link>
            }
          />
          <Button
            nativeButton={false}
            render={
              <Link href="/play">
                <Gamepad2Icon />
                Play Snake
              </Link>
            }
          />
        </div>
      </section>
    </div>
  )
}

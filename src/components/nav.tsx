import React from "react"
import type { Route } from "next"
import Link from "next/link"

import type { NavItem } from "@/types/nav"
import { cn } from "@/lib/utils"

export function Nav({
  items,
  activeId,
  className,
  exactMatch = false,
}: {
  items: NavItem<Route>[]
  activeId?: string
  className?: string
  exactMatch?: boolean
}) {
  return (
    <nav
      data-active-id={activeId}
      className={cn("flex items-center gap-5 xl:gap-8", className)}
    >
      {items.map(({ title, href }) => {
        const isActive = exactMatch
          ? activeId === href
          : activeId === href ||
            (href === "/" // Home page
              ? ["/", "/index"].includes(activeId || "")
              : activeId?.startsWith(href))

        return (
          <span key={href} data-part>
            <NavItem href={href} aria-current={isActive ? "page" : undefined}>
              {title}
            </NavItem>
          </span>
        )
      })}
    </nav>
  )
}

export function NavItem({
  className,
  ...props
}: React.ComponentProps<typeof Link>) {
  return (
    <Link
      className={cn(
        // A small sun rises over the section on screen.
        "relative inline-flex h-11 items-center font-medium text-ink after:absolute after:bottom-1 after:left-[calc(50%-0.1875rem)] after:size-1.5 after:scale-0 after:rounded-full after:bg-brand hover:after:scale-100 aria-[current=page]:after:scale-100 motion-safe:after:transition-transform motion-safe:after:duration-300",
        className
      )}
      {...props}
    />
  )
}

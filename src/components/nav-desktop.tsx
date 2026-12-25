"use client"

import type { Route } from "next"

import type { NavItem } from "@/types/nav"
import { useActiveSection } from "@/hooks/use-active-section"
import { Nav } from "@/components/nav"

export function NavDesktop({ items }: { items: NavItem<Route>[] }) {
  const active = useActiveSection(items)
  const primary = items.filter(({ href }) =>
    ["/#work", "/#experience", "/#about"].includes(href)
  )
  return (
    <Nav className="gap-9 max-lg:hidden" items={primary} activeId={active} />
  )
}

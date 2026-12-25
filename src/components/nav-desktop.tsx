"use client"

import type { Route } from "next"

import type { NavItem } from "@/types/nav"
import { useActiveSection } from "@/hooks/use-active-section"
import { Nav } from "@/components/nav"

export function NavDesktop({ items }: { items: NavItem<Route>[] }) {
  const active = useActiveSection(items)
  return <Nav className="max-[72rem]:hidden" items={items} activeId={active} />
}

"use client"

import { useEffect, useState } from "react"
import type { Route } from "next"
import { usePathname } from "next/navigation"

import type { NavItem } from "@/types/nav"
import { Nav } from "@/components/nav"

export function NavDesktop({ items }: { items: NavItem<Route>[] }) {
  const pathname = usePathname()
  const [active, setActive] = useState<string>()

  useEffect(() => {
    if (pathname !== "/") return
    const sections = items.flatMap(({ href }) => {
      const section = document.getElementById(href.split("#")[1])
      return section ? [section] : []
    })
    const visible = new Set<Element>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target)
          else visible.delete(entry.target)
        }
        const current = sections.findLast((section) => visible.has(section))
        setActive(current && `/#${current.id}`)
      },
      { rootMargin: "-18% 0px -55%" }
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [items, pathname])

  return (
    <Nav
      className="max-lg:hidden"
      items={items}
      activeId={pathname === "/" ? active : pathname}
    />
  )
}

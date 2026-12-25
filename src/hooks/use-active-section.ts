import { useEffect, useState } from "react"
import type { Route } from "next"
import { usePathname } from "next/navigation"

import type { NavItem } from "@/types/nav"

export function useActiveSection(items: NavItem<Route>[], enabled = true) {
  const pathname = usePathname()
  const [active, setActive] = useState<string>()

  useEffect(() => {
    if (!enabled || pathname !== "/") return
    const sections = items.flatMap(({ href }) => {
      const id = href.split("#")[1]
      const section = id && document.getElementById(id)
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
      { rootMargin: "-15% 0px -42%" }
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [enabled, items, pathname])

  return pathname === "/" ? active : pathname
}

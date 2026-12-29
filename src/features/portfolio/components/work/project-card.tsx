"use client"

import {
  useEffect,
  useEffectEvent,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from "react"
import { ChevronRightIcon } from "lucide-react"
import {
  motion,
  useInView,
  useMotionTemplate,
  useTransform,
} from "motion/react"

import { useMediaQuery } from "@/hooks/use-media-query"

import { usePointerMotion } from "../use-pointer-motion"
import { useOpenWork } from "./use-open-work"
import styles from "./work.module.css"

export function ProjectCard({
  id,
  title,
  children,
  previews,
}: {
  id: string
  title: string
  children: ReactNode
  previews: { index: number; caption: string; content: ReactNode }[]
}) {
  const touch = useMediaQuery("(any-pointer: coarse), (width < 48rem)")
  const card = useRef<HTMLElement>(null)
  const near = useInView(card, { once: true, margin: "400px 0px" })
  const rail = useRef<HTMLDivElement>(null)
  const [page, setPage] = useState(0)
  const open = useOpenWork()
  const { enabled, x, y } = usePointerMotion()
  const pitch = useTransform(y, [-1, 1], [3, -3])
  const yaw = useTransform(x, [-1, 1], [-5, 5])
  const tilt = useMotionTemplate`perspective(950px) rotateX(${pitch}deg) rotateY(${yaw}deg)`
  const lightX = useTransform(x, [-1, 1], ["-50%", "50%"])
  const lightY = useTransform(y, [-1, 1], ["-50%", "50%"])

  const currentPage = useEffectEvent(() => page)
  useEffect(() => {
    const el = rail.current
    if (!touch || !el) return

    // WebKit can snap to a different image when the card changes width.
    // Keep the selected slide through rotation and grid/list switches.
    let width = 0
    const resize = new ResizeObserver(() => {
      if (width === el.clientWidth) return
      width = el.clientWidth
      el.scrollTo({ left: currentPage() * width, behavior: "instant" })
    })
    function onScroll() {
      if (!width || el?.clientWidth !== width) return
      const index = Math.round(el.scrollLeft / width)
      setPage(Math.max(0, Math.min(previews.length - 1, index)))
    }
    resize.observe(el)
    el.addEventListener("scroll", onScroll)
    return () => {
      resize.disconnect()
      el.removeEventListener("scroll", onScroll)
    }
  }, [touch, previews.length])

  function followPointer(event: PointerEvent<HTMLElement>) {
    if (event.pointerType === "touch") return

    const bounds = event.currentTarget.getBoundingClientRect()
    x.set(((event.clientX - bounds.left) / bounds.width) * 2 - 1)
    y.set(((event.clientY - bounds.top) / bounds.height) * 2 - 1)
  }

  function reset() {
    x.set(0)
    y.set(0)
  }

  function next() {
    const el = rail.current
    if (el)
      el.scrollTo({ left: ((page + 1) % previews.length) * el.clientWidth })
  }

  return (
    <article
      ref={card}
      className={styles.card}
      data-project={id}
      id={`case-${id}`}
      aria-label={title}
      onPointerMove={enabled && !touch ? followPointer : undefined}
      onPointerLeave={reset}
      onPointerCancel={reset}
    >
      {children}
      <div className={styles.stage}>
        <motion.div
          aria-hidden
          className={styles.light}
          style={{ x: lightX, y: lightY }}
        />
        {touch ? (
          <>
            <div ref={rail} className={styles.rail}>
              {previews.map(({ index, caption, content }, slide) => (
                <div key={index} className={styles.slide}>
                  <div className={styles.art} aria-hidden>
                    {(slide === 0 || near) && content}
                  </div>
                  <button
                    type="button"
                    aria-label={`Open ${title} – ${caption}`}
                    aria-haspopup="dialog"
                    onClick={() => open(id, "preview", index)}
                  />
                </div>
              ))}
            </div>
            {previews.length > 1 && (
              <button
                className={styles.pager}
                type="button"
                onClick={next}
                aria-label={`Next preview for ${title}, ${page + 1} of ${previews.length}`}
              >
                <span aria-hidden>
                  {previews.map(({ index }, i) => (
                    <i key={index} data-active={page === i} />
                  ))}
                  <ChevronRightIcon />
                </span>
              </button>
            )}
          </>
        ) : (
          <motion.div
            aria-hidden
            className={styles.art}
            style={{ transform: enabled ? tilt : "none" }}
          >
            {previews[0].content}
          </motion.div>
        )}
      </div>
    </article>
  )
}

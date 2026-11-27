"use client"

import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react"
import Image, { getImageProps } from "next/image"
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  FingerprintIcon,
  LaptopIcon,
  MousePointer2Icon,
  SmartphoneIcon,
} from "lucide-react"
import { motion, type MotionValue } from "motion/react"

import type { DemoFlow, DemoFrame } from "../../types/work"
import styles from "./case-devices.module.css"

const pendingImages = new Map<string, Promise<void>>()

function imageSizes(frame: DemoFrame, phone: boolean) {
  if (phone) {
    return "(min-width: 160rem) 245px, (min-width: 120rem) 210px, (min-width: 90rem) 160px, (min-width: 48rem) 13vw, 22vw"
  }
  const zoom = frame.view?.zoom ?? 1
  const fixed = (width: number) => `${Math.ceil(width * zoom)}px`
  const fluid = (width: number, inset: number) =>
    `calc(${Math.ceil(width * zoom)}vw - ${Math.round(inset * zoom)}px)`
  return [
    `(min-width: 160rem) ${fixed(765)}`,
    `(min-width: 120rem) ${fixed(625)}`,
    `(min-width: 90rem) ${fixed(476)}`,
    `(min-width: 64rem) ${fluid(40, 87)}`,
    `(min-width: 48rem) ${fluid(40, 58)}`,
    `(min-width: 40rem) ${fluid(67, 71)}`,
    fluid(67, 54),
  ].join(", ")
}

function warmFrame(frame: DemoFrame, phone: boolean) {
  const sizes = imageSizes(frame, phone)
  const key = `${frame.src.src}:${sizes}`
  const pending = pendingImages.get(key)
  if (pending) return pending

  const { props } = getImageProps({ src: frame.src, alt: "", sizes })
  const ready = new Promise<void>((resolve) => {
    const image = new window.Image()
    image.onload = () => resolve()
    image.onerror = () => {
      pendingImages.delete(key)
      resolve()
    }
    image.sizes = sizes
    image.srcset = props.srcSet ?? ""
    image.src = props.src
  })
  pendingImages.set(key, ready)
  return ready
}

export function DeviceDemo({
  flow,
  tiltX,
  tiltY,
  play,
  reduceMotion,
}: {
  flow: DemoFlow
  tiltX: MotionValue<number>
  tiltY: MotionValue<number>
  play: boolean
  reduceMotion: boolean
}) {
  const [position, setPosition] = useState({ index: 0, changes: 0 })
  const [demo, setDemo] = useState<{
    step: number
    click: boolean
  } | null>(null)
  const viewport = useRef<HTMLDivElement>(null)
  const capture = useRef<HTMLDivElement>(null)
  const request = useRef(0)
  const picker = useRef<HTMLDetailsElement>(null)
  const pickerLabel = useRef<HTMLElement>(null)
  const viewportId = useId()
  const gesture = useRef<{
    id: number
    x: number
    y: number
    scroll: number
    dragging: boolean
  } | null>(null)
  const suppressClick = useRef(false)
  const { frames } = flow
  const frame = frames[position.index]
  const isPhone = flow.device === "phone"
  const deviceName = isPhone ? "Phone" : "Laptop"
  const DeviceIcon = isPhone ? SmartphoneIcon : LaptopIcon
  const CursorIcon = isPhone ? FingerprintIcon : MousePointer2Icon
  const indexOffset = (offset: number) =>
    (position.index + offset + frames.length) % frames.length
  const zoom = frame.view?.zoom ?? 1
  const align =
    frame.view?.align === "right" ? 1 : frame.view?.align === "left" ? 0 : 0.5

  const navigate = useCallback(
    async (index: number, stillPlaying?: () => boolean) => {
      const selection = ++request.current
      await warmFrame(frames[index], isPhone)
      if (request.current !== selection || (stillPlaying && !stillPlaying()))
        return
      setPosition((current) =>
        index === current.index
          ? current
          : { index, changes: current.changes + 1 }
      )
    },
    [frames, isPhone]
  )

  useLayoutEffect(() => {
    const element = viewport.current
    if (element) {
      element.scrollTop =
        (element.scrollHeight - element.clientHeight) *
        (frame.view?.scroll ?? 0)
    }
  }, [frame, position.changes])

  useEffect(() => {
    if (!play) return
    let active = true
    const next = (position.index + 1) % frames.length
    const hotspot = frame.hotspots.find(
      (item) => item.target === frames[next].id
    )
    const lead = position.changes === 0 ? (isPhone ? 2500 : 1550) : 1800
    const timers = [
      window.setTimeout(() => warmFrame(frames[next], isPhone), lead - 800),
      window.setTimeout(() => {
        if (!hotspot) return
        const element = viewport.current
        if (element && capture.current) {
          const target = (capture.current.offsetHeight * hotspot.y) / 100
          if (
            target > element.scrollTop + element.clientHeight - 15 ||
            target < element.scrollTop + 15
          ) {
            element.scrollTo({
              top: target - element.clientHeight * 0.68,
              behavior: "smooth",
            })
          }
        }
        setDemo({ step: position.changes, click: false })
      }, lead),
      window.setTimeout(() => {
        if (hotspot) setDemo({ step: position.changes, click: true })
      }, lead + 620),
      window.setTimeout(() => navigate(next, () => active), lead + 1010),
    ]
    return () => {
      active = false
      timers.forEach(window.clearTimeout)
    }
  }, [frame, frames, isPhone, navigate, play, position])

  const nextFrame = frames[indexOffset(1)]
  const demoTarget = frame.hotspots.find((item) => item.target === nextFrame.id)
  const pointer =
    play && demo?.step === position.changes && demoTarget ? demo : null

  const screenContent = (
    <>
      {!isPhone && (
        <div className={styles.browserBar}>
          <span aria-hidden className={styles.browserDots}>
            <i />
            <i />
            <i />
          </span>
          <span className={styles.address}>
            {flow.host}
            {frame.id === "home" ? "/" : `/${frame.id}`}
          </span>
        </div>
      )}
      <div
        ref={viewport}
        role="tabpanel"
        id={viewportId}
        aria-label={`${deviceName} screen: ${frame.caption}`}
        tabIndex={0}
        className={styles.viewport}
        data-screen={frame.id}
        onPointerDown={(event) => {
          if (!event.isPrimary || event.button !== 0) return
          suppressClick.current = false
          gesture.current = {
            id: event.pointerId,
            x: event.clientX,
            y: event.clientY,
            scroll: event.currentTarget.scrollTop,
            dragging: false,
          }
        }}
        onPointerMove={(event) => {
          const start = gesture.current
          if (
            event.pointerType !== "mouse" ||
            event.buttons !== 1 ||
            !start ||
            start.id !== event.pointerId
          )
            return
          const delta = event.clientY - start.y
          if (!start.dragging && Math.abs(delta) < 6) return
          if (!start.dragging)
            event.currentTarget.setPointerCapture(event.pointerId)
          start.dragging = true
          suppressClick.current = true
          event.currentTarget.scrollTop = start.scroll - delta
        }}
        onPointerUp={(event) => {
          const start = gesture.current
          gesture.current = null
          if (
            !start ||
            start.id !== event.pointerId ||
            event.pointerType === "mouse"
          )
            return
          const dx = event.clientX - start.x
          const dy = event.clientY - start.y
          if (Math.abs(dx) < 32 || Math.abs(dx) < Math.abs(dy) * 1.3) return
          suppressClick.current = true
          navigate(indexOffset(dx < 0 ? 1 : -1))
        }}
        onPointerCancel={() => {
          gesture.current = null
        }}
        onPointerLeave={() => {
          if (!gesture.current?.dragging) gesture.current = null
        }}
        onClickCapture={(event) => {
          if (!suppressClick.current || event.detail === 0) return
          event.preventDefault()
          event.stopPropagation()
        }}
      >
        <motion.div
          key={position.changes}
          ref={capture}
          className={styles.capture}
          style={{
            width: `${zoom * 100}%`,
            marginLeft: `${(1 - zoom) * align * 100}%`,
          }}
          initial={
            position.changes === 0 || reduceMotion
              ? false
              : { opacity: 0.35, y: 3 }
          }
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
        >
          <Image
            src={frame.src}
            alt={frame.caption}
            sizes={imageSizes(frame, isPhone)}
            loading={position.changes === 0 ? "lazy" : "eager"}
            placeholder="blur"
            draggable={false}
            className="pointer-events-none block h-auto w-full select-none"
          />
          {frame.hotspots.map((spot) => {
            const target = frames.findIndex((item) => item.id === spot.target)
            return (
              <button
                key={spot.label}
                type="button"
                aria-label={spot.label}
                title={spot.label}
                className={styles.hotspot}
                style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                onPointerEnter={() => warmFrame(frames[target], isPhone)}
                onFocus={() => warmFrame(frames[target], isPhone)}
                onClick={() => {
                  viewport.current?.focus({ preventScroll: true })
                  navigate(target)
                }}
              />
            )
          })}
          {pointer && demoTarget && (
            <motion.span
              aria-hidden
              className={styles.cursor}
              style={{ left: `${demoTarget.x}%`, top: `${demoTarget.y}%` }}
              initial={{
                x: isPhone ? -17 : -32,
                y: isPhone ? -18 : -28,
                opacity: 0,
              }}
              animate={{ x: 0, y: 0, opacity: 1 }}
              transition={{ duration: 0.57, ease: [0.2, 0, 0, 1] }}
            >
              <CursorIcon className={isPhone ? styles.finger : styles.arrow} />
              {pointer.click && (
                <motion.i
                  data-demo-ripple
                  className={styles.ripple}
                  initial={{ scale: 0.4, opacity: 1 }}
                  animate={{ scale: 2.3, opacity: 0 }}
                  transition={{ duration: 0.39, ease: "easeOut" }}
                />
              )}
            </motion.span>
          )}
        </motion.div>
      </div>
    </>
  )

  return (
    <>
      <div className={styles.hardware} data-device={flow.device}>
        <motion.div
          className={styles.tilt}
          style={reduceMotion ? undefined : { rotateX: tiltX, rotateY: tiltY }}
        >
          {isPhone ? (
            <div className={styles.phone}>
              <div className={styles.phoneSide} aria-hidden />
              <div className={styles.phoneFace}>
                <div className={styles.island} aria-hidden />
                <div className={styles.phoneScreen}>{screenContent}</div>
              </div>
            </div>
          ) : (
            <div className={styles.laptop}>
              <div className={styles.lid} data-laptop-lid>
                <span className={styles.camera} aria-hidden />
                <div className={styles.laptopScreen}>{screenContent}</div>
              </div>
              <div className={styles.base} aria-hidden>
                <div className={styles.deck}>
                  <i />
                  <b />
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>

      <div
        className={styles.controls}
        role="group"
        aria-label={`${deviceName} demo controls`}
      >
        <DeviceIcon
          className="ml-2 size-3.5 shrink-0 text-brand-strong"
          aria-hidden
        />
        <details
          ref={picker}
          className={styles.picker}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget))
              event.currentTarget.open = false
          }}
          onKeyDown={(event) => {
            if (event.key !== "Escape" || !picker.current?.open) return
            event.stopPropagation()
            picker.current.open = false
            pickerLabel.current?.focus()
          }}
        >
          <summary
            ref={pickerLabel}
            className={styles.pickerLabel}
            title={`Choose a ${deviceName.toLowerCase()} screen`}
          >
            <span className="sr-only">{deviceName} screens: </span>
            <span aria-live={play ? "off" : "polite"}>{frame.caption}</span>
          </summary>
          <div
            role="tablist"
            aria-label={`${deviceName} screens`}
            aria-orientation="vertical"
            className={styles.screenTabs}
            onKeyDown={(event) => {
              const tabs = Array.from(
                event.currentTarget.querySelectorAll("button")
              )
              const index = tabs.indexOf(event.target as HTMLButtonElement)
              if (index < 0) return
              const target = {
                ArrowDown: (index + 1) % tabs.length,
                ArrowUp: (index - 1 + tabs.length) % tabs.length,
                Home: 0,
                End: tabs.length - 1,
              }[event.key]
              if (target === undefined) return
              event.preventDefault()
              tabs[target].focus()
              navigate(target)
            }}
          >
            {frames.map((item, index) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-controls={viewportId}
                aria-selected={index === position.index}
                tabIndex={index === position.index ? 0 : -1}
                className={styles.screenTab}
                onPointerEnter={() => warmFrame(item, isPhone)}
                onFocus={() => warmFrame(item, isPhone)}
                onClick={() => {
                  if (picker.current) picker.current.open = false
                  pickerLabel.current?.focus()
                  navigate(index)
                }}
              >
                {item.caption}
              </button>
            ))}
          </div>
        </details>
        {[-1, 1].map((offset) => {
          const target = indexOffset(offset)
          const Icon = offset < 0 ? ChevronLeftIcon : ChevronRightIcon
          return (
            <button
              key={offset}
              type="button"
              className={styles.stepButton}
              onPointerEnter={() => warmFrame(frames[target], isPhone)}
              onFocus={() => warmFrame(frames[target], isPhone)}
              onClick={() => navigate(target)}
              aria-label={`${deviceName} ${offset < 0 ? "previous" : "next"} screen: ${frames[target].caption}`}
            >
              <Icon className="size-3.5" aria-hidden />
            </button>
          )
        })}
      </div>
    </>
  )
}

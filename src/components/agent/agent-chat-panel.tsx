"use client"

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type RefObject,
} from "react"
import {
  ArrowDownIcon,
  ArrowUpRightIcon,
  ChartNoAxesColumnIncreasingIcon,
  ChevronDownIcon,
  CornerDownRightIcon,
  HandshakeIcon,
  Maximize2Icon,
  Minimize2Icon,
  RotateCcwIcon,
  SmartphoneIcon,
  SparklesIcon,
  SquareIcon,
  SquarePenIcon,
} from "lucide-react"
import { motion } from "motion/react"

import { cn } from "@/lib/utils"
import { USER } from "@/features/portfolio/data/user"

import styles from "./agent-chat-panel.module.css"
import { AgentMark, SPRING } from "./agent-mark"
import { STARTER_QUESTIONS } from "./agent-questions"
import { AgentReplyView } from "./agent-reply"
import {
  QUESTION_LIMIT,
  type AgentMessage,
  type AgentReply,
} from "./agent-state"
import { SendPlane } from "./send-plane"

const STARTERS = [
  { icon: SparklesIcon, text: STARTER_QUESTIONS.ai },
  { icon: SmartphoneIcon, text: STARTER_QUESTIONS.mobile },
  { icon: HandshakeIcon, text: STARTER_QUESTIONS.availability },
  {
    icon: ChartNoAxesColumnIncreasingIcon,
    text: STARTER_QUESTIONS.github,
  },
]

/** Offered after a reply when the model did not suggest any follow-ups. */
const FALLBACK_FOLLOW_UPS = [
  "Show me his AI work",
  "What has he built for clients?",
  "Is he available?",
  "Does he know Python?",
  "Show me the code",
]

function useChatViewport() {
  const panelRef = useRef<HTMLElement>(null)
  // Mobile Safari can pan the visual viewport when the keyboard opens.
  // A fixed bottom offset alone would put the send button behind it.
  useLayoutEffect(() => {
    const viewport = window.visualViewport
    const panel = panelRef.current
    if (!panel || !viewport) return
    const fit = () => {
      if (viewport.scale !== 1) return
      const covered = window.innerHeight - viewport.height - viewport.offsetTop
      panel.style.setProperty("--pan", viewport.offsetTop + "px")
      panel.style.setProperty("--keyboard", Math.max(0, covered) + "px")
      panel.style.setProperty("--viewport-height", viewport.height + "px")
      panel.toggleAttribute("data-short", viewport.height < 510)
    }
    fit()
    viewport.addEventListener("resize", fit)
    viewport.addEventListener("scroll", fit)
    return () => {
      viewport.removeEventListener("resize", fit)
      viewport.removeEventListener("scroll", fit)
    }
  }, [])

  return panelRef
}

export function AgentChatPanel({
  messages,
  draft,
  onDraftChange,
  focusRequest,
  expanded,
  onExpand,
  onAsk,
  onStop,
  onNewChat,
  onClose,
  onRevisit,
}: {
  messages: AgentMessage[]
  draft: string
  onDraftChange: (draft: string) => void
  /** Changes when the composer should take focus. */
  focusRequest: number
  expanded: boolean
  onExpand: () => void
  onAsk: (question: string) => void
  onStop: () => void
  onNewChat: () => void
  onClose: () => void
  /** Takes the visitor back to something the agent showed them. */
  onRevisit: (target: string) => void
}) {
  const panelRef = useChatViewport()
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const [scrolledBack, setScrolledBack] = useState(false)
  const hasMessages = messages.length > 0
  const listRef = useRef<HTMLDivElement>(null)
  const isPinnedRef = useRef(true)

  const latest = messages.findLast(
    (message): message is AgentReply => message.role === "agent"
  )
  const isBusy = latest?.status === "thinking" || latest?.status === "working"
  const lastQuestion = messages.findLast((message) => message.role === "user")

  // Keep the newest turn visible through streaming, resizing and line wraps.
  // Leave the reader's place alone when they scroll back through history.
  useLayoutEffect(() => {
    const list = listRef.current
    if (!list || !hasMessages) return
    const follow = () => {
      if (isPinnedRef.current) list.scrollTop = list.scrollHeight
      else if (list.scrollHeight - list.scrollTop - list.clientHeight < 48) {
        isPinnedRef.current = true
        setScrolledBack(false)
      }
    }
    const observer = new ResizeObserver(follow)
    observer.observe(list)
    if (list.firstElementChild) observer.observe(list.firstElementChild)
    return () => observer.disconnect()
  }, [hasMessages])

  useLayoutEffect(() => {
    const list = listRef.current
    if (!list) return
    isPinnedRef.current = true
    list.scrollTop = lastQuestion ? list.scrollHeight : 0
  }, [lastQuestion])

  const ask = (question: string) => {
    const text = question.trim()
    if (!text) return
    isPinnedRef.current = true
    setScrolledBack(false)
    if (window.matchMedia("(pointer: coarse)").matches) inputRef.current?.blur()
    else inputRef.current?.focus({ preventScroll: true })
    onAsk(text)
  }

  const followUps =
    latest?.status === "done" ? pickFollowUps(latest, messages) : []

  return (
    <motion.section
      ref={panelRef}
      data-agent="chat"
      data-expanded={hasMessages && expanded}
      aria-label={`Chat with ${USER.firstName}'s agent`}
      initial={{ opacity: 0, y: 16, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 16, scale: 0.97 }}
      transition={SPRING}
      style={{ transformOrigin: "bottom right" }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && !event.nativeEvent.isComposing) {
          event.stopPropagation()
          onClose()
        }
      }}
      className={cn(styles.panel, hasMessages && styles.thread)}
    >
      <div aria-hidden className={styles.sky} />
      <header className={styles.header}>
        {hasMessages ? (
          <AgentMark className="size-9" isBusy={isBusy} />
        ) : (
          <SparklesIcon className="size-5 text-brand-strong" aria-hidden />
        )}
        <h2>{USER.firstName}’s AI</h2>
        <div className="flex shrink-0">
          {hasMessages && (
            <>
              <HeaderButton
                label="Start a new chat"
                onClick={() => {
                  setScrolledBack(false)
                  isPinnedRef.current = true
                  onNewChat()
                }}
              >
                <SquarePenIcon />
              </HeaderButton>
              <HeaderButton
                className={styles.expand}
                label={expanded ? "Restore chat size" : "Expand chat"}
                onClick={onExpand}
              >
                {expanded ? <Minimize2Icon /> : <Maximize2Icon />}
              </HeaderButton>
            </>
          )}
          <HeaderButton label="Minimise the chat" onClick={onClose}>
            <ChevronDownIcon />
          </HeaderButton>
        </div>
      </header>

      <div
        ref={listRef}
        role="log"
        tabIndex={0}
        aria-label="Conversation"
        aria-live="polite"
        aria-busy={isBusy}
        onScroll={(event) => {
          if (!hasMessages) return
          const list = event.currentTarget
          const below = list.scrollHeight - list.scrollTop - list.clientHeight
          isPinnedRef.current = below < 48
          setScrolledBack(!isPinnedRef.current)
        }}
        className={cn(styles.log, "scrollbar-thin")}
      >
        {!hasMessages ? (
          <Welcome onAsk={ask} />
        ) : (
          <div>
            <ol className="space-y-5">
              {messages.map((message) => (
                <motion.li
                  key={message.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  {message.role === "user" ? (
                    <div className="flex justify-end pl-8">
                      <p className="rounded-[1.125rem] rounded-br-[0.3rem] bg-ink/7.5 px-4 py-2.5 text-[0.9375rem]/6 wrap-anywhere whitespace-pre-wrap">
                        {message.text}
                      </p>
                    </div>
                  ) : (
                    <AgentReplyView reply={message} onRevisit={onRevisit} />
                  )}
                </motion.li>
              ))}
            </ol>
            {latest?.status === "stopped" && lastQuestion && (
              <button
                type="button"
                className="ml-7 flex min-h-11 items-center gap-2 text-sm font-medium text-brand-strong hover:underline"
                onClick={() => ask(lastQuestion.text)}
              >
                <RotateCcwIcon className="size-4" aria-hidden /> Try again
              </button>
            )}
            {followUps.length > 0 && (
              <ul
                aria-label="Suggested questions"
                className="mt-1 ml-7 border-t border-rule pt-1"
              >
                {followUps.map((question) => (
                  <li key={question}>
                    <button
                      type="button"
                      onClick={() => ask(question)}
                      className="flex min-h-10 w-full items-center gap-2 py-1.5 text-left text-sm wrap-anywhere text-ink-2 hover:text-brand-strong pointer-coarse:min-h-11"
                    >
                      <CornerDownRightIcon
                        aria-hidden
                        className="size-4 shrink-0 text-brand-strong"
                      />
                      {question}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      <div className="relative">
        {scrolledBack && (
          <button
            type="button"
            className="absolute bottom-full left-1/2 z-10 mb-1 flex min-h-10 -translate-x-1/2 items-center gap-1.5 rounded-full border bg-ink px-4 text-sm font-medium text-paper shadow-md"
            onClick={() => {
              const list = listRef.current
              if (list) list.scrollTop = list.scrollHeight
              list?.focus({ preventScroll: true })
            }}
          >
            <ArrowDownIcon aria-hidden className="size-4" /> Latest
          </button>
        )}
        <Composer
          inputRef={inputRef}
          draft={draft}
          onDraftChange={onDraftChange}
          focusRequest={focusRequest}
          isBusy={isBusy}
          lastQuestion={lastQuestion?.role === "user" ? lastQuestion.text : ""}
          hasMessages={hasMessages}
          onSubmit={() => {
            ask(draft)
            onDraftChange("")
          }}
          onStop={onStop}
        />
      </div>
    </motion.section>
  )
}

function Welcome({ onAsk }: { onAsk: (question: string) => void }) {
  return (
    <>
      <div className={styles.intro}>
        <h3>
          What can I<br />
          show you<span>?</span>
        </h3>
        <div className={styles.illustration} aria-hidden>
          <svg viewBox="0 0 210 135" fill="none">
            <path
              d="M156 36Q198 20 194 33Q190 45 151 64M64 90Q5 111 20 90Q30 78 60 64"
              stroke="currentColor"
              strokeWidth="1.1"
            />
            <path
              d="M182 16Q182 28 194 28Q182 28 182 40Q182 28 170 28ZM26 47Q26 56 35 56Q26 56 26 65Q26 56 17 56Z"
              fill="currentColor"
            />
            <path
              d="M153 89Q166 69 176 86M155 99Q172 79 187 92"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
            <circle cx="35" cy="98" r="3" fill="currentColor" />
            <circle cx="55" cy="24" r="1.7" fill="currentColor" />
          </svg>
          <AgentMark className={styles.puppy} />
        </div>
      </div>
      <ul className={styles.starters} aria-label="Example questions">
        {STARTERS.map(({ icon: Icon, text }) => (
          <li key={text}>
            <button type="button" onClick={() => onAsk(text)}>
              <Icon aria-hidden />
              {text}
              <ArrowUpRightIcon aria-hidden />
            </button>
          </li>
        ))}
      </ul>
    </>
  )
}

function Composer({
  inputRef,
  draft,
  onDraftChange,
  focusRequest,
  isBusy,
  lastQuestion,
  hasMessages,
  onSubmit,
  onStop,
}: {
  draft: string
  onDraftChange: (draft: string) => void
  focusRequest: number
  isBusy: boolean
  lastQuestion: string
  hasMessages: boolean
  inputRef: RefObject<HTMLTextAreaElement | null>
  onSubmit: () => void
  onStop: () => void
}) {
  const canSend = draft.trim().length > 0
  // While the agent works, the button stops it, unless there is a new question.
  const showStop = isBusy && !canSend

  useEffect(() => {
    if (document.activeElement?.matches("#contact input, #contact textarea"))
      return
    if (focusRequest > 0 || window.matchMedia("(pointer: fine)").matches) {
      inputRef.current?.focus({ preventScroll: true })
    }
  }, [focusRequest, inputRef])

  useLayoutEffect(() => {
    const input = inputRef.current
    if (!input || CSS.supports("field-sizing: content")) return
    input.style.height = "auto"
    input.style.height = input.scrollHeight + "px"
  }, [draft, inputRef])

  return (
    <form
      data-agent="composer"
      className={styles.composer}
      onSubmit={(event) => {
        event.preventDefault()
        if (canSend) onSubmit()
      }}
    >
      <div className={styles.field}>
        <label htmlFor="agent-chat-input" className="sr-only">
          Your question
        </label>
        <textarea
          ref={inputRef}
          id="agent-chat-input"
          rows={1}
          value={draft}
          maxLength={QUESTION_LIMIT}
          onChange={(event) => onDraftChange(event.target.value)}
          onKeyDown={(event) => {
            if (
              event.nativeEvent.isComposing ||
              event.nativeEvent.keyCode === 229
            )
              return
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault()
              event.currentTarget.form?.requestSubmit()
            } else if (event.key === "ArrowUp" && !draft && lastQuestion) {
              event.preventDefault()
              onDraftChange(lastQuestion)
            }
          }}
          placeholder={hasMessages ? "Ask a follow-up…" : "Ask about Rutwik…"}
          enterKeyHint="send"
          autoComplete="off"
        />
        {showStop ? (
          <button
            key="stop"
            type="button"
            onClick={onStop}
            aria-label="Stop the agent"
            className={styles.send}
          >
            <SquareIcon className="size-4 fill-current" aria-hidden />
          </button>
        ) : (
          <button
            key="send"
            type="submit"
            disabled={!canSend}
            aria-label="Send"
            className={styles.send}
          >
            <SendPlane className="size-5" />
          </button>
        )}
      </div>
      <p className={styles.footnote}>
        Based on {USER.firstName}’s portfolio
        {draft.length > QUESTION_LIMIT - 40 && (
          <span className="shrink-0 font-mono tabular-nums">
            {draft.length}/{QUESTION_LIMIT}
          </span>
        )}
      </p>
    </form>
  )
}

function HeaderButton({
  label,
  onClick,
  children,
  className,
}: {
  label: string
  onClick: () => void
  children: React.ReactNode
  className?: string
}) {
  return (
    <button
      className={className}
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
    >
      {children}
    </button>
  )
}

/** The model's follow-ups, or a few starters the visitor has not asked yet. */
function pickFollowUps(reply: AgentReply, messages: AgentMessage[]) {
  const asked = new Set(
    messages
      .filter((message) => message.role === "user")
      .map((message) => message.text.toLowerCase())
  )
  const options = new Set(
    reply.followUps.length > 0 ? reply.followUps : FALLBACK_FOLLOW_UPS
  )
  return [...options]
    .filter((question) => !asked.has(question.toLowerCase()))
    .slice(0, 2)
}

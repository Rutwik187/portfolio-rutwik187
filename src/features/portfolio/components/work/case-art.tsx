import Image from "next/image"

import { SunOrMoon } from "@/components/daylight/sun"

import type { Work } from "../../types/work"
import styles from "./case-page.module.css"

const FIRST = { loading: "eager", fetchPriority: "high" } as const

/**
 * The picture of a project at the size of the page, with the sun behind it:
 * phones for an app, covers for the magazine, a screen for everything else.
 */
export function CaseArt({ work }: { work: Work }) {
  const shot =
    work.shots.find(({ src }) => src === work.cover?.src) ?? work.shots[0]
  const phones = work.shots.filter(({ device }) => device === "phone")

  if (work.cover?.kind === "magazines") {
    return (
      <div className={styles.art} data-art="covers">
        <SunOrMoon className={styles.sun} />
        <div className={styles.covers} role="img" aria-label={shot.alt}>
          {["left", "middle", "right"].map((side, i) => (
            <div key={side}>
              <Image
                src={shot.src}
                alt=""
                sizes="130vw"
                {...(i === 0 && FIRST)}
              />
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (shot.device === "phone") {
    return (
      <div className={styles.art} data-art="phones">
        <SunOrMoon className={styles.sun} />
        <div className={styles.phones}>
          {phones.slice(0, 5).map(({ src, alt }, i) => (
            <div key={src.src}>
              <Image
                src={src}
                alt={alt}
                sizes="(width < 48rem) 30vw, 18vw"
                {...(i < 2 && FIRST)}
              />
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className={styles.art} data-art="screen">
      <SunOrMoon className={styles.sun} />
      <div className={styles.window}>
        <Image
          src={shot.src}
          alt={shot.alt}
          sizes="94vw"
          placeholder="blur"
          {...FIRST}
        />
      </div>
      {phones[0] && (
        <div className={styles.phone}>
          <Image
            src={phones[0].src}
            alt={phones[0].alt}
            sizes="(width < 48rem) 24vw, 16vw"
          />
        </div>
      )}
    </div>
  )
}

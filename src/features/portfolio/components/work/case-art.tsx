import Image from "next/image"

import type { Work } from "../../types/work"
import styles from "./case-page.module.css"

/**
 * The picture of a project at the size of the page: five phones for an app,
 * magazine covers for the magazine, and the real screen for everything else.
 */
export function CaseArt({
  work,
  preload = false,
}: {
  work: Work
  /** Set on the opening poster, where this is the largest picture. */
  preload?: boolean
}) {
  const shot =
    work.shots.find(({ src }) => src === work.cover?.src) ?? work.shots[0]
  const phones = work.shots.filter(({ device }) => device === "phone")

  if (work.cover?.kind === "magazines") {
    return (
      <div className={styles.art} data-art="covers">
        <div className={styles.covers} role="img" aria-label={shot.alt}>
          {["left", "middle", "right"].map((side, i) => (
            <div key={side}>
              <Image
                src={shot.src}
                alt=""
                sizes="(width < 48rem) 230vw, 128vw"
                preload={preload && i === 0}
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
        <div className={styles.phones}>
          {phones.slice(0, 5).map(({ src, alt }, i) => (
            <div key={src.src}>
              <Image
                src={src}
                alt={alt}
                sizes="(width < 48rem) 33vw, 18vw"
                preload={preload && i < 2}
              />
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className={styles.art} data-art="screen">
      <div className={styles.window}>
        <Image
          src={shot.src}
          alt={shot.alt}
          sizes="(width < 48rem) 128vw, 88vw"
          placeholder="blur"
          preload={preload}
        />
      </div>
      {phones[0] && (
        <div className={styles.phone}>
          <Image
            src={phones[0].src}
            alt={phones[0].alt}
            sizes="(width < 48rem) 30vw, 18vw"
          />
        </div>
      )}
    </div>
  )
}

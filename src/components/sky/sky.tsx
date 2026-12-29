import valley from "@/assets/landscapes/valley.webp"

import cirrus from "./cirrus.svg"
import styles from "./sky.module.css"
import stars from "./stars.svg"

// The small points are a static texture. Only the brightest stars in the
// margins change in brightness, so the sky never needs a render loop.
export function Sky() {
  return (
    <div className={styles.sky} aria-hidden>
      <link
        rel="preload"
        as="image"
        href={stars.src}
        fetchPriority="high"
        media="(prefers-color-scheme: dark)"
      />
      <link
        rel="preload"
        as="image"
        href={cirrus.src}
        fetchPriority="high"
        media="(prefers-color-scheme: light)"
      />
      <link
        rel="preload"
        as="image"
        href={valley.src}
        fetchPriority="high"
        media="(width >= 48rem) and (prefers-color-scheme: dark)"
      />
      <div className={styles.horizon}>
        <i className={styles.glint} />
        <i className={styles.glint} />
        <i className={styles.glint} />
      </div>
      <div className={styles.margins}>
        {Array.from({ length: 18 }, (_, i) => (
          <i key={i} className={styles.glint} />
        ))}
      </div>
    </div>
  )
}

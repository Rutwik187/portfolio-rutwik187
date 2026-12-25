import styles from "./sky.module.css"

// The small points are a static texture. Only the brightest stars in the
// margins change in brightness, so the sky never needs a render loop.
export function Sky() {
  return (
    <div className={styles.sky} aria-hidden>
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

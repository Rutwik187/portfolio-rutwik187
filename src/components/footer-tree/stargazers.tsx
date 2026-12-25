// The two figures stand on the near edge of the blue ring. Their scale
// follows the stage height, just like the camera's vertical field of view.
import styles from "./footer-tree.module.css"

export function Stargazers() {
  return (
    <svg viewBox="-164 -44 198 120" aria-hidden className={styles.figures}>
      <defs>
        <linearGradient id="tree-shadow" x1="1" y1="0" x2="0" y2="0">
          <stop stopColor="#020307" stopOpacity=".9" />
          <stop offset="1" stopColor="#020307" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        fill="url(#tree-shadow)"
        d="M-6 -1h4l-29 16L1 0h5L-42 28 -139 76h-26L-50 23Z M9 1h12L-38 36 -70 40Z"
      />
      <g
        fill="#090b12"
        stroke="#99a6bd"
        strokeWidth=".45"
        strokeLinejoin="round"
      >
        <path d="M-6 0l1-3-1-16q-2 1-2-2l1-9 4-4-1-4 1-3 4-1 3 2-.4 4-1.6 2 5 3 1.5 11-2 1-1-6-1 9L5 0H1L0-14-2 0Z" />
        <path d="M8 0q-3-3-2-5 1 3 4 2l2-4 1-6-1-4 3 2 3-.5 2-2.5v5l2 2-3 2 1 7 2 2Z" />
      </g>
    </svg>
  )
}

import Image from "next/image"
import mailDog from "@/assets/mail-dog.webp"

import styles from "./postcard.module.css"

export function Postage() {
  return (
    <div aria-hidden className={styles.postage}>
      <div className={styles.stamp}>
        <div>
          <span>INDIA</span>
          <Image src={mailDog} alt="" unoptimized />
        </div>
      </div>
      <svg
        viewBox="0 0 124 76"
        className={styles.postmark}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M1 26C16 16 32 38 50 26M1 34C16 24 32 46 50 34M1 42C16 32 32 54 50 42M1 50C16 40 32 62 50 50" />
        <circle cx="86" cy="38" r="35" />
        <circle cx="86" cy="38" r="31" strokeWidth="0.8" />
        <path d="M59 28H113M59 48H113" />
        <g
          stroke="none"
          fill="currentColor"
          textAnchor="middle"
          fontSize="10"
          fontWeight="650"
          letterSpacing="1.5"
        >
          <text x="86" y="23">
            PUNE
          </text>
          <text x="86" y="42" fontSize="11" letterSpacing="0.5">
            AIR MAIL
          </text>
          <text x="86" y="60" fontSize="9">
            INDIA
          </text>
        </g>
      </svg>
    </div>
  )
}

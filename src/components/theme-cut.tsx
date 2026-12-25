import "./theme-cut.css"

// The two drawings are captured separately so the blade can span the
// viewport without stretching the figure on a portrait screen.
export function ThemeCut() {
  return (
    <div className="theme-cut" aria-hidden="true">
      <svg
        viewBox="0 0 1000 1000"
        preserveAspectRatio="none"
        fill="currentColor"
      >
        <path
          opacity=".18"
          d="M0 817Q547 440 1000 175L1000 188Q580 483 0 835Z"
        />
        <path
          fill="#10101b"
          d="M0 819Q522 463 1000 178L1000 184Q651 397 0 830Z"
        />
        <path d="M0 820Q488 491 1000 179L1000 184Q699 367 0 824Z" />
        <path fill="#fff8db" d="M0 822Q577 444 1000 180Q600 437 0 822Z" />
        <path d="M38 777L291 617 193 676ZM576 467Q868 275 999 190L768 344ZM824 284L908 227 886 240ZM270 636L173 703 212 674Z" />
        <path
          opacity=".68"
          d="M0 852L276 654 202 712ZM646 389L748 322 721 337ZM321 599L514 480 384 558Z"
        />
        <path d="M240 641L230 620 236 627ZM129 748L116 760 118 755ZM211 717L213 698 215 701ZM364 567L373 543 373 550ZM309 613L332 594 318 608ZM423 566L406 589 419 565ZM653 422L678 402 664 418ZM779 283L790 264 781 287ZM840 308L863 282 857 296Z" />
      </svg>
      <svg viewBox="0 0 320 180" fill="#0c0d18" strokeLinejoin="round">
        {/* Trailing ends of the headband */}
        <path
          fill="currentColor"
          d="M170 52C119 55 119 12 57 36 37 44 17 37 0 32 40 53 53 47 74 44 120 36 128 78 171 60Z"
        />
        <path
          fill="currentColor"
          d="M164 54C123 79 86 29 29 71 65 59 83 61 107 69Q143 82 164 58Z"
        />
        <g stroke="#fff2cf" strokeWidth="1.4">
          {/* Bent back leg, leading knee and split coat */}
          <path d="M136 94 105 124 60 121 41 116 32 126 56 150 57 137 107 151 118 150 162 118Z" />
          <path d="M148 90Q189 70 216 87L220 98 192 143 205 152 182 152 173 144 189 109 146 126 122 111Z" />
          <path d="M166 51Q147 53 118 83L98 99 113 97 75 115 108 112 98 121Q139 115 161 98L183 67Z" />
          {/* Hood and mask */}
          <path d="M166 60C152 48 162 25 177 22Q196 18 204 40L200 45 200 54 193 65 183 70Z" />
          <path d="M152 58 122 60 86 85 73 89 72 95 86 96 129 78 146 81Z" />
          <path d="M165 61Q157 84 187 94L228 71 237 64 233 56 193 72 178 55Z" />
        </g>
        <path
          fill="#393b50"
          d="M165 44Q170 21 191 29L181 30 173 38 181 36ZM140 79L116 99 156 80 143 83 151 68ZM128 127L108 143 69 131 110 136ZM165 107L199 95 193 112 193 102ZM161 66L174 80 185 87 175 84ZM127 66L137 66 102 80Z"
        />
        <path
          fill="currentColor"
          d="M160 47 166 40 204 36 204 41ZM152 51Q168 54 188 66L182 72Q170 68 151 58ZM123 80L157 99 150 105 118 87Z"
        />
        <path fill="#fff7e4" d="M180 47 200 43 195 49 190 51Z" />
        <path d="M191 44 194 44 192 49Z" />
        {/* Guard, wrapped hilt and the light along the curved blade */}
        <path stroke="#f6ce98" strokeWidth="2" d="M209 80 246 57" />
        <path
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          d="M234 50 245 69"
        />
        <path
          fill="#fff9e5"
          stroke="currentColor"
          d="M241 55Q285 31 318 3 301 28 244 61Z"
        />
        <path
          fill="currentColor"
          opacity=".32"
          d="M277 7 281 29 303 32 282 38 278 60 274 39 254 37 274 31Z"
        />
        <path
          fill="#fff"
          d="M278 17 279 33 295 33 280 36 278 52 277 37 260 37 276 34Z"
        />
      </svg>
    </div>
  )
}

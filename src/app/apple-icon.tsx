import { ImageResponse } from "next/og"

import { BRAND_COLOR, META_THEME_COLORS } from "@/config/site"
import { R_GLYPH } from "@/components/rutwik-mark"

export const size = { width: 180, height: 180 }
export const contentType = "image/png"

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        ...size,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: BRAND_COLOR,
      }}
    >
      <svg viewBox="0 0 32 32" width={172} height={172}>
        <path d={R_GLYPH} fill={META_THEME_COLORS.dark} fillRule="evenodd" />
      </svg>
    </div>,
    size
  )
}

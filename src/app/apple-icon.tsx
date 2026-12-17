import { ImageResponse } from "next/og"

import { BRAND_COLOR, META_THEME_COLORS } from "@/config/site"
import { PIXEL_SMILE } from "@/components/rutwik-mark"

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
        backgroundColor: META_THEME_COLORS.dark,
      }}
    >
      <svg viewBox="0 0 16 16" width={128} height={128}>
        <path d={PIXEL_SMILE} fill={BRAND_COLOR} />
      </svg>
    </div>,
    size
  )
}

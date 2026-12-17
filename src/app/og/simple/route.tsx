import { readFileSync } from "node:fs"
import { join } from "node:path"
import { ImageResponse } from "next/og"

import { BRAND_COLOR, META_THEME_COLORS } from "@/config/site"
import { RutwikLogo } from "@/components/rutwik-mark"
import { USER } from "@/features/portfolio/data/user"

import { clampParam } from "../params"

const geistSemiBold = readFileSync(
  join(process.cwd(), "src/assets/fonts/Geist-SemiBold.ttf")
)

const geistMonoRegular = readFileSync(
  join(process.cwd(), "src/assets/fonts/GeistMono-Regular.ttf")
)

const desktop = readFileSync(
  join(process.cwd(), "src/assets/desktop-og.png")
).toString("base64")

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const title = clampParam(searchParams.get("title"), 160, USER.displayName)
  const description = clampParam(
    searchParams.get("description"),
    320,
    USER.jobTitle
  )
  const home = title === USER.displayName

  return new ImageResponse(
    <div
      style={{
        backgroundColor: META_THEME_COLORS.light,
        color: "#191917",
        display: "flex",
        height: "100%",
        width: "100%",
        padding: 72,
        alignItems: "center",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", width: "62%" }}>
        <RutwikLogo
          width={86}
          height={40}
          accent={BRAND_COLOR}
          fill="#191917"
        />
        <div
          style={{
            display: "flex",
            marginTop: 66,
            fontFamily: "GeistSans",
            fontWeight: 600,
            fontSize: title.length > 32 ? 40 : 92,
            lineHeight: 1.07,
            letterSpacing: "-0.062em",
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontFamily: "GeistSans",
            fontSize: home ? 48 : 30,
            marginTop: 18,
            lineHeight: 1.2,
            letterSpacing: "-0.035em",
            color: "#393936",
          }}
        >
          {description}
        </div>
        <div
          style={{
            fontFamily: "GeistMono",
            fontSize: 22,
            color: "#5c5c58",
            marginTop: 45,
          }}
        >
          {home ? "Pune, India" : USER.displayName}
        </div>
      </div>
      <img
        src={`data:image/png;base64,${desktop}`}
        width={415}
        height={379}
        alt=""
      />
    </div>,
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "GeistSans", data: geistSemiBold, weight: 600 },
        { name: "GeistMono", data: geistMonoRegular, weight: 400 },
      ],
      headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400" },
    }
  )
}

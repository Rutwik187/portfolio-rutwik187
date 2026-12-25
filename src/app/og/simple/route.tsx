import { readFileSync } from "node:fs"
import { join } from "node:path"
import { ImageResponse } from "next/og"

import { BRAND_COLOR } from "@/config/site"
import { RutwikLogo, SignatureUnderline } from "@/components/rutwik-mark"
import { USER } from "@/features/portfolio/data/user"

import { clampParam } from "../params"

const geistSemiBold = readFileSync(
  join(process.cwd(), "src/assets/fonts/Geist-SemiBold.ttf")
)

const geistMonoRegular = readFileSync(
  join(process.cwd(), "src/assets/fonts/GeistMono-Regular.ttf")
)

const mrDafoe = readFileSync(
  join(process.cwd(), "src/assets/fonts/MrDafoe-Regular.ttf")
)

const illustration = readFileSync(
  join(process.cwd(), "src/assets/pune-og.jpg")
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
        backgroundColor: "#fff",
        color: "#191917",
        display: "flex",
        height: "100%",
        width: "100%",
        padding: 56,
        alignItems: "center",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          width: home ? "37%" : "59%",
        }}
      >
        <RutwikLogo
          width={71}
          height={40}
          accent={BRAND_COLOR}
          fill="#191917"
        />
        <div
          style={{
            display: "flex",
            marginTop: 48,
            fontFamily: "GeistSans",
            fontWeight: 600,
            fontSize: home ? 112 : title.length > 32 ? 40 : 76,
            lineHeight: home ? 0.95 : 1.07,
            letterSpacing: "-0.025em",
          }}
        >
          {home ? USER.firstName : title}
        </div>
        {home && (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              transform: "rotate(-4deg)",
              marginLeft: 28,
              marginBottom: 14,
            }}
          >
            <span
              style={{
                fontFamily: "MrDafoe",
                fontSize: 124,
                lineHeight: 1,
                color: BRAND_COLOR,
              }}
            >
              {USER.lastName}
            </span>
            <SignatureUnderline
              style={{ marginTop: -14, marginLeft: 18 }}
              width={290}
              height={23}
              fill={BRAND_COLOR}
            />
          </div>
        )}
        <div
          style={{
            fontFamily: "GeistSans",
            fontSize: home ? 36 : 30,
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
            marginTop: 32,
          }}
        >
          {home ? "Pune, India" : USER.displayName}
        </div>
      </div>
      <img
        src={`data:image/jpeg;base64,${illustration}`}
        width={home ? 684 : 446}
        height={home ? 381 : 248}
        alt=""
      />
    </div>,
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "GeistSans", data: geistSemiBold, weight: 600 },
        { name: "GeistMono", data: geistMonoRegular, weight: 400 },
        { name: "MrDafoe", data: mrDafoe, weight: 400 },
      ],
      headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400" },
    }
  )
}

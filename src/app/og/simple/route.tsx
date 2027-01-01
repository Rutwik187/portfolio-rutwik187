import { readFileSync } from "node:fs"
import { join } from "node:path"
import type { CSSProperties } from "react"
import { ImageResponse } from "next/og"

import { RutwikLogo } from "@/components/rutwik-mark"
import { USER } from "@/features/portfolio/data/user"

import { CARD_COLORS, clampParam, titleLines } from "../params"

const asset = (path: string) =>
  readFileSync(join(process.cwd(), "src/assets", path))

const picture = (path: string) =>
  `data:image/png;base64,${asset(path).toString("base64")}`

const medium = asset("fonts/MonaSans-Medium.ttf")
const semiBold = asset("fonts/MonaSans-SemiBold.ttf")
// Each one holds the sun already, so the card only adds the words.
const desk = picture("og/desk.png")
const portrait = picture("og/portrait.png")

const WIDTH = 1200
const HEIGHT = 630
const EDGE = 56
const { paper, ink, muted, sun } = CARD_COLORS

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const title = clampParam(searchParams.get("title"), 160, USER.displayName)
  // One sentence is all a card this size can carry.
  const [description] = clampParam(
    searchParams.get("description"),
    320,
    USER.jobTitle
  ).split(/(?<=\.)\s/)

  return new ImageResponse(
    title === USER.displayName ? (
      <HomeCard role={description} />
    ) : searchParams.has("portrait") ? (
      <PortraitCard title={title} description={description} />
    ) : (
      <PageCard title={title} description={description} />
    ),
    {
      width: WIDTH,
      height: HEIGHT,
      fonts: [
        { name: "Mona Sans", data: medium, weight: 500 },
        { name: "Mona Sans", data: semiBold, weight: 600 },
      ],
      headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400" },
    }
  )
}

const card: CSSProperties = {
  position: "relative",
  display: "flex",
  width: "100%",
  height: "100%",
  color: ink,
  backgroundColor: paper,
  fontFamily: "Mona Sans",
  fontWeight: 500,
}

function Logo({ style }: { style?: CSSProperties }) {
  return (
    <RutwikLogo width={92} height={52} accent={sun} fill={ink} style={style} />
  )
}

/** The title in even lines, as large as its longest line lets it be. */
function Title({
  title,
  width,
  height,
}: {
  title: string
  width: number
  height: number
}) {
  const lines = titleLines(title)
  const letters = Math.max(...lines.map((line) => line.length))
  // A letter of this cut is about 0.55em wide.
  const size = Math.min(width / (letters * 0.55), height / lines.length, 168)

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        fontSize: size,
        fontWeight: 600,
        lineHeight: 0.96,
        letterSpacing: "-0.045em",
      }}
    >
      {lines.map((line) => (
        <div key={line} style={{ display: "flex" }}>
          {line}
        </div>
      ))}
    </div>
  )
}

/** The opening of the site: the desk, with the name in the morning sky. */
function HomeCard({ role }: { role: string }) {
  return (
    <div style={card}>
      <img
        src={desk}
        width={WIDTH}
        height={HEIGHT}
        alt=""
        style={{ position: "absolute", top: 0, left: 0 }}
      />
      <div
        style={{
          position: "absolute",
          top: 44,
          left: EDGE,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Title title={USER.displayName} width={520} height={270} />
        <div
          style={{
            display: "flex",
            width: 300,
            marginTop: 24,
            color: muted,
            fontSize: 28,
            lineHeight: 1.25,
          }}
        >
          {role} in Pune, India
        </div>
      </div>
      <Logo style={{ position: "absolute", top: EDGE, right: EDGE }} />
    </div>
  )
}

/** A page about the person: the portrait in the sun, beside the title. */
function PortraitCard({
  title,
  description,
}: {
  title: string
  description: string
}) {
  return (
    <div style={card}>
      <img
        src={portrait}
        width={611}
        height={552}
        alt=""
        style={{ position: "absolute", bottom: 32, right: -8 }}
      />
      <div
        style={{
          position: "absolute",
          top: EDGE,
          bottom: EDGE,
          left: EDGE,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <Logo />
        <div style={{ display: "flex", flexDirection: "column", width: 560 }}>
          <Title title={title} width={540} height={330} />
          <div
            style={{
              display: "flex",
              width: 500,
              marginTop: 28,
              color: muted,
              fontSize: 26,
              lineHeight: 1.3,
            }}
          >
            {description}
          </div>
        </div>
      </div>
    </div>
  )
}

/** Any other page: its title, and the sun as it comes up over a line. */
function PageCard({
  title,
  description,
}: {
  title: string
  description: string
}) {
  const horizon = 462
  const disc = 372

  return (
    <div style={card}>
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          display: "flex",
          width: WIDTH,
          height: horizon,
          overflow: "hidden",
          borderBottom: `2px solid ${ink}`,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: horizon - disc * 0.62,
            right: EDGE + 8,
            display: "flex",
            width: disc,
            height: disc,
            borderRadius: disc,
            backgroundColor: sun,
          }}
        />
        <Logo style={{ position: "absolute", top: EDGE, left: EDGE }} />
        <div
          style={{
            position: "absolute",
            bottom: 26,
            left: EDGE - 4,
            display: "flex",
          }}
        >
          <Title title={title} width={670} height={300} />
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          top: horizon + 32,
          left: EDGE,
          display: "flex",
          width: 1000,
          color: muted,
          fontSize: 30,
          lineHeight: 1.3,
        }}
      >
        {description}
      </div>
    </div>
  )
}

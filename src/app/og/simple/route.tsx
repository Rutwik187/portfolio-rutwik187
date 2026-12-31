import { readFileSync } from "node:fs"
import { join } from "node:path"
import type { CSSProperties } from "react"
import { ImageResponse } from "next/og"

import { Marigold } from "@/components/marigold"
import { RutwikLogo } from "@/components/rutwik-mark"
import { USER } from "@/features/portfolio/data/user"

import {
  CARD_COLORS,
  cardField,
  clampParam,
  posterLines,
  type CardField,
} from "../params"

const asset = (path: string) =>
  readFileSync(join(process.cwd(), "src/assets", path))

const condensed = asset("fonts/AnekLatin-CondensedExtraBold.ttf")
const semiCondensed = asset("fonts/AnekLatin-SemiCondensedExtraBold.ttf")
const text = asset("fonts/AnekLatin-SemiBold.ttf")
const portrait = `data:image/png;base64,${asset("portrait/poster-og.png").toString("base64")}`

const WIDTH = 1200
const HEIGHT = 630
const EDGE = 48

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const title = clampParam(searchParams.get("title"), 160, USER.displayName)
  // One sentence is all a card this size can carry.
  const [description] = clampParam(
    searchParams.get("description"),
    320,
    USER.jobTitle
  ).split(/(?<=\.)\s/)
  const field = cardField(searchParams.get("field"))

  return new ImageResponse(
    title === USER.displayName ? (
      <HomeCard role={description} />
    ) : (
      <PageCard title={title} description={description} field={field} />
    ),
    {
      width: WIDTH,
      height: HEIGHT,
      fonts: [
        { name: "Anek Condensed", data: condensed, weight: 800 },
        { name: "Anek SemiCondensed", data: semiCondensed, weight: 800 },
        { name: "Anek", data: text, weight: 600 },
      ],
      headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400" },
    }
  )
}

const page = (paper: string, ink: string): CSSProperties => ({
  position: "relative",
  display: "flex",
  width: "100%",
  height: "100%",
  color: ink,
  backgroundColor: paper,
  fontFamily: "Anek",
})

/** The opening poster: the name runs behind the head and across the jacket. */
function HomeCard({ role }: { role: string }) {
  const { paper, ink, accent } = CARD_COLORS.poster
  const line = (top: number): CSSProperties => ({
    position: "absolute",
    top,
    left: EDGE,
    right: EDGE,
    display: "flex",
    justifyContent: "space-between",
    color: accent,
    fontFamily: "Anek SemiCondensed",
    fontSize: 312,
    lineHeight: 1,
  })
  const name = (word: string) => {
    const middle = Math.ceil(word.length / 2)
    return [word.slice(0, middle), word.slice(middle)].map((half) => (
      <div key={half} style={{ display: "flex" }}>
        {half.toUpperCase()}
      </div>
    ))
  }

  return (
    <div style={page(paper, ink)}>
      <div style={line(-22)}>{name(USER.firstName)}</div>
      <img
        src={portrait}
        width={653}
        height={600}
        alt=""
        style={{ position: "absolute", bottom: 0, left: 307 }}
      />
      <div style={line(321)}>{name(USER.lastName)}</div>
      <div
        style={{
          position: "absolute",
          top: 270,
          left: EDGE,
          display: "flex",
          width: 330,
          fontSize: 34,
          lineHeight: 1.12,
        }}
      >
        {role} in Pune, India
      </div>
      <div
        style={{ position: "absolute", top: 283, right: EDGE, display: "flex" }}
      >
        <RutwikLogo width={106} height={60} accent={accent} fill={ink} />
      </div>
      <Marigold
        width={52}
        height={52}
        line={ink}
        petals={["#ffb224", "#f4500f"]}
        style={{ position: "absolute", top: 457, left: 671 }}
      />
    </div>
  )
}

/** An inner page: its title on its own colour, with the flower or the person. */
function PageCard({
  title,
  description,
  field,
}: {
  title: string
  description: string
  field: CardField
}) {
  const { paper, ink, accent } = CARD_COLORS[field]
  const withPortrait = field === "poster"
  const lines = posterLines(title)
  const letters = Math.max(...lines.map((line) => line.length))
  const width = withPortrait ? 560 : 860
  // A letter of this cut is about 0.4em wide; four lines must also fit.
  const size = Math.min(width / (letters * 0.4), 370 / lines.length / 0.86, 240)

  return (
    <div style={page(paper, ink)}>
      {withPortrait ? (
        <img
          src={portrait}
          width={653}
          height={600}
          alt=""
          style={{ position: "absolute", bottom: 0, right: -50 }}
        />
      ) : (
        <Marigold
          width={420}
          height={420}
          line={paper}
          petals={[accent, field === "marigold" ? "#fff4e6" : "#ffb224"]}
          style={{ position: "absolute", top: -120, right: -110 }}
        />
      )}
      <div
        style={{
          position: "absolute",
          top: EDGE,
          left: EDGE,
          right: EDGE,
          bottom: EDGE,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <RutwikLogo width={92} height={52} accent={accent} fill={ink} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontFamily: "Anek Condensed",
              fontSize: size,
              lineHeight: 0.86,
              letterSpacing: "-0.01em",
            }}
          >
            {lines.map((line) => (
              <div key={line} style={{ display: "flex" }}>
                {line}
              </div>
            ))}
          </div>
          <div
            style={{
              display: "flex",
              width: withPortrait ? 500 : 860,
              marginTop: 26,
              fontSize: withPortrait ? 25 : 34,
              lineHeight: 1.22,
            }}
          >
            {description}
          </div>
        </div>
      </div>
    </div>
  )
}

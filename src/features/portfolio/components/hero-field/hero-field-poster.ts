import { buildChaos, buildForm, FORM_IDS } from "./hero-field-shapes"
import type { FieldColors } from "./hero-field-theme"
import {
  easeInOut,
  formAngles,
  formExtent,
  projectToCanvas,
  rotate,
  seamStops,
  type Stage,
  type Viewport,
} from "./hero-field-view"

/**
 * The field as a still, drawn once on a 2D canvas: for reduced motion, and
 * where WebGL is missing. It shows the resting picture, the seam two thirds
 * across the form, the shipped sketch behind it and the request ahead of it,
 * and costs no three.js at all. Returns the seam's x on the canvas.
 */
export function drawFieldPoster(
  canvas: HTMLCanvasElement,
  {
    viewport,
    stage,
    form,
    colors,
    pixelRatio,
    count,
  }: {
    viewport: Viewport
    stage: Stage
    form: number
    colors: FieldColors
    pixelRatio: number
    count: number
  }
): number | null {
  const context = canvas.getContext("2d")
  if (!context) return null

  canvas.width = Math.round(viewport.width * pixelRatio)
  canvas.height = Math.round(viewport.height * pixelRatio)
  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
  context.clearRect(0, 0, viewport.width, viewport.height)

  const { chaos, seeds } = buildChaos(count)
  const { positions, accents } = buildForm(FORM_IDS[form], count)
  const angles = formAngles(form)
  const stops = seamStops(formExtent(positions, angles, stage, viewport), stage)
  const seam = stops.rest

  const rgb = ([r, g, b]: [number, number, number], alpha: number) =>
    `rgb(${r * 255} ${g * 255} ${b * 255} / ${alpha})`
  const chaosAlpha = colors.dark ? 0.5 : 0.3
  const formAlpha = colors.dark ? 0.7 : 0.8
  const dustAlpha = colors.dark ? 0.24 : 0.12
  const dot = colors.dark ? 1.25 : 1.1

  for (let i = 0; i < count; i++) {
    const roams = seeds[i * 4 + 2] > 0.5
    const isDust = seeds[i * 4 + 2] > 1.5
    const cx = chaos[i * 3]
    const cy = chaos[i * 3 + 1]

    // The request: strays across the field, or a cloud held right of the seam.
    let x: number
    let y: number
    if (roams) {
      x = viewport.width / 2 + cx * viewport.width * 0.54
      y = viewport.height / 2 - cy * viewport.height * 0.54
    } else {
      x = stage.x + cx * stage.size * 1.35
      y = stage.y - cy * stage.size * 0.95
      if (x < seam) x = seam + (seam - x) * 0.6 + stage.size * 0.02
    }

    let p = 0
    let accent = seeds[i * 4 + 3]
    if (!isDust) {
      const [tx, ty] = projectToCanvas(
        rotate(
          positions[i * 3],
          positions[i * 3 + 1],
          positions[i * 3 + 2],
          angles
        ),
        stage,
        viewport
      )
      const side =
        (seam - tx) / stops.band + 0.5 + (seeds[i * 4 + 1] - 0.5) * 0.7
      p = easeInOut(Math.min(1, Math.max(0, side)))
      x += (tx - x) * p
      y += (ty - y) * p
      accent += (accents[i] - accent) * p
    }

    const alpha = isDust
      ? dustAlpha
      : chaosAlpha * (roams ? 0.55 : 1) * (1 - p) + formAlpha * p
    context.fillStyle = rgb(accent > 0.5 ? colors.brand : colors.ink, alpha)
    const radius = dot * (0.75 + seeds[i * 4 + 1] * 0.65)
    context.fillRect(x - radius / 2, y - radius / 2, radius, radius)
  }

  return seam
}

import { buildChaos, buildForm, FORM_IDS } from "./hero-field-shapes"
import type { FieldColors } from "./hero-field-theme"
import {
  formAngles,
  projectToCanvas,
  rotate,
  type Stage,
  type Viewport,
} from "./hero-field-view"

/**
 * The field as a still, drawn once on a 2D canvas: for reduced motion, and
 * where WebGL is missing. It shows the completed form with the same camera
 * framing as the live scene.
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
) {
  const context = canvas.getContext("2d")
  if (!context) return

  canvas.width = Math.round(viewport.width * pixelRatio)
  canvas.height = Math.round(viewport.height * pixelRatio)
  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
  context.clearRect(0, 0, viewport.width, viewport.height)

  const { chaos, seeds } = buildChaos(count)
  const { positions, accents } = buildForm(FORM_IDS[form], count)
  const angles = formAngles(form)

  const rgb = ([r, g, b]: [number, number, number], alpha: number) =>
    `rgb(${r * 255} ${g * 255} ${b * 255} / ${alpha})`
  const formAlpha = colors.dark ? 0.7 : 0.8
  const dustAlpha = colors.dark ? 0.24 : 0.12
  const dot = colors.dark ? 1.25 : 1.1

  for (let i = 0; i < count; i++) {
    const seed = seeds[i * 4 + 2]
    const isDust = seed > 1.5
    const [x, y] = isDust
      ? [
          viewport.width / 2 + chaos[i * 3] * viewport.width * 0.54,
          viewport.height / 2 - chaos[i * 3 + 1] * viewport.height * 0.54,
        ]
      : projectToCanvas(
          rotate(
            positions[i * 3],
            positions[i * 3 + 1],
            positions[i * 3 + 2],
            angles
          ),
          stage,
          viewport
        )
    const accent = isDust ? seeds[i * 4 + 3] : accents[i]
    context.fillStyle = rgb(
      accent > 0.5 ? colors.brand : colors.ink,
      isDust ? dustAlpha : formAlpha
    )
    const radius = dot * (0.75 + seeds[i * 4 + 1] * 0.65)
    context.fillRect(x - radius / 2, y - radius / 2, radius, radius)
  }
}

import { CAMERA_Z } from "./hero-field-shaders"

/**
 * Shared camera geometry keeps the 2D poster aligned with the WebGL scene.
 */

export const FOV = 30

const TAN_HALF_FOV = Math.tan((FOV * Math.PI) / 360)

export type Stage = {
  x: number
  y: number
  size: number
}
export type Viewport = { width: number; height: number }
export type Angles = { pitch: number; yaw: number; roll: number }

/** The form's resting turn, plus a slow sway and a tilt towards the pointer. */
export function formAngles(
  form: number,
  time = 0,
  tilt: { x: number; y: number } = { x: 0, y: 0 }
): Angles {
  const isAgent = form === 2
  // The net swings round its side view, where it reads as a network; end
  // on, its layers stack into a ring.
  const yaw = isAgent
    ? -0.3 + Math.sin(time * 0.3) * 0.55 + tilt.x * 0.4
    : -0.34 + Math.sin(time * 0.22) * 0.3 + tilt.x * 0.4
  const pitch = 0.12 + Math.sin(time * 0.17) * 0.05 - tilt.y * 0.2
  return { pitch, yaw, roll: isAgent ? 0.18 : 0 }
}

/** Turns a point the way three.js does with Euler order "YXZ". */
export function rotate(
  x: number,
  y: number,
  z: number,
  { pitch, yaw, roll }: Angles
): [number, number, number] {
  // Roll round z, then pitch round x, then yaw round y.
  const cr = Math.cos(roll)
  const sr = Math.sin(roll)
  const x1 = x * cr - y * sr
  const y1 = x * sr + y * cr
  const cp = Math.cos(pitch)
  const sp = Math.sin(pitch)
  const y2 = y1 * cp - z * sp
  const z2 = y1 * sp + z * cp
  const cy = Math.cos(yaw)
  const sy = Math.sin(yaw)
  return [x1 * cy + z2 * sy, y2, -x1 * sy + z2 * cy]
}

/** World units per CSS pixel at the depth of the stage. */
export function unitsPerPixel(viewport: Viewport) {
  return (2 * CAMERA_Z * TAN_HALF_FOV) / Math.max(viewport.height, 1)
}

/** Where a point of the form lands on the canvas, in CSS pixels. */
export function projectToCanvas(
  [x, y, z]: [number, number, number],
  stage: Stage,
  viewport: Viewport
): [number, number] {
  const u = unitsPerPixel(viewport)
  const perspective = CAMERA_Z / (CAMERA_Z - z * stage.size * u)
  return [
    viewport.width / 2 +
      (stage.x - viewport.width / 2 + x * stage.size) * perspective,
    viewport.height / 2 +
      (stage.y - viewport.height / 2 - y * stage.size) * perspective,
  ]
}

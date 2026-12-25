import { BufferGeometry, Float32BufferAttribute, Vector3 } from "three"

const TAU = Math.PI * 2
const up = new Vector3(0, 1, 0)
const forward = new Vector3(0, 0, 1)

// The scene is one unit high at the trunk. A fixed seed keeps the same
// silhouette across theme changes, resizes and the static poster.
export function buildTree() {
  let seed = 1837
  function random() {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
    return seed / 4294967296
  }
  const signed = () => random() * 2 - 1
  const bell = () => (signed() + signed() + signed()) / 1.7
  const radial = (angle: number, radius: number, y: number) =>
    new Vector3(Math.cos(angle) * radius, y, Math.sin(angle) * radius)

  const wood: number[] = []
  const normals: number[] = []
  const indices: number[] = []
  const lights: number[] = []
  const sizes: number[] = []

  function spark(point: Vector3, size: number, warmth: number, light: number) {
    lights.push(point.x, point.y, point.z)
    sizes.push(size, warmth, light, random())
  }

  // Travel along a curved centreline, turning each successive ring of
  // vertices to follow it. Lower limbs have more sides and fluted bark.
  function limb(
    start: Vector3,
    end: Vector3,
    base: number,
    tip: number,
    bend: Vector3
  ) {
    const axis = end.clone().sub(start)
    const large = base >= 0.005
    const sides = base > 0.018 ? 22 : large ? 10 : 5
    const steps = large ? 10 : 4
    const wobble = new Vector3().crossVectors(axis, bend).normalize()
    const twist = random() * TAU
    const centre = new Vector3()
    const direction = new Vector3()
    const right = new Vector3()
      .crossVectors(axis, Math.abs(axis.y) > 0.9 * axis.length() ? forward : up)
      .normalize()
    const across = new Vector3()
    const normal = new Vector3()
    const point = new Vector3()
    const wave = axis.length() * 0.035
    for (let i = 0; i <= steps; i++) {
      const t = i / steps
      const envelope = Math.sin(t * Math.PI)
      const radius = tip + (base - tip) * (1 - t)
      centre
        .copy(start)
        .addScaledVector(axis, t)
        .addScaledVector(bend, envelope)
        .addScaledVector(wobble, Math.sin(t * TAU + twist) * wave * envelope)
      direction
        .copy(axis)
        .addScaledVector(bend, Math.PI * Math.cos(t * Math.PI))
        .normalize()
      across.crossVectors(direction, right).normalize()
      right.crossVectors(across, direction).normalize()
      const ring = wood.length / 3
      for (let j = 0; j < sides; j++) {
        const theta = (j / sides) * TAU + 0.7 * t
        const flute =
          1 + 0.1 * Math.sin(5 * theta + twist + 2 * t) + 0.04 * signed()
        normal
          .copy(right)
          .multiplyScalar(Math.cos(theta))
          .addScaledVector(across, Math.sin(theta))
        point.copy(centre).addScaledVector(normal, radius * flute)
        wood.push(point.x, point.y, point.z)
        normals.push(normal.x, normal.y, normal.z)
        if (i) {
          const a = ring + j,
            b = ring + ((j + 1) % sides)
          indices.push(a - sides, b - sides, a, a, b - sides, b)
        }
        if (random() < (large ? 0.44 : 0.065)) {
          spark(
            point,
            0.65 + random() ** 4 * 1.95,
            random(),
            0.21 + random() * 0.61
          )
        }
      }
    }
  }

  function leaves(centre: Vector3) {
    const radius = 0.009 + random() * 0.022
    const light = 0.38 + random() * 0.65
    const warmth = random() * 0.7 + (0.33 - centre.y) * 1.6
    for (let i = 0; i < 39; i++) {
      const p = new Vector3(bell(), bell() * 0.67, bell())
        .multiplyScalar(radius)
        .add(centre)
      const size = 0.56 + random() ** 3 * 1.45 + (random() > 0.98 ? 1.65 : 0)
      spark(p, size, warmth + signed() * 0.37, light * (0.35 + random() * 0.7))
    }
  }

  // Successive forks aim for smaller portions of the crown. Varying the
  // azimuth keeps the canopy full when seen from either side.
  function fork(
    start: Vector3,
    goal: Vector3,
    radius: number,
    spread: number,
    depth: number
  ) {
    const end = start
      .clone()
      .lerp(goal, depth === 0 ? 1 : 0.43 + signed() * 0.08)
    const tip = radius * (depth === 0 ? 0.2 : 0.58)
    const bend = new Vector3(signed(), signed(), signed()).multiplyScalar(
      0.11 * start.distanceTo(end)
    )
    limb(start, end, radius, tip, bend)
    if (depth === 0) {
      leaves(end)
      return
    }
    const angle = random() * TAU
    const count = depth >= 3 ? 3 : 2
    for (let i = 0; i < count; i++) {
      const target = radial(
        angle + (TAU * i) / count,
        spread * (1 + signed() * 0.3),
        spread * signed() * 0.75
      ).add(goal)
      fork(end, target, tip, spread * 0.56, depth - 1)
    }
  }

  const root = new Vector3(0, -0.008, 0)
  const elbow = new Vector3(-0.011, 0.071, 0.008)
  const heart = new Vector3(0.012, 0.145, 0)
  limb(root, elbow, 0.048, 0.024, new Vector3(-0.004, 0, -0.002))
  limb(elbow, heart, 0.025, 0.02, new Vector3(0.002, 0, 0.006))
  for (let i = 0; i < 15; i++) {
    const angle = (i * TAU) / 15
    const toe = radial(angle, 0.048 + random() * 0.03, 0.006)
    limb(elbow, toe, 0.015, 0.006, radial(angle, -0.01, -0.016))
    limb(
      toe,
      radial(angle + 0.3 * signed(), 0.09 + random() * 0.05, 0.002),
      0.006,
      0.0004,
      radial(angle + 1, 0.007, 0.001)
    )
  }

  for (let i = 0; i < 21; i++) {
    const angle = i * 2.4 + 0.14
    const level = i / 20
    const width = 0.37 * Math.sqrt(1 - level ** 1.65) * (0.94 + 0.08 * signed())
    const aim = radial(angle, width, 0.204 + level * 0.227 + signed() * 0.023)
    // The higher forks lean into the light over the ridge.
    aim.x -= 0.095 * level ** 2
    aim.y += 0.048 * Math.sin(angle * 3 + 0.8) * (1 - level)
    const origin = elbow.clone().lerp(heart, Math.min(1, 0.25 + level * 1.22))
    const joint = origin
      .clone()
      .lerp(aim, 0.34)
      .add(radial(angle + 1.5, 0.026 * signed(), 0.026 + 0.019 * signed()))
    limb(
      origin,
      joint,
      0.012 + random() * 0.005,
      0.007,
      radial(angle + 1.55, 0.009 * signed(), 0.007 * signed())
    )
    fork(joint, aim, 0.0075, 0.055, 4)
  }

  // A few loose embers around the crown, and points of light on the roots.
  for (let i = 0; i < 2400; i++) {
    const p = radial(
      random() * TAU,
      random() ** 1.6 * 0.146,
      random() ** 5 * 0.027
    )
    spark(p, 0.55 + random() ** 4 * 1.4, random(), 0.18 + random() * 0.66)
  }
  for (let i = 0; i < 1300; i++) {
    const p = radial(random() * TAU, 0.25 + random() * 1.35, random() * 0.68)
    spark(p, 0.45 + random() ** 7 * 1.1, random(), 0.08 + random() ** 3 * 0.36)
  }

  const bark = new BufferGeometry()
  bark.setAttribute("position", new Float32BufferAttribute(wood, 3))
  bark.setAttribute("normal", new Float32BufferAttribute(normals, 3))
  bark.setIndex(indices)
  const stars = new BufferGeometry()
  stars.setAttribute("position", new Float32BufferAttribute(lights, 3))
  stars.setAttribute("aLight", new Float32BufferAttribute(sizes, 4))
  return { bark, stars }
}

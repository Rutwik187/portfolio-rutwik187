import {
  BoxGeometry,
  Color,
  InstancedMesh,
  Matrix4,
  OrthographicCamera,
  Quaternion,
  Raycaster,
  Scene,
  ShaderMaterial,
  SRGBColorSpace,
  Vector2,
  Vector3,
  WebGLRenderer,
} from "three"

import { isDarkMode, readCssColor } from "@/lib/css-color"
import type { Activity } from "@/components/kit/contribution-graph"

const ELEVATION = 0.5
const FOOTPRINT = 0.86
const MAX_HEIGHT = 8.4
const GROW_SECONDS = 1.35
const DEPTH = 0.34

export type SkylineScene = {
  resize(width: number, height: number): void
  setPointer(pointer: { x: number; y: number } | null): boolean
  select(date: string): void
  grow(): void
  refreshColors(): void
  dispose(): void
}

// Draw the ink outlines, roofs and rows of windows on the faces of a
// single instanced mesh. The window spacing stays constant as a tower rises.
const vertexShader = `
  varying vec2 facade;
  varying vec3 face;
  varying vec3 paint;
  varying float height;
  void main() {
    facade = uv;
    face = normal;
    paint = instanceColor;
    height = instanceMatrix[1].y;
    gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.);
  }
`

const fragmentShader = `
  uniform vec3 line;
  uniform vec3 light;
  uniform vec3 glass;
  varying vec2 facade;
  varying vec3 face;
  varying vec3 paint;
  varying float height;

  void main() {
    vec2 edge = min(facade, 1. - facade) / max(fwidth(facade), vec2(.0001));
    float border = 1. - smoothstep(.1, 1.1, min(edge.x, edge.y));
    vec3 color = paint;
    if (face.y > .5) {
      color = mix(paint, light, .42);
    } else {
      if (abs(face.x) > .5) color = mix(paint, line, .45);
      vec2 grid = vec2(3., max(1., floor(height * 3.6))) * facade;
      vec2 pane = abs(fract(grid) - .5);
      vec2 aa = fwidth(grid);
      vec2 windowMask = 1. - smoothstep(vec2(.17, .18), vec2(.17, .18) + aa, pane);
      float windows = windowMask.x * windowMask.y;
      if (height > .65 && abs(face.z) > .5) {
        vec3 paneColor = distance(paint, glass) < .01 ? light + line - glass : glass;
        color = mix(color, paneColor, windows * .68);
      }
    }
    gl_FragColor = vec4(mix(color, line, border * .78), 1.);
    #include <colorspace_fragment>
  }
`

export function createSkylineScene(
  canvas: HTMLCanvasElement,
  options: {
    context: WebGL2RenderingContext
    weeks: Array<Array<Activity | undefined>>
    reducedMotion: boolean
    onSelect: (date: string) => void
  }
): SkylineScene | null {
  let renderer: WebGLRenderer
  try {
    renderer = new WebGLRenderer({
      canvas,
      context: options.context,
      alpha: true,
      antialias: true,
    })
  } catch {
    return null
  }
  renderer.setClearColor(0, 0)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))

  const days = options.weeks.flatMap((week, weekIndex) =>
    week.flatMap((activity, dayIndex) =>
      activity ? [{ activity, weekIndex, dayIndex }] : []
    )
  )
  const weekCount = options.weeks.length
  const maxCount = Math.max(1, ...days.map((day) => day.activity.count))
  const scene = new Scene()
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 400)
  camera.position.set(0, Math.sin(ELEVATION) * 100, Math.cos(ELEVATION) * 100)
  camera.lookAt(0, 0, 0)
  camera.updateMatrixWorld()

  const geometry = new BoxGeometry(1, 1, 1).translate(0, 0.5, 0)
  const uniforms = {
    line: { value: new Color() },
    light: { value: new Color() },
    glass: { value: new Color() },
  }
  const material = new ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms,
  })
  const bars = new InstancedMesh(geometry, material, days.length)
  bars.matrixAutoUpdate = false
  scene.add(bars)

  const heights = days.map(({ activity }) =>
    activity.count === 0
      ? 0.08
      : 0.25 + Math.pow(activity.count / maxCount, 0.6) * MAX_HEIGHT
  )
  const positions = days.map(
    ({ weekIndex, dayIndex }) =>
      new Vector3(weekIndex - (weekCount - 1) / 2, 0, dayIndex - 3)
  )
  const matrix = new Matrix4()
  const rotation = new Quaternion()
  const scale = new Vector3()
  const colors: Color[] = []
  const selection = new Color()
  let selected = -1
  let growth = options.reducedMotion ? 1 : 0
  let isGrowing = false
  let depth = DEPTH
  let targetDepth = DEPTH
  let frame = 0
  let lastNow = 0
  const size = { width: 1, height: 1 }
  const pointer = new Vector2()
  const raycaster = new Raycaster()

  function placeBars() {
    days.forEach(({ weekIndex }, index) => {
      const start = (weekIndex / weekCount) * 0.52
      const t = Math.min(1, Math.max(0, (growth - start) / 0.48))
      const eased = 1 - Math.pow(1 - t, 3)
      scale.set(FOOTPRINT, Math.max(heights[index] * eased, 0.02), FOOTPRINT)
      matrix.compose(positions[index], rotation, scale)
      bars.setMatrixAt(index, matrix)
    })
    bars.instanceMatrix.needsUpdate = true
  }

  function paintBars() {
    days.forEach((_, index) => {
      bars.setColorAt(index, index === selected ? selection : colors[index])
    })
    if (bars.instanceColor) bars.instanceColor.needsUpdate = true
  }

  function tick(now: number) {
    const dt = Math.min((now - lastNow) / 1000, 0.05)
    lastNow = now
    if (isGrowing) {
      growth = Math.min(1, growth + dt / GROW_SECONDS)
      placeBars()
      if (growth >= 1) {
        isGrowing = false
        bars.computeBoundingSphere()
      }
    }
    // Oblique projection keeps the street level and aligned with the months.
    depth += (targetDepth - depth) * (1 - Math.exp(-dt * 6))
    bars.matrix.makeShear(0, 0, 0, 0, depth, 0)
    bars.matrixWorldNeedsUpdate = true
    renderer.render(scene, camera)
    const settled = Math.abs(targetDepth - depth) < 0.0005
    frame = isGrowing || !settled ? requestAnimationFrame(tick) : 0
  }

  function wake() {
    if (frame) return
    lastNow = performance.now()
    frame = requestAnimationFrame(tick)
  }

  function refreshColors() {
    const dark = isDarkMode()
    const paper = new Color().setRGB(
      ...readCssColor("--paper-2", [1, 1, 1]),
      SRGBColorSpace
    )
    const ink = new Color().setRGB(
      ...readCssColor("--ink", [0.1, 0.1, 0.1]),
      SRGBColorSpace
    )
    const brand = new Color().setRGB(
      ...readCssColor("--brand", [1, 0.4, 0.1]),
      SRGBColorSpace
    )
    uniforms.line.value.copy(dark ? paper : ink)
    uniforms.light.value.copy(dark ? ink : paper)
    uniforms.glass.value.copy(ink)
    selection.copy(ink)
    colors.length = 0
    days.forEach(({ activity }) => {
      const level = Math.max(0, Math.min(activity.level, 4))
      const base = paper.clone().lerp(ink, dark ? 0.06 : 0.09)
      const warmth = [0, 0.09, 0.4, 0.78, 1][level]
      colors.push(base.lerp(brand, warmth))
    })
    paintBars()
    wake()
  }

  placeBars()
  bars.computeBoundingSphere()
  refreshColors()

  return {
    resize(width, height) {
      size.width = Math.max(width, 1)
      size.height = Math.max(height, 1)
      renderer.setSize(size.width, size.height, false)
      const span = Math.max(weekCount + 3.8, (12 * size.width) / size.height)
      camera.left = -span / 2
      camera.right = span / 2
      camera.bottom = -3.5 * Math.sin(ELEVATION) - 0.15
      camera.top = camera.bottom + (span * size.height) / size.width
      camera.updateProjectionMatrix()
      wake()
    },
    select(date) {
      const index = days.findIndex((day) => day.activity.date === date)
      if (index === selected) return
      selected = index
      paintBars()
      wake()
    },
    setPointer(next) {
      if (!next) {
        targetDepth = DEPTH
        wake()
        return false
      }
      pointer.set(
        (next.x / size.width) * 2 - 1,
        -(next.y / size.height) * 2 + 1
      )
      if (!options.reducedMotion) {
        targetDepth = DEPTH + pointer.x * 0.12
        wake()
      }
      raycaster.setFromCamera(pointer, camera)
      const [hit] = raycaster.intersectObject(bars)
      if (hit?.instanceId !== undefined && hit.instanceId !== selected) {
        options.onSelect(days[hit.instanceId].activity.date)
      }
      return hit?.instanceId !== undefined
    },
    grow() {
      if (growth >= 1 || isGrowing) return
      isGrowing = true
      wake()
    },
    refreshColors,
    dispose() {
      cancelAnimationFrame(frame)
      geometry.dispose()
      material.dispose()
      bars.dispose()
      renderer.dispose()
    },
  }
}

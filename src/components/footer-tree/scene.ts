import portraitLake from "@/assets/pune-lake-portrait.webp"
import wideLake from "@/assets/pune-lake.webp"
import {
  AdditiveBlending,
  Mesh,
  PerspectiveCamera,
  PlaneGeometry,
  Points,
  Scene,
  ShaderMaterial,
  Texture,
  Vector2,
  WebGLRenderer,
} from "three"

import { readCssColor } from "@/lib/css-color"

import {
  groundFragment,
  groundVertex,
  lightsFragment,
  lightsVertex,
  woodFragment,
  woodVertex,
} from "./shaders"
import { buildTree } from "./tree"

export const lake = { portrait: portraitLake.src, wide: wideLake.src }

export function createScene(
  canvas: HTMLCanvasElement,
  context: WebGL2RenderingContext,
  landscape: HTMLImageElement,
  portrait: boolean
) {
  const renderer = new WebGLRenderer({ canvas, context })
  const scene = new Scene()
  const distance = 3.2
  const pitch = 0.06
  const camera = new PerspectiveCamera(
    (Math.atan(0.5 / distance) * 360) / Math.PI,
    1,
    0.1,
    12
  )
  camera.position.set(0, Math.sin(pitch) * distance, Math.cos(pitch) * distance)
  camera.lookAt(0, 0, 0)

  // Lake level and the foreground silhouettes differ between the two
  // illustrations. Frame the trunk and its reflection from the same point.
  const root = portrait ? new Vector2(0.567, 0.185) : new Vector2(0.557, 0.265)
  const texture = new Texture(landscape)
  texture.needsUpdate = true
  const uniforms = {
    time: { value: 0 },
    saffron: { value: readCssColor("--night-saffron", [1, 0.62, 0.18]) },
    scale: { value: 1 },
    painting: { value: texture },
    root: { value: root },
    aspect: { value: landscape.naturalWidth / landscape.naturalHeight },
    portrait: { value: portrait },
  }
  const { bark, stars } = buildTree()
  const wood = new Mesh(
    bark,
    new ShaderMaterial({
      uniforms,
      vertexShader: woodVertex,
      fragmentShader: woodFragment,
    })
  )
  const lights = new Points(
    stars,
    new ShaderMaterial({
      uniforms,
      vertexShader: lightsVertex,
      fragmentShader: lightsFragment,
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
    })
  )
  const ground = new Mesh(
    new PlaneGeometry(2, 2),
    new ShaderMaterial({
      uniforms,
      vertexShader: groundVertex,
      fragmentShader: groundFragment,
      depthWrite: false,
      depthTest: false,
    })
  )
  ground.frustumCulled = false
  ground.renderOrder = -1
  const spread = portrait ? 0.71 : 1.12
  wood.scale.set(spread, portrait ? 1.11 : 1.08, spread)
  lights.scale.copy(wood.scale)
  scene.add(ground, wood, lights)

  let angle = 0
  let elapsed = 0
  function draw() {
    uniforms.time.value = elapsed
    lights.rotation.y = wood.rotation.y = angle
    renderer.render(scene, camera)
  }
  return {
    resize(width: number, height: number) {
      if (!width || !height) return
      const ratio = Math.min(
        Math.max(devicePixelRatio, 1.25),
        2,
        Math.sqrt((portrait ? 1_100_000 : 2_200_000) / (width * height))
      )
      renderer.setSize(
        Math.round(width * ratio),
        Math.round(height * ratio),
        false
      )
      uniforms.scale.value = (height / 165) * ratio * (portrait ? 0.88 : 1)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      camera.projectionMatrix.elements[8] = 1 - 2 * root.x
      camera.projectionMatrix.elements[9] = 1 - 2 * root.y
      camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
      draw()
    },
    animate(dt: number, pointer: number) {
      elapsed += dt
      const target = 0.08 * Math.sin(elapsed * 0.17) + 0.23 * pointer
      angle += (target - angle) * (1 - Math.exp(-dt * 3))
      draw()
    },
    dispose() {
      for (const object of [ground, wood, lights]) {
        object.geometry.dispose()
        object.material.dispose()
      }
      texture.dispose()
      renderer.dispose()
    },
  }
}

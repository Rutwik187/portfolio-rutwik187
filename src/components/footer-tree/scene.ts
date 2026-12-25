import {
  AdditiveBlending,
  Mesh,
  PerspectiveCamera,
  PlaneGeometry,
  Points,
  Scene,
  ShaderMaterial,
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

export function createScene(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("webgl2", {
    alpha: false,
    antialias: true,
    powerPreference: "low-power",
  })
  if (!context) return null
  const renderer = new WebGLRenderer({ canvas, context })
  renderer.setClearColor(0x08090b)
  const scene = new Scene()
  const distance = 3.2
  const pitch = 0.121
  const camera = new PerspectiveCamera(
    (Math.atan(0.5 / distance) * 360) / Math.PI,
    1,
    0.1,
    12
  )
  camera.position.set(0, Math.sin(pitch) * distance, Math.cos(pitch) * distance)
  camera.lookAt(0, 0, 0)

  const uniforms = {
    time: { value: 0 },
    saffron: { value: readCssColor("--night-saffron", [1, 0.62, 0.18]) },
    scale: { value: 1 },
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
    new PlaneGeometry(4.1, 4.1).rotateX(-Math.PI / 2),
    new ShaderMaterial({
      uniforms,
      vertexShader: groundVertex,
      fragmentShader: groundFragment,
    })
  )
  wood.scale.y = lights.scale.y = 0.92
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
        Math.sqrt(2_200_000 / (width * height))
      )
      renderer.setSize(
        Math.round(width * ratio),
        Math.round(height * ratio),
        false
      )
      uniforms.scale.value = Math.max(1.7, height / 180) * ratio
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      // Lower the horizon so that the canopy has space above the rings.
      camera.projectionMatrix.elements[9] = 0.2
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
      renderer.dispose()
    },
  }
}

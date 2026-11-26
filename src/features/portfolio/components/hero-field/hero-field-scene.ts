import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Euler,
  Matrix3,
  Matrix4,
  NormalBlending,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  Vector2,
  Vector3,
  WebGLRenderer,
} from "three"

import { CAMERA_Z, FRAGMENT_SHADER, VERTEX_SHADER } from "./hero-field-shaders"
import { buildChaos, buildForm, FORM_IDS } from "./hero-field-shapes"
import { PHASE_SECONDS, type FieldPhase } from "./hero-field-state"
import { readFieldColors } from "./hero-field-theme"
import {
  easeInOut,
  formAngles,
  formExtent,
  FOV,
  seamStops,
  unitsPerPixel,
  type Stage,
} from "./hero-field-view"

const TIMING = PHASE_SECONDS

export type HeroFieldScene = {
  /** Where the form sits and how tall it is, in canvas pixels. */
  setStage(stage: Stage): void
  /** The pointer in canvas pixels, or null when it is outside. */
  setPointer(pointer: { x: number; y: number } | null): void
  /** The visitor's hand on the seam, in canvas pixels, or null to let go. */
  holdSeam(x: number | null): void
  /** How far the hero has scrolled away, from 0 to 1. */
  setScroll(progress: number): void
  /** Breaks up the current form and builds the one asked for. */
  showForm(index: number): void
  setRunning(running: boolean): void
  refreshColors(): void
  resize(width: number, height: number): void
  dispose(): void
}

/**
 * The hero's particle field. The particles are the messy request; the form
 * they lock into is the shipped product. A saffron seam, the checkpoint,
 * sweeps across: behind it every particle sits in the crisp sketch, ahead of
 * it the request still drifts. Then the form lets go and the next one comes.
 */
export function createHeroFieldScene(
  canvas: HTMLCanvasElement,
  options: {
    count: number
    maxPixelRatio: number
    onChange: (state: { form: number; phase: FieldPhase }) => void
    /** The seam's x on the canvas, in CSS pixels, each time it moves. */
    onSeam: (x: number) => void
  }
): HeroFieldScene | null {
  let renderer: WebGLRenderer
  try {
    renderer = new WebGLRenderer({
      canvas,
      alpha: true,
      antialias: false,
      powerPreference: "high-performance",
    })
  } catch {
    return null
  }
  renderer.setClearColor(0x000000, 0)
  const pixelRatio = Math.min(
    window.devicePixelRatio || 1,
    options.maxPixelRatio
  )
  renderer.setPixelRatio(pixelRatio)

  const scene = new Scene()
  const camera = new PerspectiveCamera(FOV, 1, 0.1, 100)
  camera.position.set(0, 0, CAMERA_Z)

  const { count } = options
  const { chaos, seeds } = buildChaos(count)
  const forms = FORM_IDS.map((id) => buildForm(id, count))
  const accents = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    accents[i * 3] = forms[0].accents[i]
    accents[i * 3 + 1] = forms[1].accents[i]
    accents[i * 3 + 2] = forms[2].accents[i]
  }

  const geometry = new BufferGeometry()
  geometry.setAttribute("position", new BufferAttribute(chaos, 3))
  geometry.setAttribute("aChaos", new BufferAttribute(chaos, 3))
  geometry.setAttribute("aSeed", new BufferAttribute(seeds, 4))
  geometry.setAttribute("aFormA", new BufferAttribute(forms[0].positions, 3))
  geometry.setAttribute("aFormB", new BufferAttribute(forms[1].positions, 3))
  geometry.setAttribute("aFormC", new BufferAttribute(forms[2].positions, 3))
  geometry.setAttribute("aAccent", new BufferAttribute(accents, 3))

  const uniforms = {
    uTime: { value: 0 },
    uAssemble: { value: 1 },
    uWeights: { value: new Vector3(1, 0, 0) },
    uCenter: { value: new Vector3() },
    uScale: { value: 1 },
    uRotation: { value: new Matrix3() },
    uHalf: { value: new Vector2(1, 1) },
    uPointer: { value: new Vector2(9, 9) },
    uPointerStrength: { value: 0 },
    uAspect: { value: 1 },
    uPixelRatio: { value: pixelRatio },
    uSize: { value: 2.2 },
    uScatter: { value: 0 },
    uOpacity: { value: 1 },
    uChaosAlpha: { value: 0.5 },
    uFormAlpha: { value: 0.8 },
    uDustAlpha: { value: 0.2 },
    uSoftness: { value: 0.4 },
    uSeam: { value: -2 },
    uSeamBand: { value: 0.1 },
    uInk: { value: new Vector3(1, 1, 1) },
    uBrand: { value: new Vector3(1, 0.6, 0.2) },
    uBallpoint: { value: new Vector3(0.4, 0.5, 1) },
  }

  const material = new ShaderMaterial({
    uniforms,
    vertexShader: VERTEX_SHADER,
    fragmentShader: FRAGMENT_SHADER,
    transparent: true,
    depthWrite: false,
    depthTest: false,
  })

  const points = new Points(geometry, material)
  points.frustumCulled = false
  scene.add(points)

  const size = { width: 1, height: 1 }
  const stage: Stage = { x: 0.5, y: 0.5, size: 100, left: 0, right: 1 }
  let stops = { band: 10, start: 0, rest: 0, end: 0 }

  const pointer = new Vector2(9, 9)
  const pointerTarget = new Vector2(9, 9)
  const tilt = new Vector2()
  let pointerInside = false
  let scroll = 0

  // The seam: where the loop puts it, where the visitor's hand puts it, and
  // how much the hand has taken over.
  let seamHand: number | null = null
  let seamHandX = 0
  let handWeight = 0
  let seamX = 0
  let reportedSeam = -Infinity

  let form = 0
  let pendingForm: number | null = null
  // The first form is already half built when the field fades in, so the
  // first look is the checkpoint mid-way, never a bare cloud.
  let phase: FieldPhase = "assemble"
  let phaseTime = TIMING.assemble * 0.5
  let assemble = 1
  let scatterSpeed = 1
  let time = 0
  let running = false
  let frame = 0
  let lastNow = 0

  const euler = new Euler(0, 0, 0, "YXZ")
  const rotation = new Matrix4()

  function emit() {
    options.onChange({ form, phase })
  }

  function setPhase(next: FieldPhase) {
    phase = next
    phaseTime = 0
    emit()
  }

  function setWeights() {
    uniforms.uWeights.value.set(
      form === 0 ? 1 : 0,
      form === 1 ? 1 : 0,
      form === 2 ? 1 : 0
    )
  }

  /** Measures the current form at rest, to place the seam's stops. */
  function measureStops() {
    const extent = formExtent(
      forms[form].positions,
      formAngles(form),
      stage,
      size
    )
    stops = seamStops(extent, stage)
  }

  /** The seam's place in the loop, before the visitor's hand. */
  function loopSeam() {
    switch (phase) {
      case "drift":
        return stops.start
      case "assemble":
        return (
          stops.start +
          (stops.end - stops.start) *
            easeInOut(Math.min(phaseTime / TIMING.assemble, 1))
        )
      case "hold":
        return stops.end
      case "scatter":
        return (
          stops.end +
          (stops.start - stops.end) *
            easeInOut(Math.min((phaseTime * scatterSpeed) / TIMING.scatter, 1))
        )
    }
  }

  function step(dt: number) {
    time += dt
    // While the visitor holds the seam, the shipped form waits for them.
    const isHeld = seamHand !== null
    if (!(isHeld && phase === "hold")) phaseTime += dt

    if (phase === "drift" && phaseTime >= TIMING.drift) {
      setPhase("assemble")
    } else if (phase === "assemble" && phaseTime >= TIMING.assemble) {
      setPhase("hold")
    } else if (phase === "hold" && phaseTime >= TIMING.hold) {
      scatterSpeed = 1
      setPhase("scatter")
    } else if (phase === "scatter") {
      assemble = Math.max(0, assemble - (dt / TIMING.scatter) * scatterSpeed)
      if (assemble <= 0) {
        form = pendingForm ?? (form + 1) % FORM_IDS.length
        pendingForm = null
        setWeights()
        measureStops()
        // The seam is back at the start, so nothing has locked yet.
        assemble = 1
        setPhase("drift")
        // A form the visitor picked starts sooner than the next in turn.
        if (scatterSpeed > 1) phaseTime = TIMING.drift * 0.6
      }
    }

    // The visitor's hand takes the seam over smoothly, and gives it back.
    handWeight += ((isHeld ? 1 : 0) - handWeight) * (1 - Math.exp(-dt * 6))
    if (seamHand !== null) {
      seamHandX += (seamHand - seamHandX) * (1 - Math.exp(-dt * 14))
    }
    seamX = loopSeam() + (seamHandX - loopSeam()) * handWeight

    // The pointer eases in and out, and tilts the form towards itself.
    pointer.lerp(pointerTarget, 1 - Math.exp(-dt * 10))
    uniforms.uPointerStrength.value +=
      ((pointerInside ? 1 : 0) - uniforms.uPointerStrength.value) *
      (1 - Math.exp(-dt * 4))
    const ndcX = pointerInside ? pointer.x : 0
    const ndcY = pointerInside ? pointer.y : 0
    tilt.x += (ndcX - tilt.x) * (1 - Math.exp(-dt * 2.5))
    tilt.y += (ndcY - tilt.y) * (1 - Math.exp(-dt * 2.5))
  }

  function updateUniforms() {
    const angles = formAngles(form, time, { x: tilt.x * 0.5, y: tilt.y * 0.5 })
    euler.set(angles.pitch, angles.yaw, angles.roll)
    rotation.makeRotationFromEuler(euler)
    uniforms.uRotation.value.setFromMatrix4(rotation)

    uniforms.uTime.value = time
    uniforms.uAssemble.value = assemble
    uniforms.uPointer.value.copy(pointer)
    uniforms.uScatter.value = Math.pow(scroll, 1.3) * 0.9
    uniforms.uOpacity.value = 1 - scroll * 0.65
    uniforms.uSeam.value = (seamX / size.width) * 2 - 1
    uniforms.uSeamBand.value = (stops.band / size.width) * 2

    if (Math.abs(seamX - reportedSeam) > 0.25) {
      reportedSeam = seamX
      options.onSeam(seamX)
    }
  }

  function render() {
    updateUniforms()
    renderer.render(scene, camera)
  }

  function loop(now: number) {
    frame = requestAnimationFrame(loop)
    const dt = Math.min((now - lastNow) / 1000, 0.05)
    lastNow = now
    step(dt)
    render()
  }

  function refreshColors() {
    const colors = readFieldColors()
    uniforms.uInk.value.set(...colors.ink)
    uniforms.uBrand.value.set(...colors.brand)
    uniforms.uBallpoint.value.set(...colors.ballpoint)
    // Chalk glows on the night paper; on the day paper, graphite is laid down.
    material.blending = colors.dark ? AdditiveBlending : NormalBlending
    uniforms.uChaosAlpha.value = colors.dark ? 0.5 : 0.3
    uniforms.uFormAlpha.value = colors.dark ? 0.66 : 0.78
    uniforms.uDustAlpha.value = colors.dark ? 0.24 : 0.12
    uniforms.uSoftness.value = colors.dark ? 0.45 : 0.28
    uniforms.uSize.value = colors.dark ? 2.3 : 1.9
    material.needsUpdate = true
    if (!running) render()
  }

  function placeStage() {
    const { width, height } = size
    const u = unitsPerPixel(size)
    uniforms.uCenter.value.set(
      (stage.x - width / 2) * u,
      -(stage.y - height / 2) * u,
      0
    )
    uniforms.uScale.value = stage.size * u
    measureStops()
    seamX = loopSeam() + (seamHandX - loopSeam()) * handWeight
  }

  setWeights()
  refreshColors()
  emit()

  return {
    setStage(next) {
      Object.assign(stage, next)
      placeStage()
      if (!running) render()
    },
    setPointer(next) {
      pointerInside = next !== null
      if (next) {
        pointerTarget.set(
          (next.x / size.width) * 2 - 1,
          -(next.y / size.height) * 2 + 1
        )
        // Jump straight to the first point, rather than sliding in from afar.
        if (pointer.x > 2) pointer.copy(pointerTarget)
      }
    },
    holdSeam(x) {
      if (x !== null && seamHand === null) seamHandX = seamX
      seamHand = x
      // Taking the seam mid-build finishes the build first.
      if (x !== null && (phase === "drift" || phase === "assemble")) {
        setPhase("hold")
      }
    },
    setScroll(progress) {
      scroll = Math.min(1, Math.max(0, progress))
    },
    showForm(index) {
      if (index === form && phase !== "scatter") return
      if (phase === "drift") {
        form = index
        setWeights()
        measureStops()
        emit()
        return
      }
      pendingForm = index
      scatterSpeed = 2.6
      if (phase !== "scatter") setPhase("scatter")
    },
    setRunning(next) {
      if (next === running) return
      running = next
      if (running) {
        lastNow = performance.now()
        frame = requestAnimationFrame(loop)
      } else {
        cancelAnimationFrame(frame)
      }
    },
    refreshColors,
    resize(width, height) {
      size.width = Math.max(width, 1)
      size.height = Math.max(height, 1)
      renderer.setSize(size.width, size.height, false)
      camera.aspect = size.width / size.height
      camera.updateProjectionMatrix()
      const visibleHeight = 2 * CAMERA_Z * Math.tan((FOV * Math.PI) / 360)
      uniforms.uAspect.value = camera.aspect
      uniforms.uHalf.value.set(
        (visibleHeight / 2) * camera.aspect,
        visibleHeight / 2
      )
      placeStage()
      if (!running) render()
    },
    dispose() {
      cancelAnimationFrame(frame)
      running = false
      geometry.dispose()
      material.dispose()
      renderer.dispose()
    },
  }
}

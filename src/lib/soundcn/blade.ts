import { getAudioContext } from "./sound-engine"

let rush: AudioBuffer | undefined

// A short sweep of filtered air, followed by the inharmonic ring of steel.
// Unlock Web Audio in the gesture, then wait for the first painted frame.
export function prepareBladeSound() {
  if (!window.AudioContext) return
  try {
    const ctx = getAudioContext()
    if (ctx.state === "suspended") void ctx.resume().catch(() => {})

    if (!rush) {
      rush = ctx.createBuffer(
        1,
        Math.ceil(ctx.sampleRate * 0.44),
        ctx.sampleRate
      )
      const samples = rush.getChannelData(0)
      for (let i = 0; i < samples.length; i++) {
        samples[i] = Math.random() * 2 - 1
      }
    }
    const buffer = rush
    return () => {
      if (ctx.state !== "running") return
      const start = ctx.currentTime
      const air = ctx.createBufferSource()
      air.buffer = buffer
      const filter = ctx.createBiquadFilter()
      filter.type = "bandpass"
      filter.Q.value = 0.75
      filter.frequency.setValueAtTime(380, start)
      filter.frequency.exponentialRampToValueAtTime(4100, start + 0.18)
      filter.frequency.exponentialRampToValueAtTime(260, start + 0.42)
      const volume = ctx.createGain()
      volume.gain.setValueAtTime(0, start)
      volume.gain.linearRampToValueAtTime(0.14, start + 0.18)
      volume.gain.exponentialRampToValueAtTime(0.0001, start + 0.42)
      const pan = ctx.createStereoPanner()
      pan.pan.setValueAtTime(-0.68, start)
      pan.pan.linearRampToValueAtTime(0.68, start + 0.38)
      air.connect(filter).connect(volume).connect(pan).connect(ctx.destination)
      air.start(start)

      const strike = start + 0.21
      for (const [hz, peak, decay] of [
        [2180, 0.024, 0.46],
        [3635, 0.014, 0.29],
        [5680, 0.009, 0.14],
        [8310, 0.006, 0.09],
      ]) {
        const metal = ctx.createOscillator()
        const ring = ctx.createGain()
        metal.frequency.setValueAtTime(hz * 1.06, strike)
        metal.frequency.exponentialRampToValueAtTime(hz, strike + 0.035)
        ring.gain.setValueAtTime(0, strike)
        ring.gain.linearRampToValueAtTime(peak, strike + 0.004)
        ring.gain.exponentialRampToValueAtTime(0.00001, strike + decay)
        metal.connect(ring).connect(ctx.destination)
        metal.start(strike)
        metal.stop(strike + decay)
      }
    }
  } catch {
    // Audio may be disabled by the browser.
    return
  }
}

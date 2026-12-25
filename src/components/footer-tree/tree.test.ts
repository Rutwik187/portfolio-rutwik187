import { describe, expect, it } from "vitest"

import { buildTree } from "./tree"

describe("footer tree", () => {
  const { bark, stars } = buildTree()

  it("builds valid indexed branches with one normal per vertex", () => {
    const { position, normal } = bark.attributes
    expect(position.array.every(Number.isFinite)).toBe(true)
    expect(normal.array.every(Number.isFinite)).toBe(true)
    expect(normal.count).toBe(position.count)
    const index = bark.getIndex()
    expect(index?.count).toBeGreaterThan(0)
    expect(index?.array.every((i) => i < position.count)).toBe(true)
  })

  it("gives every point a complete set of lighting attributes", () => {
    const { position, aLight } = stars.attributes
    expect(position.count).toBeGreaterThan(0)
    expect(position.array.every(Number.isFinite)).toBe(true)
    expect(aLight.itemSize).toBe(4)
    expect(aLight.count).toBe(position.count)
    expect(aLight.array.every(Number.isFinite)).toBe(true)
  })

  it("keeps the same branches and lights when motion is re-enabled", () => {
    const next = buildTree()
    for (const [a, b] of [
      [bark, next.bark],
      [stars, next.stars],
    ]) {
      const current = a.attributes.position.array
      const fresh = b.attributes.position.array
      expect(current.length).toBe(fresh.length)
      expect(current.every((value, i) => value === fresh[i])).toBe(true)
    }
  })
})

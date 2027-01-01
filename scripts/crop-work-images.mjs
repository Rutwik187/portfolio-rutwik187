/**
 * Cuts the small image the Knowledge Hub's page shows out of the full product
 * capture, so a phone never downloads a whole desktop frame to show a part
 * of it. Run it again after the capture changes:
 *
 *   node scripts/crop-work-images.mjs
 *
 * The box is in pixels on the 1600 × 1000 original.
 */
import path from "node:path"
import { fileURLToPath } from "node:url"
import sharp from "sharp"

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..")
const hub = path.join(root, "src/assets/work/knowledge-hub")

const CROPS = [
  // The anonymised text, ready for a person to check.
  {
    from: "anonymised.webp",
    to: "review.webp",
    left: 480,
    top: 544,
    width: 875,
    height: 373,
  },
]

for (const crop of CROPS) {
  const { from, to, ...box } = crop
  await sharp(path.join(hub, from))
    .extract(box)
    .webp({ quality: 88 })
    .toFile(path.join(hub, "crops", to))
  console.log(`crops/${to}: ${box.width} × ${box.height}`)
}

/**
 * Cuts the smaller images the home page hero shows out of the full product
 * captures, so a phone never downloads a whole desktop frame to show a part
 * of it. Run it again after a capture changes:
 *
 *   node scripts/crop-work-images.mjs
 *
 * The boxes are in pixels on the 1600 × 1000 originals.
 */
import path from "node:path"
import { fileURLToPath } from "node:url"
import sharp from "sharp"

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..")
const hub = path.join(root, "src/assets/work/knowledge-hub")

const CROPS = [
  // The answer card and its "Sources 1 2 3 4" row.
  {
    from: "chat.webp",
    to: "answer.webp",
    left: 590,
    top: 257,
    width: 695,
    height: 483,
  },
  // The answer's "Sources 1 2 3 4" row on its own, shown enlarged beside the
  // card on wide screens and under the typeset heading on phones.
  {
    from: "chat.webp",
    to: "sources.webp",
    left: 604,
    top: 694,
    width: 177,
    height: 38,
  },
  // Phones: the library's totals and categories, readable at phone width,
  // in place of the whole dashboard frame.
  {
    from: "documents.webp",
    to: "library-phone.webp",
    left: 100,
    top: 90,
    width: 470,
    height: 450,
  },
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

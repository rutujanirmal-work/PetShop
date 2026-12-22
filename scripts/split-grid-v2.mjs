// Cuts a 2x2 ChatGPT grid image into four square tiles and writes each as
// webp at 480 and 640 px. Usage:
//   node scripts/split-grid-v2.mjs <grid.png> <out-dir> <prefix>
// Writes <out-dir>/<prefix>-1..4-{480,640}.webp (1 TL, 2 TR, 3 BL, 4 BR).
import sharp from 'sharp'
import { mkdirSync } from 'node:fs'

const [src, outDir, prefix] = process.argv.slice(2)
mkdirSync(outDir, { recursive: true })
const { width, height } = await sharp(src).metadata()
const half = Math.floor(Math.min(width, height) / 2)
const inset = Math.round(half * 0.012) // skip the seam between panels
const size = half - inset * 2
const spots = [
  [0, 0],
  [half, 0],
  [0, half],
  [half, half],
]
for (const [i, [x, y]] of spots.entries()) {
  const tile = sharp(src).extract({ left: x + inset, top: y + inset, width: size, height: size })
  const buf = await tile.toBuffer()
  for (const w of [480, 640]) {
    await sharp(buf).resize(w, w).webp({ quality: 78 }).toFile(`${outDir}/${prefix}-${i + 1}-${w}.webp`)
  }
}
console.log(prefix, size)

// Cuts a ChatGPT photo of several animals standing in a row on white into one
// square WebP per animal for "Shop by pet" (public/pets-v1/<slug>-{360,640}.webp).
// The animals are found by scanning for columns that hold non-white pixels.
// Usage: node scripts/split-pets-v1.mjs "<png>" dogs,cats,birds,fish [cut,cut...]
// When two animals stand too close to find a gap, pass the x positions to cut
// at as a third argument (e.g. 910) and the row is split there instead.
// A slug with a folder (breeds-v1/labrador) is written under public/<folder>.
import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const [src, slugList, cutList] = process.argv.slice(2)
if (!src || !slugList) {
  console.error('Usage: node scripts/split-pets-v1.mjs "<png>" slug1,slug2,...')
  process.exit(1)
}
const slugs = slugList.split(',')
const fileFor = (slug, size) => path.resolve('public', slug.includes('/') ? slug : `pets-v1/${slug}`) + `-${size}.webp`

const { data, info } = await sharp(src).removeAlpha().raw().toBuffer({ resolveWithObject: true })
const { width, height, channels } = info
// "Ink" = clearly darker than the white page (soft shadows stay below this).
const isInk = (x, y) => {
  const i = (y * width + x) * channels
  return Math.min(data[i], data[i + 1], data[i + 2]) < 228
}

const colHasInk = Array.from({ length: width }, (_, x) => {
  let n = 0
  for (let y = 0; y < height; y++) if (isInk(x, y)) n++
  return n > 2
})

// Runs of inked columns; gaps narrower than MIN_GAP are joined.
const MIN_GAP = 18
let runs = []
for (let x = 0; x < width; x++) {
  if (!colHasInk[x]) continue
  const last = runs.at(-1)
  if (last && x - last[1] <= MIN_GAP) last[1] = x
  else runs.push([x, x])
}
if (cutList) {
  // Split at the given columns, then shrink each part to its inked columns.
  const cuts = [0, ...cutList.split(',').map(Number), width]
  runs = cuts.slice(0, -1).map((a, i) => {
    const b = cuts[i + 1]
    let lo = a
    let hi = b - 1
    while (lo < hi && !colHasInk[lo]) lo++
    while (hi > lo && !colHasInk[hi]) hi--
    return [lo, hi]
  })
}
runs = runs.filter(([a, b]) => b - a > 40)
if (runs.length !== slugs.length) {
  console.error(`Found ${runs.length} animals, expected ${slugs.length}:`, runs)
  process.exit(1)
}

for (const [i, [x0, x1]] of runs.entries()) {
  let y0 = height
  let y1 = 0
  for (let y = 0; y < height; y++)
    for (let x = x0; x <= x1; x++)
      if (isInk(x, y)) {
        y0 = Math.min(y0, y)
        y1 = Math.max(y1, y)
        break
      }
  const pad = 14
  const left = Math.max(0, x0 - pad)
  const top = Math.max(0, y0 - pad)
  const w = Math.min(width, x1 + pad) - left
  const h = Math.min(height, y1 + pad + 10) - top
  const crop = await sharp(src).extract({ left, top, width: w, height: h }).toBuffer()

  // Square white canvas: the animal fills ~86% of it, sitting near the bottom.
  const side = Math.round(Math.max(w, h) / 0.86)
  const canvas = sharp({ create: { width: side, height: side, channels: 3, background: '#ffffff' } }).composite([
    { input: crop, left: Math.round((side - w) / 2), top: side - h - Math.round(side * 0.04) },
  ])
  const square = await canvas.png().toBuffer()
  for (const [size, quality] of [
    [360, 78],
    [640, 80],
  ]) {
    const file = fileFor(slugs[i], size)
    await mkdir(path.dirname(file), { recursive: true })
    const r = await sharp(square)
      .resize(size, size)
      .linear(1.015, 0)
      .sharpen({ sigma: 0.4 })
      .webp({ quality, effort: 6 })
      .toFile(file)
    console.log(path.basename(file), Math.round(r.size / 1024), 'KB')
  }
}

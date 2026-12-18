// Converts the ChatGPT photo for Version 1 (five pets playing on white) into
// sized WebP files in public/hero-v1 (preloaded by index.html, so keep the
// widths in step with index.html and LandingV1/constants/heroContent.js).
// Usage: node scripts/optimize-hero-v1.mjs "<path to the PNG>"
import { mkdir, rm } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const src = process.argv[2]
if (!src) {
  console.error('Pass the path of the PNG.')
  process.exit(1)
}
const out = path.resolve('public/hero-v1')
await rm(out, { recursive: true, force: true })
await mkdir(out, { recursive: true })

for (const [w, quality] of [
  [640, 78],
  [960, 78],
  [1280, 78],
  [1600, 80],
]) {
  const info = await sharp(src)
    // Cut the empty white border so the pets fill their box.
    .trim({ background: '#ffffff', threshold: 18 })
    .resize({ width: w, kernel: 'lanczos3' })
    // The ChatGPT "white" is 253–254; lift it to pure #fff so the photo has
    // no visible edge on the white page.
    .linear(1.015, 0)
    .sharpen({ sigma: 0.4 })
    .webp({ quality, effort: 6, smartSubsample: true })
    .toFile(path.join(out, `pets-${w}.webp`))
  console.log(`pets-${w}.webp`, info.width, 'x', info.height, Math.round(info.size / 1024), 'KB')
}

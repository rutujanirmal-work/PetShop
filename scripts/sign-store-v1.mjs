// Writes the shop name on the blank green board of the store photo, then
// saves sized WebP copies to public/visit-v1/.
// Usage: node scripts/sign-store-v1.mjs "<storefront png>"
import sharp from 'sharp'

const src = process.argv[2]
const { width, height } = await sharp(src).metadata()
// Board found by colour: x 160–1302, y 44–198.
const cx = 731
const cy = 121
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
  <text x="${cx}" y="${cy}" text-anchor="middle" dominant-baseline="central"
        font-family="Georgia, 'Times New Roman', serif" font-size="96" fill="#fbf8ef" letter-spacing="1">
    Wag <tspan font-style="italic" fill="#bff5cf">&amp;</tspan> Whisker
  </text>
</svg>`
const signed = await sharp(src).composite([{ input: Buffer.from(svg) }]).png().toBuffer()
for (const w of [640, 960, 1280]) {
  const out = await sharp(signed).resize(w).webp({ quality: 78 }).toFile(`public/visit-v1/store-${w}.webp`)
  console.log(w, out.size)
}
await sharp(signed).extract({ left: 100, top: 0, width: 1250, height: 260 }).png().toFile(process.argv[3] || 'sign-check.png')

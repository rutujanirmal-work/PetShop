// Turns a flat magenta (#FF00FF) background into transparency, removes the
// pink fringe on edges, trims, and saves sized transparent WebPs.
// Usage: node scripts/key-magenta.mjs "<png>" public/folder/name "<check.png>"
import sharp from 'sharp'

const [src, outBase, check] = process.argv.slice(2)
const { data, info } = await sharp(src).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
for (let i = 0; i < data.length; i += 4) {
  const r = data[i], g = data[i + 1], b = data[i + 2]
  // How "magenta" a pixel is: red and blue high, green low.
  const m = Math.min(r, b) - g
  if (m > 90) data[i + 3] = 0
  else if (m > 25) {
    // un-mix the magenta: pixel = a*fg + (1-a)*#FF00FF  ->  solve for fg
    const a = Math.max(0.05, 1 - (m - 25) / 65)
    data[i + 3] = Math.round(255 * a)
    data[i] = Math.min(255, Math.max(0, (r - (1 - a) * 255) / a))
    data[i + 1] = Math.min(255, Math.max(0, g / a))
    data[i + 2] = Math.min(255, Math.max(0, (b - (1 - a) * 255) / a))
  } else if (m > 4) {
    // faint pink cast on fur edges: neutralise toward green level
    data[i] = Math.round(r - (m - 4))
    data[i + 2] = Math.round(b - (m - 4))
  }
}
const keyed = await sharp(data, { raw: info }).png().toBuffer()
const trimmed = await sharp(keyed).trim({ threshold: 1 }).png().toBuffer()
const meta = await sharp(trimmed).metadata()
console.log('trimmed', meta.width, meta.height)
for (const w of [480, 800, 1200]) {
  if (w > meta.width && w !== 480) continue
  const o = await sharp(trimmed).resize(w).webp({ quality: 82, alphaQuality: 90 }).toFile(`${outBase}-${w}.webp`)
  console.log(w, o.width, o.height, o.size)
}
if (check) await sharp(trimmed).flatten({ background: '#25d366' }).resize(900).png().toFile(check)

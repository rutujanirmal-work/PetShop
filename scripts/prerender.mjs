// Turns the landing routes into static HTML after `vite build`, so the hero
// paints before any JavaScript runs, then React hydrates it. Also inlines the
// CSS so it does not block the first paint.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = path.resolve('dist')
const serverDir = path.resolve('dist-server')
const { render } = await import(pathToFileURL(path.join(serverDir, 'entry-server.js')).href)

let template = await readFile(path.join(dist, 'index.html'), 'utf8')

// Inline the stylesheet, and preload the latin font files the hero uses so
// its text is drawn in the real font from the first paint.
const cssLink = template.match(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/)
let css = ''
if (cssLink) {
  css = await readFile(path.join(dist, cssLink[1]), 'utf8')
  template = template.replace(cssLink[0], () => `<!-- font-preloads --><style>${css}</style>`)
}
const fontPreloads = (names) =>
  names
    .map((name) => css.match(new RegExp(`/assets/${name}-[^)"']+\\.woff2`))?.[0])
    .filter(Boolean)
    .map((href) => `<link rel="preload" as="font" type="font/woff2" href="${href}" crossorigin>`)
    .join('')

// The page is fully pre-rendered, so the app script is only needed for
// interaction. Start it once the page has loaded, so it never competes with
// the hero image and fonts for bandwidth on slow phones.
const appScript = template.match(/<script type="module" crossorigin src="([^"]+)"><\/script>/)
if (appScript) {
  template = template.replace(
    appScript[0],
    () =>
      `<script>(function(){function s(){var e=document.createElement('script');e.type='module';e.src='${appScript[1]}';document.head.appendChild(e)}if(document.readyState==='complete')s();else addEventListener('load',s,{once:true})})()</script>`,
  )
}

// Route → output file. "/" shows Version 1 for now (see PAGES in App.jsx).
const ROUTES = {
  '/': 'index.html',
  '/v1': 'v1/index.html',
  '/v2': 'v2/index.html',
}

const V1_FONTS = ['fraunces-latin-opsz-normal', 'fraunces-latin-opsz-italic', 'instrument-sans-latin-wght-normal']
const V2_FONTS = ['bricolage-grotesque-latin-wght-normal', 'instrument-sans-latin-wght-normal']
const FONTS = { '/': V1_FONTS, '/v1': V1_FONTS, '/v2': V2_FONTS }

// index.html's <!-- route-head --> block is written for Version 1. Other
// versions add their own entry here to swap it.
const HEADS = {
  '/v2': `<meta name="theme-color" content="#c9300f" />
    <meta
      name="description"
      content="Wag &amp; Whisker, Pune: healthy pets, food, toys, grooming and vet care for dogs, cats, birds, fish, turtles, rabbits and cattle feed. Chat with us on WhatsApp."
    />
    <title>Wag &amp; Whisker | Complete Pet Store in Pune</title>
    <link rel="preload" as="image" href="/hero-v2/golden-800.webp" imagesrcset="/hero-v2/golden-480.webp 480w, /hero-v2/golden-800.webp 800w" imagesizes="(max-width: 1023px) 80vw, 36vw" fetchpriority="high" />`,
}

const rendered = Object.fromEntries(Object.keys(ROUTES).map((url) => [url, render(url)]))

for (const [url, file] of Object.entries(ROUTES)) {
  const paths = Object.keys(ROUTES).filter((other) => rendered[other] === rendered[url])
  let html = template
    .replace('<!-- font-preloads -->', () => fontPreloads(FONTS[url]))
    .replace('<div id="root"></div>', () => `<div id="root" data-paths="${paths.join(',')}">${rendered[url]}</div>`)
  if (HEADS[url]) html = html.replace(/<!-- route-head -->[\s\S]*?<!-- \/route-head -->/, () => HEADS[url])
  const out = path.join(dist, file)
  await mkdir(path.dirname(out), { recursive: true })
  await writeFile(out, html)
  console.log(`prerendered ${url} → dist/${file}`)
}

await rm(serverDir, { recursive: true, force: true })

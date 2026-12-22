import { useEffect, useRef, useState } from 'react'
import { SECTION_IDS, SITE, whatsappLink } from '../../common/constants/siteInfo'
import { WhatsAppIcon } from '../../LandingV1/components/V1Icons'
import { FOOD_WALL, FOODS, STEP_MS } from '../constants/foodWallContent'
import { SHELL } from '../constants/layout'
import { rupees } from '../constants/shopByCategoryContent'

const clamp01 = (v) => Math.min(1, Math.max(0, v))
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)

// Version 2, section 4: "Food they love". A wall of 20 photos of pets eating
// with one big card in the middle. The photos start as a messy stack in the
// middle and fly out to their places as you scroll (on desktop the section
// is pinned while that happens). Then the card steps to the next photo
// every 2 s (top-left first) and shows its food with an order button.
// Hovering the card pauses it; a photo click jumps to it.
function FoodWall() {
  const ref = useRef(null)
  const gridRef = useRef(null)
  const cardRef = useRef(null)
  const tilesRef = useRef([])
  const [active, setActive] = useState(0)
  const [spread, setSpread] = useState(false)
  const [seen, setSeen] = useState(false)
  const [hover, setHover] = useState(false)
  const [paused, setPaused] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const food = FOODS[active]
  const running = seen && spread && !hover && !paused

  // Scroll-driven stack → wall. Styles are written straight to the DOM on
  // each frame so React doesn't re-render while scrolling.
  useEffect(() => {
    const section = ref.current
    const grid = gridRef.current
    const card = cardRef.current
    const tiles = tilesRef.current
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const wide = window.matchMedia('(min-width: 1024px)')
    let offsets = []
    let raf = 0
    let lastSpread = null

    const measure = () => {
      const cx = grid.offsetWidth / 2
      const cy = grid.offsetHeight / 2
      offsets = tiles.map((t) => ({
        dx: t.offsetLeft + t.offsetWidth / 2 - cx,
        dy: t.offsetTop + t.offsetHeight / 2 - cy,
      }))
    }

    const progress = () => {
      if (still) return 1
      if (wide.matches) {
        // Pinned: the section is taller than the screen; use its extra height.
        const extra = section.offsetHeight - window.innerHeight
        return clamp01(-section.getBoundingClientRect().top / (extra * 0.8))
      }
      const top = grid.getBoundingClientRect().top
      return clamp01((window.innerHeight * 0.75 - top) / (window.innerHeight * 0.55))
    }

    const apply = () => {
      raf = 0
      const p = progress()
      const e = ease(p)
      const k = 1 - e
      tiles.forEach((t, i) => {
        const o = offsets[i]
        if (!o) return
        const rot = ((i * 37) % 23) - 11
        const jx = ((i * 13) % 9) - 4
        const jy = ((i * 7) % 9) - 4
        t.style.transform = k > 0.001 ? `translate(${k * (jx * 3 - o.dx)}px, ${k * (jy * 3 - o.dy)}px) rotate(${k * rot}deg) scale(${1 + k * 0.25})` : ''
        t.style.zIndex = k > 0.001 ? String(10 + i) : ''
      })
      const c = clamp01((p - 0.7) / 0.3)
      card.style.opacity = String(c)
      card.style.transform = c < 1 ? `scale(${0.94 + c * 0.06})` : ''
      card.style.pointerEvents = c > 0.5 ? '' : 'none'
      const isSpread = p >= 0.98
      if (isSpread !== lastSpread) {
        lastSpread = isSpread
        setSpread(isSpread)
      }
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(apply)
    }
    const onResize = () => {
      measure()
      onScroll()
    }

    measure()
    apply()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    const ro = new ResizeObserver(onResize)
    ro.observe(grid)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      ro.disconnect()
    }
  }, [])

  // Start only when the section is on screen (reduced motion starts paused).
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!running) return undefined
    const t = setTimeout(() => setActive((i) => (i + 1) % FOODS.length), STEP_MS)
    return () => clearTimeout(t)
  }, [running, active])

  return (
    <section
      ref={ref}
      id={SECTION_IDS.food}
      aria-labelledby="food-title"
      className="relative motion-safe:lg:h-[190svh]"
    >
      <div
        className={`${SHELL} pt-16 pb-14 motion-safe:lg:sticky motion-safe:lg:top-0 motion-safe:lg:flex motion-safe:lg:h-svh motion-safe:lg:flex-col motion-safe:lg:justify-center lg:pt-[clamp(3rem,9svh,5rem)] lg:pb-[clamp(1.25rem,3svh,3rem)]`}
      >
      <div className="text-center">
        <p className="text-sm font-semibold text-flame-600">{FOOD_WALL.kicker}</p>
        <h2
          id="food-title"
          className="mt-1 font-grotesk text-[clamp(2.1rem,7.5vw,2.8rem)] font-extrabold leading-[0.98] tracking-[-0.04em] lg:text-[clamp(2.2rem,3vw,3rem)]"
        >
          {FOOD_WALL.title} <span className="text-flame-600">{FOOD_WALL.titleEm}</span>
        </h2>
      </div>

      <div ref={gridRef} className="relative mt-6 grid grid-cols-5 gap-2 sm:gap-3 lg:mt-[clamp(1rem,3svh,1.5rem)] lg:grid-cols-8 lg:grid-rows-[clamp(5.5rem,16svh,9rem)_clamp(12rem,36svh,18rem)_clamp(5.5rem,16svh,9rem)] lg:gap-[clamp(0.5rem,0.9vw,0.8rem)]">
        {/* Centre card: placed first so the photos flow around it. */}
        <article
          ref={cardRef}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          className="relative col-span-5 mb-2 grid grid-cols-[minmax(0,9rem)_1fr] overflow-hidden rounded-[1.5rem] border border-navy-900/10 bg-white sm:grid-cols-[minmax(0,12rem)_1fr] lg:col-span-4 lg:col-start-3 lg:row-start-2 lg:mb-0 lg:grid-cols-[auto_1fr] lg:grid-rows-1"
        >
          <img
            key={`p${active}`}
            src={food.src}
            srcSet={food.srcSet}
            sizes="(min-width: 1024px) 15vw, 40vw"
            alt={food.alt}
            width="480"
            height="480"
            decoding="async"
            className="v2-fade aspect-square h-full w-full object-cover lg:w-auto"
          />
          <div key={`i${active}`} aria-live={running ? 'off' : 'polite'} className="v2-fade flex min-w-0 flex-col justify-center gap-1 p-3.5 [&>*]:shrink-0 sm:p-5 lg:gap-[clamp(0.15rem,0.6svh,0.4rem)] lg:px-[clamp(1rem,1.6vw,1.5rem)] lg:py-3">
            <p className="flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-flame-600">
              {FOOD_WALL.nowLabel}
              <span className="tabular-nums text-navy-700/70">
                {String(active + 1).padStart(2, '0')}/{FOODS.length}
              </span>
            </p>
            <h3 className="font-grotesk text-[clamp(1.15rem,1.6vw,1.45rem)] font-extrabold leading-tight tracking-[-0.03em]">{food.name}</h3>
            <p className="line-clamp-3 text-[0.88rem] lg:line-clamp-2 leading-snug text-navy-700">{food.info}</p>
            <ul className="flex flex-wrap gap-1">
              {food.pets.map((p) => (
                <li key={p} className="rounded-full bg-flame-50 px-2 py-0.5 text-[0.72rem] font-semibold text-flame-700">
                  {p}
                </li>
              ))}
              <li className="rounded-full bg-navy-900/5 px-2 py-0.5 text-[0.72rem] font-semibold text-navy-700">{food.pack}</li>
            </ul>
            <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <p className="font-grotesk text-[1.35rem] font-extrabold text-flame-600">{rupees(food.price)}</p>
              <a
                href={whatsappLink(`Hi ${SITE.name}, I'd like to order ${food.name} (${food.pack}, ${rupees(food.price)}).`)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] py-1.5 pl-1.5 pr-4 text-[0.88rem] font-semibold text-white transition-colors hover:bg-[#1ea952]"
              >
                <span className="grid size-7 place-items-center rounded-full bg-white/20">
                  <WhatsAppIcon className="size-4" />
                </span>
                Order on WhatsApp
                <span className="sr-only"> (opens WhatsApp in a new tab)</span>
              </a>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? FOOD_WALL.play : FOOD_WALL.pause}
            className="absolute right-3 top-3 grid size-8 place-items-center rounded-full bg-navy-900/5 text-navy-900 transition-colors hover:bg-navy-900 hover:text-white"
          >
            {paused ? (
              <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className="size-3.5"><path d="M5 3.5v9l7-4.5z" /></svg>
            ) : (
              <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className="size-3.5"><path d="M4.5 3h2.5v10H4.5zM9 3h2.5v10H9z" /></svg>
            )}
          </button>
          <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1 bg-flame-50">
            <span
              key={`b${active}`}
              className="v2-fill block h-full origin-left bg-flame-500"
              style={{ '--fill-ms': `${STEP_MS}ms`, animationPlayState: running ? 'running' : 'paused' }}
            />
          </span>
        </article>

        {FOODS.map((f, i) => (
          <button
            key={f.src}
            ref={(el) => {
              tilesRef.current[i] = el
            }}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`Show ${f.name}`}
            aria-pressed={i === active}
            className={`relative aspect-square overflow-hidden rounded-xl transition-[box-shadow,opacity] duration-300 sm:rounded-2xl lg:aspect-auto lg:rounded-[1.25rem] ${
              spread && i === active ? 'ring-[3px] ring-flame-500 ring-offset-2' : 'hover:opacity-90'
            }`}
          >
            <img src={f.src} alt="" width="480" height="480" loading="lazy" decoding="async" sizes="(min-width: 1024px) 11vw, 20vw" className="size-full object-cover" />
          </button>
        ))}
      </div>
      </div>
    </section>
  )
}

export default FoodWall

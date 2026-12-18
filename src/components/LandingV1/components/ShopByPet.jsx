import { useEffect, useRef, useState } from 'react'
import { SECTION_IDS, SITE, whatsappLink } from '../../common/constants/siteInfo'
import { SHELL } from '../constants/layout'
import { PET_AISLES, SHOP_BY_PET } from '../constants/shopByPetContent'
import { ArrowIcon, PawIcon, WhatsAppIcon } from './V1Icons'

const CYCLE_MS = 2000

const askFor = (pet) =>
  whatsappLink(`Hi ${SITE.name}, I'm looking for ${pet.name.toLowerCase()}${pet.tag ? '' : ' products'}. What do you have in stock?`)

// Small line icons for the info groups (pets, food, accessories, care).
const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' }
const GROUP_ICONS = {
  'Pets available': (c) => <PawIcon className={c} />,
  Food: (c) => (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={c}>
      <path {...line} d="M3 11h18a9 9 0 0 1-18 0zM8 7c0-1.5 1-2 1-3.5M12 7c0-1.5 1-2 1-3.5M16 7c0-1.5 1-2 1-3.5" />
    </svg>
  ),
  Feed: (c) => GROUP_ICONS.Food(c),
  Accessories: (c) => (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={c}>
      <path {...line} d="M5 8h14l-1 12H6L5 8zM9 8a3 3 0 0 1 6 0" />
    </svg>
  ),
  Care: (c) => (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={c}>
      <path {...line} d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
    </svg>
  ),
  Supplements: (c) => GROUP_ICONS.Care(c),
}

// Round pet photo with a ring; on the active one a green ring fills up over
// the 2-second cycle, like a story.
function StoryCircle({ pet, active, running, onPick }) {
  return (
    <button
      type="button"
      onClick={onPick}
      aria-pressed={active}
      className={`story group flex shrink-0 snap-start flex-col items-center gap-2 ${active ? 'is-active' : ''}`}
    >
      <span className="story-disc relative grid size-[4.5rem] place-items-center sm:size-20">
        <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-0 size-full -rotate-90">
          <circle cx="50" cy="50" r="47" fill="none" strokeWidth="2.5" className="stroke-paper-200" />
          {active && (
            <circle
              key={running ? 'run' : 'hold'}
              cx="50"
              cy="50"
              r="47"
              fill="none"
              strokeWidth="3.5"
              strokeLinecap="round"
              pathLength="1"
              className={`story-ring stroke-wa-500 ${running ? 'is-running' : ''}`}
            />
          )}
        </svg>
        <img
          src={pet.thumb}
          width="360"
          height="360"
          alt=""
          loading="lazy"
          decoding="async"
          className="size-[90%] rounded-full bg-white object-contain"
        />
      </span>
      <span className="story-label text-[0.85rem] font-medium text-ink-500 transition-colors group-hover:text-ink-900">
        {pet.short ?? pet.name}
      </span>
    </button>
  )
}

// Version 1, section 2: "Pick your pet". A row of story circles; every
// 2 seconds (while the section is on screen) the next pet comes up, with its
// big photo, what we stock and a WhatsApp button. Hovering the circles pauses
// the cycle; clicking one jumps to it.
function ShopByPet() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [inView, setInView] = useState(false)
  // Only rendered in the browser (LazySection), so window is there.
  const [reduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const sectionRef = useRef(null)
  const rowRef = useRef(null)
  const pet = PET_AISLES[active]
  const running = inView && !paused && !reduced

  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 })
    if (sectionRef.current) io.observe(sectionRef.current)
    return () => io.disconnect()
  }, [])

  // Restarts on every change of pet, so a click gets a full 2 seconds too.
  useEffect(() => {
    if (!running) return
    const id = window.setTimeout(() => setActive((i) => (i + 1) % PET_AISLES.length), CYCLE_MS)
    return () => window.clearTimeout(id)
  }, [running, active])

  // Phones: the circle row scrolls sideways, so keep the active one in view.
  useEffect(() => {
    const row = rowRef.current
    if (!row || row.scrollWidth <= row.clientWidth) return
    const el = row.children[active]
    row.scrollTo({ left: el.offsetLeft - row.clientWidth / 2 + el.clientWidth / 2, behavior: 'smooth' })
  }, [active])

  return (
    <section
      ref={sectionRef}
      id={SECTION_IDS.pets}
      aria-labelledby="shop-by-pet-title"
      className={`${SHELL} pb-16 pt-10 sm:pb-20 sm:pt-12 lg:pb-16 lg:pt-6`}
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
        <h2
          id="shop-by-pet-title"
          className="font-display text-[clamp(2.4rem,8vw,3.2rem)] font-[380] leading-none tracking-[-0.03em] text-ink-900 [font-variation-settings:'opsz'_144] lg:text-[clamp(2.6rem,3.6vw,3.8rem)]"
        >
          {SHOP_BY_PET.title} <em className="font-[340] text-wa-600">{SHOP_BY_PET.titleEm}</em>
        </h2>
        <p className="max-w-sm text-[1.02rem] leading-relaxed text-ink-700 lg:pb-1 lg:text-right">{SHOP_BY_PET.intro}</p>
      </div>

      {/* ---- Story circles ---- */}
      <div
        ref={rowRef}
        className="no-scrollbar -mx-4 mt-8 flex snap-x gap-5 overflow-x-auto px-4 pb-1 pt-1 sm:-mx-8 sm:px-8 lg:mx-0 lg:mt-6 lg:justify-between lg:overflow-visible lg:px-0"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        {PET_AISLES.map((p, i) => (
          <StoryCircle key={p.name} pet={p} active={i === active} running={running} onPick={() => setActive(i)} />
        ))}
      </div>

      {/* ---- The active pet ---- */}
      <div className="mt-8 grid items-center gap-6 border-t border-paper-200 pt-8 lg:mt-5 lg:grid-cols-12 lg:gap-12 lg:pt-5">
        {/* stacked photos, only the active one shows */}
        <div className="relative mx-auto aspect-square w-[70%] max-w-[22rem] lg:col-span-5 lg:w-full lg:max-w-[min(100%,40svh)]">
          {PET_AISLES.map((p, i) => (
            <img
              key={p.name}
              src={p.src}
              srcSet={p.srcSet}
              sizes="(max-width: 1023px) 70vw, 30vw"
              width="640"
              height="640"
              alt={i === active ? p.alt : ''}
              loading="lazy"
              decoding="async"
              className={`sp-photo absolute inset-0 size-full object-contain ${i === active ? 'is-active' : ''}`}
            />
          ))}
        </div>

        <div key={active} className="sp-details lg:col-span-7" aria-live="polite">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <h3 className="font-display text-[2rem] leading-none tracking-[-0.02em] text-ink-900 [font-variation-settings:'opsz'_96] lg:text-[2.6rem]">
              {pet.name}
            </h3>
            {pet.tag && (
              <span className="rounded-full border border-wa-500/50 px-3 py-1 text-xs font-semibold text-wa-700">{pet.tag}</span>
            )}
            <span className="text-sm text-ink-500">
              <span className="font-semibold text-ink-900">{pet.count}</span> products
            </span>
          </div>

          <p className="mt-3 max-w-lg text-[1.02rem] leading-relaxed text-ink-700">{pet.line}</p>

          {/* What we sell, in plain groups */}
          <dl className="mt-4 grid gap-x-8 gap-y-3.5 sm:grid-cols-2">
            {pet.groups.map((g) => (
              <div key={g.label} className="flex gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-wa-100 text-wa-700">
                  {GROUP_ICONS[g.label]?.('size-[1.1rem]')}
                </span>
                <div>
                  <dt className="text-[0.95rem] font-semibold text-ink-900">{g.label}</dt>
                  <dd className="mt-0.5 text-sm leading-snug text-ink-500">{g.items}</dd>
                </div>
              </div>
            ))}
          </dl>

          <div className="mt-5 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a
              href={askFor(pet)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-wa-500 px-6 py-3 text-[0.95rem] font-semibold text-ink-900 transition-colors hover:bg-wa-600"
            >
              <WhatsAppIcon className="size-[1.05rem]" />
              Ask about {pet.name.toLowerCase()}
              <span className="sr-only"> on WhatsApp (opens in a new tab)</span>
            </a>
            {!pet.tag && (
              <a href={`#${SECTION_IDS.meet}`} className="cover-line group inline-flex items-center gap-2 text-[0.95rem] font-medium text-ink-900">
                <span className="ink-underline">Meet the pets in store</span>
                <ArrowIcon className="arrow size-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ShopByPet

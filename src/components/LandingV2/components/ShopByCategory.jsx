import { useRef, useState } from 'react'
import { SECTION_IDS, whatsappLink } from '../../common/constants/siteInfo'
import { WhatsAppIcon } from '../../LandingV1/components/V1Icons'
import { CATEGORIES, SHOP_BY_CATEGORY, rupees } from '../constants/shopByCategoryContent'
import { SHELL } from '../constants/layout'

const photo = (cat, kind, n) => ({
  src: `/shop-v2/${cat}-${kind}-${n}-480.webp`,
  srcSet: `/shop-v2/${cat}-${kind}-${n}-480.webp 480w, /shop-v2/${cat}-${kind}-${n}-640.webp 640w`,
})
const SIZES = '(min-width: 1024px) 22vw, 46vw'

// One product: the cream product photo, swapped for a photo of a pet using
// it on hover (desktop) or on tap (phones, through the photo button).
function ProductCard({ cat, item, n }) {
  const [inUse, setInUse] = useState(false)
  const product = photo(cat, 'products', n)
  const pet = photo(cat, 'pets', n)

  return (
    <li className="group v2-rise flex flex-col" style={{ animationDelay: `${(n - 1) * 70}ms` }}>
      <button
        type="button"
        aria-pressed={inUse}
        aria-label={`${item.name}: ${inUse ? 'show the product' : 'see it in use'}`}
        onClick={() => setInUse((v) => !v)}
        className="relative block aspect-square w-full overflow-hidden rounded-[1.5rem] bg-[#f5eee4] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-flame-500"
      >
        <img
          {...product}
          sizes={SIZES}
          alt={item.alt}
          width="480"
          height="480"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 size-full object-contain transition-transform duration-700 ease-[cubic-bezier(.2,.7,.1,1)] group-hover:scale-105"
        />
        <img
          {...pet}
          sizes={SIZES}
          alt={item.useAlt}
          width="480"
          height="480"
          loading="lazy"
          decoding="async"
          className={`absolute inset-0 size-full object-cover transition-opacity duration-500 ease-out group-hover:opacity-100 ${inUse ? 'opacity-100' : 'opacity-0'}`}
        />
        <span
          aria-hidden="true"
          className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[0.72rem] font-semibold text-navy-900 backdrop-blur-sm"
        >
          <span className={`size-1.5 rounded-full bg-flame-500 transition-colors group-hover:bg-[#1ea952] ${inUse ? 'bg-[#1ea952]' : ''}`} />
          <span className={`group-hover:hidden ${inUse ? 'hidden' : ''}`}>See it in use</span>
          <span className={`hidden group-hover:inline ${inUse ? 'inline' : ''}`}>In use</span>
        </span>
      </button>

      <h3 className="mt-3 text-[0.98rem] font-semibold leading-snug">{item.name}</h3>
      <p className="mt-0.5 text-[0.82rem] leading-snug text-navy-700">{item.info}</p>
      <div className="mt-2 flex items-center justify-between gap-2">
        <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1.5">
          <p className="font-grotesk text-[1.15rem] font-extrabold tracking-[-0.02em] text-flame-600">{rupees(item.price)}</p>
          <p className="flex flex-wrap gap-1" aria-label="Made for">
            {item.pets.map((p) => (
              <span key={p} className="rounded-full border border-navy-900/12 px-2 py-0.5 text-[0.7rem] font-medium text-navy-700">
                {p}
              </span>
            ))}
          </p>
        </div>
        <a
          href={whatsappLink(`Hi Wag & Whisker, I'd like to order the ${item.name} (${rupees(item.price)}). Is it in stock?`)}
          target="_blank"
          rel="noreferrer"
          className="grid size-9 shrink-0 place-items-center rounded-full bg-[#25D366] text-white transition-colors hover:bg-[#1ea952]"
        >
          <WhatsAppIcon className="size-[1.1rem]" />
          <span className="sr-only">Order {item.name} on WhatsApp (opens in a new tab)</span>
        </a>
      </div>
    </li>
  )
}

// Version 2, section 2: "Shop by category". Category tabs over a row of four
// products; each product photo turns into a photo of a pet using it.
function ShopByCategory() {
  const [active, setActive] = useState(0)
  const tabs = useRef([])
  const cat = CATEGORIES[active]

  // Arrow keys move between tabs (WAI-ARIA tabs pattern).
  const onKey = (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    const next = (active + step + CATEGORIES.length) % CATEGORIES.length
    setActive(next)
    tabs.current[next]?.focus()
  }

  return (
    <section id={SECTION_IDS.shop} aria-labelledby="shop-cat-title" className={`${SHELL} pt-16 pb-14 lg:pt-[clamp(3rem,9svh,5rem)] lg:pb-[clamp(1.25rem,3svh,3rem)]`}>
      <div className="flex flex-col items-center text-center">
        <p className="inline-flex items-center gap-2 rounded-full bg-flame-50 px-3 py-1 text-[0.8rem] font-semibold text-flame-700">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-flame-500" />
          {SHOP_BY_CATEGORY.kicker}
        </p>
        <h2
          id="shop-cat-title"
          className="mt-2.5 font-grotesk text-[clamp(2.2rem,8vw,3rem)] font-extrabold leading-[0.95] tracking-[-0.04em] lg:text-[clamp(2.4rem,3.4vw,3.4rem)]"
        >
          {SHOP_BY_CATEGORY.title} <span className="text-flame-600">{SHOP_BY_CATEGORY.titleEm}</span>
        </h2>
        <p className="mt-2 max-w-xl text-[0.98rem] leading-relaxed text-navy-700">
          <span className="hidden lg:inline">{SHOP_BY_CATEGORY.text}</span>
          <span className="lg:hidden">{SHOP_BY_CATEGORY.hint}. Order any of it on WhatsApp.</span>
        </p>
      </div>

      <div
        role="tablist"
        aria-label="Product categories"
        onKeyDown={onKey}
        className="-mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0 lg:mt-[clamp(0.9rem,2.6svh,1.5rem)]"
      >
        {CATEGORIES.map((c, i) => (
          <button
            key={c.id}
            ref={(el) => (tabs.current[i] = el)}
            type="button"
            role="tab"
            id={`cat-tab-${c.id}`}
            aria-selected={i === active}
            aria-controls="cat-panel"
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={`shrink-0 rounded-full border px-4 py-2 text-[0.9rem] font-semibold transition-colors ${
              i === active
                ? 'border-navy-900 bg-navy-900 text-white'
                : 'border-navy-900/15 bg-white text-navy-900 hover:border-flame-500 hover:text-flame-700'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <ul
        key={cat.id}
        id="cat-panel"
        role="tabpanel"
        aria-labelledby={`cat-tab-${cat.id}`}
        className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 lg:mt-[clamp(1rem,3.5svh,1.75rem)] lg:grid-cols-[repeat(4,minmax(0,clamp(11.5rem,33svh,19rem)))] lg:justify-center lg:gap-x-[clamp(1rem,1.8vw,1.75rem)]"
      >
        {cat.items.map((item, i) => (
          <ProductCard key={item.name} cat={cat.id} item={item} n={i + 1} />
        ))}
      </ul>
    </section>
  )
}

export default ShopByCategory

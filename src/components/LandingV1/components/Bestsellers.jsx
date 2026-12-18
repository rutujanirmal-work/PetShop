import { useState } from 'react'
import { SECTION_IDS, SITE, whatsappLink } from '../../common/constants/siteInfo'
import { SHELL } from '../constants/layout'
import { BESTSELLERS, PRODUCTS } from '../constants/bestsellersContent'
import { WhatsAppIcon } from './V1Icons'

const rupees = (n) => `₹${n.toLocaleString('en-IN')}`
const buyLink = (p) => whatsappLink(`Hi ${SITE.name}, I'd like to order the ${p.name} (${p.size}) for ${rupees(p.price)}. Is it available?`)
const offPct = (p) => Math.round(((p.mrp - p.price) / p.mrp) * 100)

function Star({ className = '' }) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M10 1.8l2.5 5.2 5.7.8-4.1 4 1 5.7L10 14.8l-5.1 2.7 1-5.7-4.1-4 5.7-.8z" />
    </svg>
  )
}

// Version 1, section 5: "Bestsellers". Laid out like a music chart: a
// numbered top-6 list on the right, and on the left a big stage that shows
// whichever row is being looked at (hover, focus or tap), with its price,
// rating and a WhatsApp order button. On phones the stage is hidden and every
// row carries its own order button.
function Bestsellers() {
  const [active, setActive] = useState(0)
  const p = PRODUCTS[active]

  return (
    <section id={SECTION_IDS.shop} aria-labelledby="bestsellers-title" className={`${SHELL} pb-16 pt-10 sm:pb-20 lg:pb-14 lg:pt-8`}>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-wa-700">{BESTSELLERS.kicker} · {BESTSELLERS.updated}</p>
          <h2
            id="bestsellers-title"
            className="mt-2 font-display text-[clamp(2.4rem,8vw,3.2rem)] font-[380] leading-none tracking-[-0.03em] text-ink-900 [font-variation-settings:'opsz'_144] lg:text-[clamp(2.6rem,3.6vw,3.8rem)]"
          >
            {BESTSELLERS.title} <em className="font-[340] text-wa-600">{BESTSELLERS.titleEm}</em>
          </h2>
        </div>
        <p className="max-w-sm text-[1.02rem] leading-relaxed text-ink-700 lg:text-right">{BESTSELLERS.intro}</p>
      </div>

      <div className="mt-7 grid gap-8 lg:mt-5 lg:grid-cols-12 lg:gap-10">
        {/* Stage: the product being looked at */}
        <div className="relative hidden overflow-hidden rounded-[2rem] border border-paper-200 bg-white p-6 lg:col-span-5 lg:flex lg:flex-col">
          
          <div className="relative mx-auto mt-2 aspect-square h-[clamp(9rem,30svh,17rem)]">
            <div className="absolute inset-[6%] rounded-full bg-wa-100/70" aria-hidden="true" />
            {PRODUCTS.map((item, i) => (
              <img
                key={item.slug}
                src={item.src}
                srcSet={item.srcSet}
                sizes="20vw"
                width="640"
                height="640"
                alt={i === active ? item.name : ''}
                loading="lazy"
                decoding="async"
                className={`sp-photo absolute inset-0 size-full object-contain mix-blend-multiply ${i === active ? 'is-active' : ''}`}
              />
            ))}
          </div>

          <div key={active} className="ff-result relative mt-auto pt-4">
            <div className="flex items-center gap-2 text-sm text-ink-700">
              <Star className="size-4 text-[#f5a524]" />
              <span className="font-semibold text-ink-900">{p.rating}</span>
              <span>({p.reviews} reviews)</span>
              <span className="text-paper-200">|</span>
              <span>{p.sold} sold this month</span>
            </div>
            <p className="mt-1.5 text-sm text-ink-500">{p.note}</p>
            <div className="mt-4 flex items-center justify-between gap-4">
              <p className="flex items-baseline gap-2">
                <span className="text-2xl font-semibold text-ink-900">{rupees(p.price)}</span>
                <span className="text-sm text-ink-500 line-through">{rupees(p.mrp)}</span>
                <span className="rounded-full bg-wa-100 px-2 py-0.5 text-xs font-semibold text-wa-700">{offPct(p)}% off</span>
              </p>
              <a
                href={buyLink(p)}
                target="_blank"
                rel="noreferrer"
                className="btn-shine inline-flex shrink-0 items-center gap-2 rounded-full bg-wa-500 px-5 py-3 text-[0.92rem] font-semibold text-ink-900"
              >
                <WhatsAppIcon className="size-5" />
                Buy on WhatsApp
                <span className="sr-only">: {p.name} (opens in a new tab)</span>
              </a>
            </div>
          </div>
        </div>

        {/* The chart */}
        <ol className="lg:col-span-7">
          {PRODUCTS.map((item, i) => {
            const on = i === active
            return (
              <li
                key={item.slug}
                onMouseEnter={() => setActive(i)}
                className={`group relative flex items-center gap-3 border-b border-paper-200 py-2.5 transition-colors first:border-t sm:gap-4 lg:py-[clamp(0.3rem,0.9svh,0.6rem)] ${
                  on ? 'lg:bg-wa-100/40' : ''
                }`}
              >
                <span
                  className={`w-9 shrink-0 text-center font-display text-[1.7rem] leading-none tabular-nums transition-colors sm:w-11 sm:text-[2rem] ${
                    on ? 'text-wa-600' : 'text-ink-900/25'
                  }`}
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <img
                  src={`/products-v1/${item.slug}-360.webp`}
                  alt=""
                  width="360"
                  height="360"
                  loading="lazy"
                  decoding="async"
                  className="size-14 shrink-0 rounded-xl border border-paper-200 bg-white object-contain p-1 lg:size-12"
                />
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  aria-pressed={on}
                  className="min-w-0 flex-1 text-left after:absolute after:inset-0 lg:after:content-['']"
                >
                  <span className="block text-[0.98rem] font-semibold leading-snug text-ink-900">
                    <span className="sr-only">Number {i + 1}: </span>
                    {item.name}
                  </span>
                  <span className="mt-0.5 flex flex-wrap items-center gap-x-2 text-xs text-ink-500">
                    <span>
                      {item.pet} · {item.size}
                    </span>
                    <span className="inline-flex items-center gap-0.5 text-ink-700">
                      <Star className="size-3 text-[#f5a524]" />
                      {item.rating}
                    </span>
                    <span className="hidden sm:inline">{item.sold} sold</span>
                  </span>
                </button>
                <span className="shrink-0 text-right">
                  <span className="block text-[0.98rem] font-semibold text-ink-900">{rupees(item.price)}</span>
                  <span className="block text-xs text-ink-500 line-through">{rupees(item.mrp)}</span>
                </span>
                <a
                  href={buyLink(item)}
                  target="_blank"
                  rel="noreferrer"
                  className="relative z-10 grid size-10 shrink-0 place-items-center rounded-full bg-wa-500 text-ink-900 lg:hidden"
                >
                  <WhatsAppIcon className="size-5" />
                  <span className="sr-only">Buy {item.name} on WhatsApp (opens in a new tab)</span>
                </a>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

export default Bestsellers

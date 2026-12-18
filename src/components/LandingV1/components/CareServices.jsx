import { useState } from 'react'
import { SECTION_IDS, SITE, whatsappLink } from '../../common/constants/siteInfo'
import { SHELL } from '../constants/layout'
import { CARE, SERVICES } from '../constants/careContent'
import { WhatsAppIcon } from './V1Icons'

const rupees = (n) => `₹${n.toLocaleString('en-IN')}`
const bookLink = (s, day, pet) =>
  whatsappLink(
    `Hi ${SITE.name}, I'd like to book ${s.name.toLowerCase()}${pet ? ` for my ${pet.toLowerCase()}` : ''}${day ? `, ${day.toLowerCase()}` : ''}. Please share the free time slots.`,
  )

function CheckIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true" className={className}>
      <path d="M4.5 10.5l3.5 3.5 7.5-8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

const TILE = 'relative overflow-hidden rounded-[1.75rem] border border-paper-200 bg-white transition-[border-color,box-shadow] duration-300 hover:border-wa-500/60 hover:shadow-[0_18px_40px_-26px_rgb(21_19_28/0.35)]'

function Includes({ items, className = '' }) {
  return (
    <ul className={`space-y-1 ${className}`}>
      {items.map((it) => (
        <li key={it} className="flex items-start gap-1.5 text-sm leading-snug text-ink-700">
          <CheckIcon className="mt-0.5 size-3.5 shrink-0 text-wa-700" />
          {it}
        </li>
      ))}
    </ul>
  )
}

function PriceAndBook({ s }) {
  return (
    <div className="mt-auto flex items-center justify-between gap-3 pt-3">
      <p className="text-sm text-ink-500">
        from <span className="text-lg font-semibold text-ink-900">{rupees(s.from)}</span>
      </p>
      <a
        href={bookLink(s)}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-1.5 rounded-full border border-ink-900/15 px-3.5 py-1.5 text-sm font-semibold text-ink-900 transition-colors hover:border-wa-500 hover:bg-wa-500"
      >
        <WhatsAppIcon className="size-4" />
        Book
        <span className="sr-only"> {s.name} on WhatsApp (opens in a new tab)</span>
      </a>
    </div>
  )
}

function Photo({ s, className }) {
  return (
    <img
      src={s.src}
      srcSet={s.srcSet}
      sizes="(max-width: 1023px) 40vw, 18vw"
      width="640"
      height="640"
      alt=""
      loading="lazy"
      decoding="async"
      className={`object-contain ${className}`}
    />
  )
}

// Version 1, section 6: "Care & maintenance". A bento grid: grooming gets the
// big tile, vet, aquarium cleaning and boarding get smaller ones, and a dark
// tile lets the visitor pick a service and a day and book on WhatsApp.
function CareServices() {
  const [svc, setSvc] = useState(0)
  const [day, setDay] = useState(0)
  const [pet, setPet] = useState(0)
  const chosen = SERVICES[svc]
  const pickService = (i) => {
    setSvc(i)
    setPet(0)
  }
  const [main, ...rest] = SERVICES

  return (
    <section id={SECTION_IDS.care} aria-labelledby="care-title" className={`${SHELL} pb-16 pt-10 sm:pb-20 lg:pb-12 lg:pt-6`}>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-wa-700">{CARE.kicker}</p>
          <h2
            id="care-title"
            className="mt-2 font-display text-[clamp(2.4rem,8vw,3.2rem)] font-[380] leading-none tracking-[-0.03em] text-ink-900 [font-variation-settings:'opsz'_144] lg:text-[clamp(2.6rem,3.6vw,3.8rem)]"
          >
            {CARE.title} <em className="font-[340] text-wa-600">{CARE.titleEm}</em>
          </h2>
        </div>
        <p className="max-w-sm text-[1.02rem] leading-relaxed text-ink-700 lg:text-right">{CARE.intro}</p>
      </div>

      <div className="mt-7 grid gap-4 lg:mt-4 lg:h-[clamp(26rem,70svh,36rem)] lg:grid-cols-12 lg:grid-rows-[0.88fr_1.12fr]">
        {/* Grooming: the big tile */}
        <article className={`${TILE} flex flex-col p-5 sm:p-6 lg:col-span-4 lg:row-span-2`}>
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="rounded-full bg-wa-500 px-2.5 py-1 text-xs font-semibold text-ink-900">{main.tag}</span>
              <h3 className="mt-3 font-display text-[1.9rem] leading-none tracking-[-0.02em] text-ink-900 [font-variation-settings:'opsz'_96]">
                {main.name}
              </h3>
              <p className="mt-1.5 text-sm text-ink-500">
                {main.for} · {main.time}
              </p>
            </div>
          </div>
          <div className="mt-4 flex flex-1 items-center gap-3">
            <Includes items={main.includes} className="min-w-0 flex-1" />
            <div className="relative aspect-square w-[48%] shrink-0">
              <div className="absolute inset-[4%] rounded-full bg-wa-100/80" aria-hidden="true" />
              <Photo s={main} className="absolute inset-0 size-full mix-blend-multiply" />
            </div>
          </div>
          <PriceAndBook s={main} />
        </article>

        {/* Smaller tiles */}
        {rest.map((s) => (
          <article
            key={s.slug}
            className={`${TILE} flex gap-3 p-5 lg:col-span-4 lg:py-4`}
          >
            <div className="flex min-w-0 flex-1 flex-col">
              <h3 className="font-display text-[1.3rem] leading-tight tracking-[-0.01em] text-ink-900 [font-variation-settings:'opsz'_72]">
                {s.name}
              </h3>
              <p className="mt-0.5 text-xs text-ink-500">
                {s.for} · {s.time}
              </p>
              <Includes items={s.includes} className="mt-2.5" />
              <PriceAndBook s={s} />
            </div>
            <Photo s={s} className={`shrink-0 self-center size-24 mix-blend-multiply sm:size-28`} />
          </article>
        ))}

        {/* Book a slot */}
        <div className="flex flex-col rounded-[1.75rem] bg-ink-900 p-5 text-white lg:col-span-4 lg:py-4">
          <p className="font-display text-[1.3rem] leading-tight [font-variation-settings:'opsz'_72]">
            {CARE.whenTitle} <span className="font-sans text-xs text-white/60">· {CARE.whenHint}</span>
          </p>
                    <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="Service">
            {SERVICES.map((s, i) => (
              <button
                key={s.slug}
                type="button"
                aria-pressed={i === svc}
                onClick={() => pickService(i)}
                className={`rounded-full px-2.5 py-1 text-xs font-medium transition-colors ${
                  i === svc ? 'bg-white text-ink-900' : 'bg-white/10 text-white/80 hover:bg-white/20'
                }`}
              >
                {s.short}
              </button>
            ))}
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5" role="group" aria-label="Your pet">
            {chosen.pets.map((pt, i) => (
              <button
                key={pt}
                type="button"
                aria-pressed={i === pet}
                onClick={() => setPet(i)}
                className={`rounded-full px-2.5 py-1 text-xs font-medium transition-colors ${
                  i === pet ? 'bg-white text-ink-900' : 'bg-white/10 text-white/80 hover:bg-white/20'
                }`}
              >
                {pt}
              </button>
            ))}
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5" role="group" aria-label="Day">
            {CARE.whenOptions.map((d, i) => (
              <button
                key={d}
                type="button"
                aria-pressed={i === day}
                onClick={() => setDay(i)}
                className={`rounded-full px-2.5 py-1 text-xs font-medium transition-colors ${
                  i === day ? 'bg-wa-500 text-ink-900' : 'bg-white/10 text-white/80 hover:bg-white/20'
                }`}
              >
                {d}
              </button>
            ))}
          </div>
          <a
            href={bookLink(chosen, CARE.whenOptions[day], chosen.pets[pet])}
            target="_blank"
            rel="noreferrer"
            className="btn-shine mt-4 flex items-center justify-center gap-2 rounded-full bg-wa-500 px-4 py-2.5 text-sm font-semibold text-ink-900 lg:mt-auto"
          >
            <WhatsAppIcon className="size-4" />
            {CARE.bookAll}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  )
}

export default CareServices

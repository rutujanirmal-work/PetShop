import { useState } from 'react'
import { SECTION_IDS, SITE, whatsappLink } from '../../common/constants/siteInfo'
import { SHELL } from '../constants/layout'
import { DELIVERY, HOURS, VISIT } from '../constants/visitContent'
import { WhatsAppIcon } from './V1Icons'

const time = (h) => {
  const hr = h % 12 || 12
  return `${hr} ${h < 12 || h === 24 ? 'am' : 'pm'}`
}

// Today's index (0 = Sunday), to highlight today's hours.
const now = () => ({ today: new Date().getDay() })

// Monday first, the way people read a week.
const WEEK = [1, 2, 3, 4, 5, 6, 0]

function PinIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className={className}>
      <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  )
}

// Version 1, section 9: "Visit store / delivery". The shop front photo on
// the left (with an "open now" badge), and on the right the address, the
// week's opening hours with today highlighted, directions / call / WhatsApp,
// and a same-day delivery strip for people who cannot come in.
function VisitDelivery() {
  const [{ today }] = useState(now)

  return (
    <section
      id={SECTION_IDS.visit}
      aria-labelledby="visit-title"
      className={`${SHELL} grid gap-8 pb-16 pt-10 sm:pb-20 lg:grid-cols-12 lg:items-center lg:gap-12 lg:pb-12 lg:pt-6`}
    >
      {/* Shop front */}
      <figure className="relative lg:col-span-6">
        <img
          src={VISIT.photo.src}
          srcSet={VISIT.photo.srcSet}
          sizes="(max-width: 1023px) 100vw, 42vw"
          width="1280"
          height="960"
          alt={VISIT.photo.alt}
          loading="lazy"
          decoding="async"
          className="aspect-[4/3] w-full rounded-[2rem] object-cover lg:aspect-auto lg:h-[clamp(22rem,74svh,36rem)]"
        />
      </figure>

      <div className="lg:col-span-6">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-wa-700">{VISIT.kicker}</p>
        <h2
          id="visit-title"
          className="mt-2 font-display text-[clamp(2.3rem,7.5vw,3.1rem)] font-[380] leading-[1.02] tracking-[-0.03em] text-ink-900 [font-variation-settings:'opsz'_144] lg:text-[clamp(2.3rem,3.2vw,3.4rem)]"
        >
          {VISIT.title} <em className="font-[340] text-wa-600">{VISIT.titleEm}</em>
        </h2>
        <p className="mt-2.5 max-w-md text-[0.98rem] leading-relaxed text-ink-700">{VISIT.intro}</p>

        <div className="mt-5 grid gap-5 sm:grid-cols-[1fr_1.1fr] sm:gap-6">
          {/* Address */}
          <address className="not-italic">
            <p className="flex items-center gap-1.5 text-xs font-semibold text-ink-500">
              <PinIcon className="size-4" />
              Address
            </p>
            <p className="mt-1.5 text-[0.98rem] font-medium leading-snug text-ink-900">
              {VISIT.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
            <p className="mt-1.5 text-sm text-ink-500">{VISIT.landmark}</p>
            <p className="text-sm text-ink-500">{VISIT.parking}</p>
          </address>

          {/* Hours */}
          <div>
            <p className="text-xs font-semibold text-ink-500">Opening hours</p>
            <dl className="mt-1.5 space-y-0.5 text-sm">
              {WEEK.map((d) => {
                const h = HOURS[d]
                const isToday = d === today
                return (
                  <div
                    key={h.day}
                    className={`-mx-2 flex justify-between rounded-lg px-2 py-0.5 ${isToday ? 'bg-wa-100 font-semibold text-ink-900' : 'text-ink-700'}`}
                  >
                    <dt>
                      {h.day}
                      {isToday && <span className="ml-1.5 text-xs font-semibold text-wa-700">Today</span>}
                    </dt>
                    <dd>
                      {time(h.open)} – {time(h.close)}
                    </dd>
                  </div>
                )
              })}
            </dl>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <a
            href={SITE.mapHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-ink-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-ink-700"
          >
            <PinIcon className="size-4" />
            Get directions
            <span className="sr-only"> (opens Google Maps in a new tab)</span>
          </a>
          <a
            href={SITE.phoneHref}
            className="inline-flex items-center rounded-full border border-ink-900/15 px-5 py-2.5 text-sm font-semibold text-ink-900 transition-colors hover:border-ink-900/40"
          >
            Call {SITE.phone}
          </a>
        </div>

        {/* Delivery line */}
        <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-paper-200 pt-4 text-sm text-ink-700">
          <span className="font-semibold text-ink-900">{DELIVERY.title}</span>
          <span className="text-ink-500">Packed in 30 minutes.</span>
          <a
            href={whatsappLink(`Hi ${SITE.name}, I'd like to place an order for home delivery.`)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-wa-700 underline decoration-wa-500 decoration-2 underline-offset-4 hover:text-ink-900"
          >
            <WhatsAppIcon className="size-4" />
            Order on WhatsApp
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
      </div>
    </section>
  )
}

export default VisitDelivery

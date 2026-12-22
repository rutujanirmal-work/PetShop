import { useEffect, useState } from 'react'
import { SECTION_IDS, SITE, whatsappLink } from '../../common/constants/siteInfo'
import { HOURS } from '../../LandingV1/constants/visitContent'
import { WhatsAppIcon } from '../../LandingV1/components/V1Icons'
import { SHELL } from '../constants/layout'
import { DAYS, VISIT } from '../constants/visitTilesContent'

const fmt = (h) => `${h > 12 ? h - 12 : h} ${h >= 12 ? 'pm' : 'am'}`

// Version 2, section 8: "Visit & delivery". A navy tile for the store
// (address, the week as day chips with today marked, directions) and an
// orange tile for same-day delivery (three quick numbers, WhatsApp order).
// A pet cutout sits in the corner of each tile.
function VisitTiles() {
  // Today is only known in the browser, so it is set after the first paint
  // (the page is prerendered).
  const [day, setDay] = useState(null)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const id = setTimeout(() => {
      const now = new Date()
      const h = HOURS[now.getDay()]
      const hour = now.getHours() + now.getMinutes() / 60
      setDay(now.getDay())
      setOpen(hour >= h.open && hour < h.close)
    }, 0)
    return () => clearTimeout(id)
  }, [])
  const shown = day ?? 1
  const { store, delivery } = VISIT

  return (
    <section
      id={SECTION_IDS.visit}
      aria-labelledby="visit-title"
      className={`${SHELL} pt-16 pb-14 lg:pt-[clamp(3rem,9svh,5rem)] lg:pb-[clamp(1.25rem,3svh,3rem)]`}
    >
      <p className="text-center text-sm font-semibold text-flame-600">{VISIT.kicker}</p>
      <h2
        id="visit-title"
        className="mt-1 text-center font-grotesk text-[clamp(2rem,7vw,2.6rem)] font-extrabold leading-[1] tracking-[-0.04em] lg:text-[clamp(2.2rem,3.2vw,3.2rem)]"
      >
        {VISIT.title} <span className="text-flame-600">{VISIT.titleEm}</span>
      </h2>

      <div className="mt-6 grid gap-4 lg:mt-[clamp(1.25rem,4svh,2.25rem)] lg:grid-cols-2 lg:gap-5">
        {/* Store tile */}
        <article className="relative overflow-hidden rounded-[1.75rem] bg-navy-900 p-6 text-white sm:p-8 lg:min-h-[clamp(20rem,58svh,24rem)]">
          <p className="inline-block rounded-full bg-white/10 px-3 py-1 text-[0.78rem] font-semibold text-sun-300">{store.tag}</p>
          <h3 className="mt-3 font-grotesk text-[1.7rem] font-extrabold leading-tight tracking-[-0.03em]">{store.title}</h3>
          <address className="mt-2 max-w-[19rem] text-[1rem] not-italic leading-snug text-white/85">
            {store.address.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
          <p className="mt-3 max-w-[22rem] text-[0.82rem] leading-relaxed text-white/60">{store.facts.join(' · ')}</p>

          <ol aria-label="Opening days" className="mt-5 flex flex-wrap gap-1.5">
            {DAYS.map((d, i) => (
              <li
                key={d}
                aria-current={i === day ? 'date' : undefined}
                className={`grid h-9 w-10 place-items-center rounded-lg text-[0.78rem] font-semibold ${
                  i === day ? 'bg-sun-300 text-navy-900' : 'bg-white/8 text-white/70'
                }`}
              >
                {d}
              </li>
            ))}
          </ol>
          <p className="mt-2.5 flex items-center gap-2 text-[0.88rem]">
            <span className={`size-2.5 rounded-full ${open ? 'animate-pulse bg-[#25D366]' : 'bg-white/30'}`} />
            <span className="font-semibold">{day === null ? 'Today' : open ? store.openNow : store.closed}</span>
            <span className="text-white/65">
              · {fmt(HOURS[shown].open)} – {fmt(HOURS[shown].close)}
            </span>
          </p>

          <a
            href={SITE.mapHref}
            target="_blank"
            rel="noreferrer"
            className="relative z-10 mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[0.92rem] font-semibold text-navy-900 transition-colors hover:bg-sun-300"
          >
            {store.directions} →<span className="sr-only"> (opens Google Maps in a new tab)</span>
          </a>

          <img
            src={store.img.src}
            alt={store.img.alt}
            width={store.img.w}
            height={store.img.h}
            loading="lazy"
            decoding="async"
            className="pointer-events-none absolute -bottom-3 right-0 h-[32%] w-auto sm:h-[58%] lg:right-4 lg:h-[62%]"
          />
        </article>

        {/* Delivery tile */}
        <article className="relative overflow-hidden rounded-[1.75rem] bg-flame-500 p-6 text-white sm:p-8 lg:min-h-[clamp(20rem,58svh,24rem)]">
          <p className="inline-block rounded-full bg-white/15 px-3 py-1 text-[0.78rem] font-semibold">{delivery.tag}</p>
          <h3 className="mt-3 font-grotesk text-[1.7rem] font-extrabold leading-tight tracking-[-0.03em]">{delivery.title}</h3>
          <p className="mt-2 max-w-[19rem] text-[1rem] leading-snug text-white/90">{delivery.text}</p>

          <dl className="mt-5 flex max-w-[62%] flex-wrap gap-x-6 gap-y-3 sm:max-w-[60%]">
            {delivery.stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-grotesk text-[1.6rem] font-extrabold leading-none tracking-[-0.03em]">{s.value}</dd>
                <dd className="mt-1 text-[0.78rem] text-white/80">{s.label}</dd>
              </div>
            ))}
          </dl>

          <a
            href={whatsappLink(`Hi ${SITE.name}, I'd like to place an order for delivery.`)}
            target="_blank"
            rel="noreferrer"
            className="relative z-10 mt-7 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-[0.92rem] font-semibold text-white transition-colors hover:bg-[#1ea952]"
          >
            <WhatsAppIcon className="size-5" />
            {delivery.order}
            <span className="sr-only"> (opens WhatsApp in a new tab)</span>
          </a>

          <img
            src={delivery.img.src}
            alt={delivery.img.alt}
            width={delivery.img.w}
            height={delivery.img.h}
            loading="lazy"
            decoding="async"
            className="pointer-events-none absolute -bottom-3 -right-4 h-[30%] w-auto sm:h-[60%] lg:h-[66%]"
          />
        </article>
      </div>
    </section>
  )
}

export default VisitTiles

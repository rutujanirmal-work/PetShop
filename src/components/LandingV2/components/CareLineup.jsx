import { useState } from 'react'
import { SECTION_IDS, SITE, whatsappLink } from '../../common/constants/siteInfo'
import { WhatsAppIcon } from '../../LandingV1/components/V1Icons'
import { CARE, SERVICES } from '../constants/careLineupContent'
import { SHELL } from '../constants/layout'
import { rupees } from '../constants/shopByCategoryContent'

const num = (i) => String(i + 1).padStart(2, '0')

// Version 2, section 5: "Care". Pets stand in a line-up like a fashion
// collection, each one the "model" for a service. Hovering or tapping a pet
// steps it forward (the rest fade back) and shows its service below.
function CareLineup() {
  const [active, setActive] = useState(0)
  const s = SERVICES[active]

  return (
    <section
      id={SECTION_IDS.care}
      aria-labelledby="care-title"
      className={`${SHELL} pt-16 pb-14 lg:pt-[clamp(3rem,9svh,5rem)] lg:pb-[clamp(1.25rem,3svh,3rem)]`}
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-5">
        <h2
          id="care-title"
          className="font-grotesk text-[clamp(2.1rem,7.5vw,2.8rem)] font-extrabold leading-[0.98] tracking-[-0.04em] lg:text-[clamp(2.2rem,3vw,3rem)]"
        >
          {CARE.title} <span className="text-flame-600">{CARE.titleEm}</span>
        </h2>
        <p className="text-[0.95rem] text-navy-700">
          <span className="font-semibold text-flame-600">{CARE.kicker}.</span> {CARE.text}
        </p>
      </div>

      {/* The line-up */}
      <div role="group" aria-label={CARE.kicker} className="-mx-4 mt-4 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:px-0 lg:mt-[clamp(0.75rem,2.5svh,1.5rem)] lg:overflow-visible">
        <div className="flex min-w-[52rem] lg:min-w-0">
          {SERVICES.map((p, i) => {
            const on = i === active
            return (
              <button
                key={p.slug}
                type="button"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                aria-pressed={on}
                aria-label={`${p.name}: ${p.pet}`}
                className="group flex min-w-0 flex-1 flex-col items-center"
              >
                <span className="relative flex h-[13rem] w-full items-end justify-center sm:h-[15rem] lg:h-[clamp(12rem,40svh,21rem)]">
                  <img
                    src={p.img.src}
                    alt=""
                    width={p.img.w}
                    height={p.img.h}
                    loading="lazy"
                    decoding="async"
                    style={{ height: `${p.size}%` }}
                    className={`w-auto max-w-none origin-bottom transition-[transform,opacity,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      on ? 'scale-[1.08] opacity-100' : 'opacity-45 saturate-50 group-hover:opacity-80'
                    }`}
                  />
                </span>
                <span className={`mt-2 w-full border-t-2 pt-2 text-center transition-colors duration-300 ${on ? 'border-flame-500' : 'border-navy-900/10'}`}>
                  <span className={`block font-grotesk text-[0.72rem] font-bold tabular-nums ${on ? 'text-flame-600' : 'text-navy-700/60'}`}>{num(i)}</span>
                  <span className={`block truncate px-1 text-[0.8rem] font-semibold ${on ? 'text-navy-900' : 'text-navy-700/70'}`}>{p.name}</span>
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* The chosen service */}
      <div
        key={s.slug}
        aria-live="polite"
        className="v2-fade mt-4 grid gap-4 rounded-[1.5rem] bg-flame-50 p-4 sm:p-5 lg:mt-[clamp(0.75rem,2.5svh,1.25rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)_auto] lg:items-center lg:gap-8 lg:px-7 lg:py-[clamp(0.75rem,2.2svh,1.25rem)]"
      >
        <div>
          <p className="font-grotesk text-sm font-bold tabular-nums text-flame-600">
            {num(active)} <span className="text-navy-700/50">/ {String(SERVICES.length).padStart(2, '0')}</span>
          </p>
          <h3 className="font-grotesk text-[clamp(1.5rem,2.2vw,1.9rem)] font-extrabold leading-tight tracking-[-0.03em]">{s.name}</h3>
        </div>
        <div>
          <p className="text-[0.92rem] leading-snug text-navy-700">{s.info}</p>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {s.includes.map((x) => (
              <li key={x} className="rounded-full bg-white px-2.5 py-1 text-[0.75rem] font-semibold text-flame-700">
                {x}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex items-center justify-between gap-5 lg:justify-end">
          <p className="leading-tight">
            <span className="text-[0.75rem] text-navy-700">
              {CARE.from} · {s.time}
            </span>
            <span className="block font-grotesk text-[1.5rem] font-extrabold text-flame-600">{rupees(s.price)}</span>
          </p>
          <a
            href={whatsappLink(`Hi ${SITE.name}, I'd like to book ${s.name} (${CARE.from} ${rupees(s.price)}). When is the next free slot?`)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#25D366] py-1.5 pl-1.5 pr-4 text-[0.9rem] font-semibold text-white transition-colors hover:bg-[#1ea952]"
          >
            <span className="grid size-8 place-items-center rounded-full bg-white/20">
              <WhatsAppIcon className="size-4" />
            </span>
            {CARE.book}
            <span className="sr-only"> (opens WhatsApp in a new tab)</span>
          </a>
        </div>
      </div>
    </section>
  )
}

export default CareLineup

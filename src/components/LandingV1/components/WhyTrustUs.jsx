import { useEffect, useRef, useState } from 'react'
import { SECTION_IDS } from '../../common/constants/siteInfo'
import { SHELL } from '../constants/layout'
import { PASSPORT, PROMISES, STATS, TRUST } from '../constants/trustContent'

function CheckIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true" className={className}>
      <path d="M4.5 10.5l3.5 3.5 7.5-8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

const format = (n, s) => {
  if (s.plain) return String(Math.round(n))
  return s.decimals ? n.toFixed(s.decimals) : Math.round(n).toLocaleString('en-IN')
}

// Counts up from zero (or from 1990 for a year) the first time it scrolls
// into view; shows the final number at once for reduced motion.
function CountUp({ stat }) {
  const ref = useRef(null)
  const [value, setValue] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches ? stat.value : stat.plain ? 1990 : 0,
  )

  useEffect(() => {
    const el = ref.current
    if (!el || value === stat.value) return undefined
    let raf = 0
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        const from = stat.plain ? 1990 : 0
        const start = performance.now()
        const tick = (now) => {
          const t = Math.min(1, (now - start) / 1400)
          const eased = 1 - (1 - t) ** 3
          setValue(from + (stat.value - from) * eased)
          if (t < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
      },
      { threshold: 0.6 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
    // Run once on mount; value only matters for the reduced-motion shortcut.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stat])

  return (
    <span ref={ref} className="tabular-nums">
      {format(value, stat)}
      {stat.suffix && <span className="text-wa-600">{stat.suffix}</span>}
    </span>
  )
}

// Round "approved" stamp: text set on a circle.
function Stamp({ text }) {
  const label = `${text} · Vet checked · `
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true" className="size-24 rotate-[-14deg] text-wa-600 opacity-90 sm:size-28">
      <defs>
        <path id="ww-stamp-circle" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
      </defs>
      <circle cx="60" cy="60" r="57" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="60" cy="60" r="33" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <text fill="currentColor" fontSize="10.5" fontWeight="700">
        <textPath href="#ww-stamp-circle" textLength="272" lengthAdjust="spacing">
          {label.toUpperCase()}
        </textPath>
      </text>
      <path d="M46 61l9 9 19-21" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Passport() {
  return (
    <figure className="relative mx-auto w-full max-w-[25rem] rotate-[-2deg] rounded-[1.75rem] border border-paper-200 bg-white p-5 shadow-[0_40px_70px_-45px_rgb(21_19_28/0.45)] transition-transform duration-500 hover:rotate-0 sm:p-6">
      <div className="flex items-center justify-between border-b border-dashed border-paper-200 pb-3">
        <p className="flex items-center gap-2 text-sm font-semibold text-ink-900">
          <span className="grid size-6 place-items-center rounded-full bg-wa-500 text-ink-900">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-3.5">
              <circle cx="7" cy="9" r="2.2" />
              <circle cx="12" cy="6.5" r="2.2" />
              <circle cx="17" cy="9" r="2.2" />
              <path d="M12 11.5c-3.3 0-6 3.4-6 5.6 0 1.6 1.4 2.4 3 2.4 1.2 0 2-.6 3-.6s1.8.6 3 .6c1.6 0 3-.8 3-2.4 0-2.2-2.7-5.6-6-5.6z" />
            </svg>
          </span>
          {PASSPORT.label}
        </p>
        <p className="font-mono text-xs text-ink-500">{PASSPORT.number}</p>
      </div>

      <div className="mt-4 flex gap-4">
        <img
          src={PASSPORT.photo}
          alt={`${PASSPORT.name}, a ${PASSPORT.details[0][1]} puppy`}
          width="360"
          height="360"
          loading="lazy"
          decoding="async"
          className="size-24 shrink-0 rounded-2xl border border-paper-200 bg-white object-cover object-[50%_70%]"
        />
        <div className="min-w-0">
          <p className="font-display text-[1.7rem] leading-none text-ink-900 [font-variation-settings:'opsz'_96]">{PASSPORT.name}</p>
          <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5 text-sm">
            {PASSPORT.details.map(([k, v]) => (
              <div key={k} className="contents">
                <dt className="text-ink-500">{k}</dt>
                <dd className="font-medium text-ink-900">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <ul className="mt-4 space-y-1.5 rounded-2xl bg-paper-200/40 p-3.5">
        {PASSPORT.checks.map(([k, v]) => (
          <li key={k} className="flex items-center gap-2.5 text-sm">
            <span className="grid size-5 shrink-0 place-items-center rounded-full bg-wa-500 text-ink-900">
              <CheckIcon className="size-3" />
            </span>
            <span className="flex-1 text-ink-900">{k}</span>
            <span className="text-xs text-ink-500">{v}</span>
          </li>
        ))}
      </ul>

      <figcaption className="mt-4 flex items-end justify-between">
        <div>
          <p className="font-display text-[1.25rem] italic leading-none text-ink-700">A. Kulkarni</p>
          <p className="mt-1 border-t border-ink-900/20 pt-1 text-xs text-ink-500">Signed: {PASSPORT.signedBy}</p>
        </div>
      </figcaption>

      <div className="absolute -bottom-6 -right-2 sm:-right-5">
        <Stamp text={PASSPORT.stamp} />
      </div>
    </figure>
  )
}

// Version 1, section 7: "Why trust us". A sample pet passport on the left
// (every pet goes home with one, signed by our vet), and on the right the
// store's numbers counting up and four plain promises.
function WhyTrustUs() {
  return (
    <section
      id={SECTION_IDS.trust}
      aria-labelledby="trust-title"
      className={`${SHELL} grid gap-12 overflow-x-clip pb-20 pt-10 lg:grid-cols-12 lg:items-center lg:gap-12 lg:pb-14 lg:pt-8`}
    >
      <div className="order-2 px-2 lg:order-1 lg:col-span-5">
        <Passport />
      </div>

      <div className="order-1 lg:order-2 lg:col-span-7">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-wa-700">{TRUST.kicker}</p>
        <h2
          id="trust-title"
          className="mt-2 font-display text-[clamp(2.3rem,7.5vw,3.1rem)] font-[380] leading-[1.02] tracking-[-0.03em] text-ink-900 [font-variation-settings:'opsz'_144] lg:text-[clamp(2.4rem,3.3vw,3.5rem)]"
        >
          {TRUST.title} <em className="font-[340] text-wa-600">{TRUST.titleEm}</em>
        </h2>
        <p className="mt-3 max-w-lg text-[1.02rem] leading-relaxed text-ink-700">{TRUST.intro}</p>

        <dl className="mt-6 grid grid-cols-2 gap-y-5 border-y border-paper-200 py-5 sm:grid-cols-4 lg:mt-5 lg:py-4">
          {STATS.map((s, i) => (
            <div key={s.label} className={`px-1 sm:px-4 ${i ? 'sm:border-l sm:border-paper-200' : 'sm:pl-0'}`}>
              <dd className="font-display text-[2.1rem] leading-none tracking-[-0.02em] text-ink-900 [font-variation-settings:'opsz'_144]">
                <CountUp stat={s} />
              </dd>
              <dt className="mt-1.5 text-xs leading-snug text-ink-500">{s.label}</dt>
            </div>
          ))}
        </dl>

        <ul className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2">
          {PROMISES.map((p) => (
            <li key={p.title} className="flex gap-3">
              <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-wa-100 text-wa-700">
                <CheckIcon className="size-3.5" />
              </span>
              <div>
                <p className="font-semibold text-ink-900">{p.title}</p>
                <p className="mt-0.5 text-sm leading-snug text-ink-500">{p.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default WhyTrustUs

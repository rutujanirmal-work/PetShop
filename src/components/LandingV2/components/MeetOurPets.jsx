import { useState } from 'react'
import { SECTION_IDS, SITE, whatsappLink } from '../../common/constants/siteInfo'
import { WhatsAppIcon } from '../../LandingV1/components/V1Icons'
import { SHELL } from '../constants/layout'
import { MEET_PETS, PETS, TRAIT_NAMES } from '../constants/meetPetsContent'

// How a cutout sits in the photo panel.
const FIT = {
  bust: 'bottom-0 h-[90%] w-auto',
  float: 'bottom-[10%] h-[78%] w-auto',
  whole: 'bottom-[12%] w-[62%] h-auto',
}

function Tick() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true" className="size-3.5">
      <path d="M4.5 10.5l3.5 3.5 7.5-8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

// Five short bars, filled up to the trait's score.
function TraitRow({ label, value }) {
  return (
    <div className="flex items-center gap-3">
      <dt className="w-[4.75rem] shrink-0 text-[0.82rem] font-medium text-navy-700">{label}</dt>
      <dd className="flex flex-1 gap-1" aria-label={`${value} out of 5`}>
        {[1, 2, 3, 4, 5].map((n) => (
          <span key={n} className={`h-2 flex-1 rounded-full ${n <= value ? 'bg-flame-500' : 'bg-navy-900/10'}`} />
        ))}
      </dd>
    </div>
  )
}

// Version 2, section 3: "Meet our pets". One big pet profile at a time
// (a biodata card next to a colour panel with the pet's photo); the round
// photos at the top switch between pets.
function MeetOurPets() {
  const [active, setActive] = useState(0)
  const pet = PETS[active]
  const go = (step) => setActive((i) => (i + step + PETS.length) % PETS.length)

  return (
    <section id={SECTION_IDS.pets} aria-labelledby="meet-title" className={`${SHELL} pt-16 pb-14 lg:pt-[clamp(3rem,9svh,5rem)] lg:pb-[clamp(1.5rem,4svh,3rem)]`}>
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-semibold text-flame-600">{MEET_PETS.kicker}</p>
          <h2
            id="meet-title"
            className="mt-1.5 max-w-[16ch] font-grotesk text-[clamp(2.1rem,7.5vw,2.8rem)] font-extrabold leading-[0.98] tracking-[-0.04em] lg:max-w-none lg:text-[clamp(2.2rem,3vw,3rem)]"
          >
            {MEET_PETS.title} <span className="relative whitespace-nowrap text-flame-600">{MEET_PETS.titleEm}</span>
          </h2>
        </div>

        <div role="group" aria-label={MEET_PETS.pickLabel} className="-mx-4 -my-2 flex gap-2 overflow-x-auto px-4 py-2 [scrollbar-width:none] sm:mx-0 sm:-mr-1 sm:pl-1 sm:pr-1">
          {PETS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={i === active}
              aria-label={`${p.name}, ${p.breed}`}
              onClick={() => setActive(i)}
              className={`relative size-14 shrink-0 overflow-hidden rounded-full ring-2 ring-offset-2 transition-[box-shadow,transform] duration-300 hover:-translate-y-0.5 ${
                i === active ? 'ring-flame-500' : 'ring-transparent hover:ring-navy-900/20'
              }`}
              style={{ background: p.bg }}
            >
              <img src={p.img.src} alt="" width={p.img.w} height={p.img.h} loading="lazy" decoding="async" className="absolute bottom-0 left-1/2 h-[112%] w-auto max-w-none -translate-x-1/2 object-contain" />
            </button>
          ))}
        </div>
      </div>

      <div key={pet.id} className="mt-6 grid gap-4 lg:mt-[clamp(1rem,3.5svh,1.75rem)] lg:grid-cols-12 lg:gap-5">
        {/* Photo panel */}
        <div
          className="v2-rise relative order-1 h-[20rem] overflow-hidden rounded-[2rem] sm:h-[24rem] lg:order-2 lg:col-span-7 lg:h-auto lg:min-h-[22rem]"
          style={{ background: pet.bg }}
        >
          <p
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-[6%] select-none truncate px-6 text-center font-grotesk text-[clamp(4rem,13vw,9.5rem)] font-extrabold uppercase leading-none tracking-[-0.05em] text-white/55"
          >
            {pet.name.split(' & ')[0]}
          </p>
          <img
            src={pet.img.src}
            srcSet={pet.img.srcSet}
            sizes="(min-width: 1024px) 40vw, 90vw"
            alt={`${pet.name}, a ${pet.breed}`}
            width={pet.img.w}
            height={pet.img.h}
            loading="lazy"
            decoding="async"
            className={`absolute left-1/2 max-w-none -translate-x-1/2 object-contain ${FIT[pet.fit ?? 'bust']}`}
          />
          <p className="absolute left-5 top-5 rounded-full bg-white/80 px-3 py-1 text-[0.78rem] font-semibold tabular-nums text-navy-900 backdrop-blur-sm">
            {String(active + 1).padStart(2, '0')} / {String(PETS.length).padStart(2, '0')}
          </p>
          <div className="absolute bottom-5 right-5 flex gap-2">
            {[
              [-1, 'Previous pet', '←'],
              [1, 'Next pet', '→'],
            ].map(([step, label, arrow]) => (
              <button
                key={label}
                type="button"
                onClick={() => go(step)}
                aria-label={label}
                className="grid size-11 place-items-center rounded-full bg-white text-lg text-navy-900 transition-colors hover:bg-navy-900 hover:text-white"
              >
                {arrow}
              </button>
            ))}
          </div>
        </div>

        {/* Biodata card */}
        <article
          aria-live="polite"
          className="v2-rise order-2 flex flex-col rounded-[2rem] border border-navy-900/10 bg-white p-5 sm:p-6 lg:order-1 lg:col-span-5 lg:px-[clamp(1.25rem,2.2vw,1.75rem)] lg:py-[clamp(1rem,2.6svh,1.5rem)]"
        >
          <p className="text-[0.82rem] font-semibold uppercase tracking-[0.12em] text-flame-600">
            {pet.kind} · {pet.breed}
          </p>
          <h3 className="mt-1 font-grotesk text-[clamp(2rem,3.2vw,2.75rem)] font-extrabold leading-none tracking-[-0.04em]">{pet.name}</h3>
          <p className="mt-1.5 text-[0.95rem] leading-snug text-navy-700">{pet.note}</p>

          <dl className="mt-3.5 grid grid-cols-3 divide-x divide-navy-900/10 rounded-2xl bg-flame-50 py-2 text-center">
            {[
              ['Age', pet.age],
              ['Gender', pet.gender],
              ['Type', pet.kind],
            ].map(([k, v]) => (
              <div key={k} className="px-2">
                <dt className="text-[0.72rem] font-medium text-navy-700">{k}</dt>
                <dd className="font-grotesk text-[1rem] font-bold">{v}</dd>
              </div>
            ))}
          </dl>

          <dl className="mt-3.5 space-y-1.5">
            {TRAIT_NAMES.map((t, i) => (
              <TraitRow key={t} label={t} value={pet.traits[i]} />
            ))}
          </dl>

          <ul className="mt-3.5 flex flex-wrap gap-1.5">
            {pet.facts.map((f) => (
              <li key={f} className="inline-flex items-center gap-1 rounded-full bg-[#e8f8ee] px-2.5 py-1 text-[0.78rem] font-semibold text-[#127a3a]">
                <Tick />
                {f}
              </li>
            ))}
          </ul>

          <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-4">
            <a
              href={whatsappLink(`Hi ${SITE.name}, I'd like to know about ${pet.name} (${pet.breed}, ${pet.age}). What is the price?`)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] py-2 pl-2 pr-5 font-semibold text-white transition-colors hover:bg-[#1ea952]"
            >
              <span className="grid size-8 place-items-center rounded-full bg-white/20">
                <WhatsAppIcon className="size-[1.05rem]" />
              </span>
              {pet.gender === 'Pair' ? 'Ask about the pair' : `Ask about ${pet.name}`}
              <span className="sr-only"> (opens WhatsApp in a new tab)</span>
            </a>
            <p className="text-[0.82rem] leading-snug text-navy-700">
              <span className="block font-semibold text-navy-900">{MEET_PETS.price}</span>
              <span className="block">{MEET_PETS.homeKitShort}</span>
            </p>
          </div>
        </article>
      </div>
    </section>
  )
}

export default MeetOurPets

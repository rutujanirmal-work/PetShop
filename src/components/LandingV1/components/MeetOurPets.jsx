import { useState } from 'react'
import { SECTION_IDS, SITE, whatsappLink } from '../../common/constants/siteInfo'
import { SHELL } from '../constants/layout'
import { MEET_PETS, PET_TABS } from '../constants/meetPetsContent'
import { WhatsAppIcon } from './V1Icons'

function CheckIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true" className={className}>
      <path d="M4.5 10.5l3.5 3.5 7.5-8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

const askPrice = (pet) =>
  whatsappLink(`Hi ${SITE.name}, what is the price of the ${pet.name}? Is it available?`)

function PetCard({ pet, index }) {
  return (
    <li
      className="mp-card group flex min-w-0 flex-col rounded-3xl border border-paper-200 bg-white p-2.5 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-wa-500/60 hover:shadow-[0_18px_40px_-24px_rgb(21_19_28/0.35)] sm:p-3"
      style={{ '--d': `${index * 0.07}s` }}
    >
      <div className="relative overflow-hidden rounded-2xl bg-white">
        <img
          src={pet.src}
          srcSet={pet.srcSet}
          sizes="(max-width: 1023px) 46vw, 20vw"
          width="640"
          height="640"
          alt={pet.name}
          loading="lazy"
          decoding="async"
          className="aspect-[10/9] w-full object-cover object-[50%_75%] transition-transform duration-500 group-hover:scale-[1.04] lg:aspect-auto lg:h-[clamp(8rem,21.5svh,15rem)] lg:object-contain"
        />
      </div>

      <div className="flex flex-1 flex-col px-1.5 pb-1 pt-3">
        <h4 className="font-display text-[1.1rem] leading-tight sm:text-[1.3rem] tracking-[-0.01em] text-ink-900 [font-variation-settings:'opsz'_72]">
          {pet.name}
        </h4>
        <p className="mt-0.5 text-[0.82rem] font-semibold text-wa-700">{pet.meta}</p>
        <p className="mt-1 text-sm leading-snug text-ink-500">{pet.note}</p>
        <ul className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1">
          {pet.badges.map((b) => (
            <li key={b} className="inline-flex items-center gap-1 text-xs font-semibold text-wa-700">
              <CheckIcon className="size-3.5" />
              {b}
            </li>
          ))}
        </ul>
        <a
          href={askPrice(pet)}
          target="_blank"
          rel="noreferrer"
          className="mt-auto inline-flex items-center justify-center gap-2 rounded-full border border-ink-900/15 px-4 py-2.5 text-sm font-semibold text-ink-900 transition-colors hover:border-wa-500 hover:bg-wa-500 [&:not(:first-child)]:mt-3.5"
        >
          <WhatsAppIcon className="size-4" />
          Ask price
          <span className="sr-only"> of the {pet.name} on WhatsApp (opens in a new tab)</span>
        </a>
      </div>
    </li>
  )
}

// Version 1, section 3: "Meet our pets". One tab per kind of pet; each tab
// shows the breeds in store as cards (photo on white, age, a one-line
// temperament, health badges and an "Ask price" WhatsApp button). A strip at
// the bottom says what comes with every pet.
function MeetOurPets() {
  const [tab, setTab] = useState(0)
  const current = PET_TABS[tab]

  return (
    <section id={SECTION_IDS.meet} aria-labelledby="meet-pets-title" className={`${SHELL} pb-16 pt-10 sm:pb-20 lg:pb-14 lg:pt-8`}>
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
        <div>
          <h2
            id="meet-pets-title"
            className="font-display text-[clamp(2.4rem,8vw,3.2rem)] font-[380] leading-none tracking-[-0.03em] text-ink-900 [font-variation-settings:'opsz'_144] lg:text-[clamp(2.6rem,3.6vw,3.8rem)]"
          >
            {MEET_PETS.title} <em className="font-[340] text-wa-600">{MEET_PETS.titleEm}</em>
          </h2>
          <p className="mt-3 max-w-md text-[1.02rem] leading-relaxed text-ink-700 lg:mt-2">{MEET_PETS.intro}</p>
        </div>

        {/* Tabs */}
        <div
          role="tablist"
          aria-label="Kind of pet"
          className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:-mx-8 sm:px-8 lg:mx-0 lg:rounded-full lg:bg-paper-200/60 lg:p-1.5"
        >
          {PET_TABS.map((t, i) => (
            <button
              key={t.name}
              type="button"
              role="tab"
              id={`mp-tab-${i}`}
              aria-selected={i === tab}
              aria-controls="mp-panel"
              onClick={() => setTab(i)}
              className={`shrink-0 rounded-full px-4 py-2 text-[0.92rem] font-medium transition-colors ${
                i === tab ? 'bg-ink-900 text-white' : 'bg-paper-200/60 text-ink-700 hover:text-ink-900 lg:bg-transparent'
              }`}
            >
              {t.name}
            </button>
          ))}
        </div>
      </div>

      {/* Cards for the chosen kind */}
      <ul
        key={tab}
        id="mp-panel"
        role="tabpanel"
        aria-labelledby={`mp-tab-${tab}`}
        className="mt-7 grid grid-cols-2 gap-3 sm:gap-4 lg:mt-5 lg:grid-cols-4 lg:gap-5"
      >
        {current.pets.map((p, i) => (
          <PetCard key={p.slug} pet={p} index={i} />
        ))}
      </ul>

      {/* What comes with every pet */}
      <div className="mt-7 flex flex-col gap-3 border-t border-paper-200 pt-5 lg:mt-5 lg:pt-4 lg:flex-row lg:items-center lg:gap-8">
        <p className="text-sm font-semibold text-ink-900">{MEET_PETS.promiseTitle}</p>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-2 sm:flex sm:flex-wrap lg:gap-8">
          {MEET_PETS.promises.map((p) => (
            <li key={p} className="inline-flex items-center gap-2 text-sm text-ink-700">
              <span className="grid size-5 place-items-center rounded-full bg-wa-100 text-wa-700">
                <CheckIcon className="size-3" />
              </span>
              {p}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default MeetOurPets

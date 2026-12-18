import { SECTION_IDS, whatsappLink } from '../../common/constants/siteInfo'
import { CORNERS, DECK, EYEBROW, HEADLINE, PETS } from '../constants/heroContent'
import { SHELL } from '../constants/layout'
import { ArrowIcon, PawIcon, WhatsAppIcon } from './V1Icons'

// Version 1 hero: the words on the left, and on the right five pets playing
// together as if right on the white page (photo shot on pure white, so it
// has no visible edge).
function HeroCover() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className={`${SHELL} relative flex min-h-svh flex-col pb-6 pt-[6rem] sm:pt-[7rem] lg:grid lg:grid-cols-12 lg:items-center lg:gap-x-8 lg:pb-10 lg:pt-[5.5rem]`}
    >
      {/* ---- Copy (left) ---- */}
      <div className="relative z-10 lg:col-span-5">
        <p className="fade-up inline-flex items-center gap-2 rounded-full bg-wa-100 px-3.5 py-1.5 text-[0.85rem] font-medium text-wa-700 [--d:0.05s]">
          <PawIcon className="size-4 text-wa-600" />
          {EYEBROW}
        </p>

        <h1
          id="hero-title"
          className="mt-5 font-display text-[clamp(2.6rem,10.5vw,4rem)] font-[380] leading-[0.98] tracking-[-0.035em] text-ink-900 [font-variation-settings:'opsz'_144] lg:text-[clamp(3rem,min(4.4vw,10svh),5.4rem)]"
        >
          {HEADLINE.map((line, i) => (
            <span key={line.text} className="print-line" style={{ '--i': i }}>
              <span>
                {line.text}
                {line.em && <em className="font-[340] text-wa-600">{line.em}</em>}
              </span>
            </span>
          ))}
        </h1>

        <p className="fade-up mt-5 max-w-[30rem] text-[1.02rem] leading-relaxed text-ink-700 [--d:0.5s] lg:text-[1.08rem]">
          {DECK}
        </p>

        <div className="fade-up mt-7 flex flex-wrap items-center gap-x-7 gap-y-4 [--d:0.65s]">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noreferrer"
            className="btn-shine inline-flex items-center gap-2.5 rounded-full bg-wa-500 px-7 py-3.5 text-[0.95rem] font-semibold text-ink-900 transition-colors hover:bg-wa-600"
          >
            <WhatsAppIcon className="size-[1.1rem]" />
            Chat on WhatsApp
          </a>
          <a href={`#${SECTION_IDS.pets}`} className="cover-line group inline-flex items-center gap-2 text-[0.95rem] font-medium text-ink-900">
            <span className="ink-underline">Explore the store</span>
            <ArrowIcon className="arrow size-4" />
          </a>
        </div>

        <dl className="fade-up mt-9 grid max-w-[30rem] grid-cols-2 border-t border-paper-200 [--d:0.8s] lg:mt-10">
          {[CORNERS.left, CORNERS.right].map((item, i) => (
            <div key={item.value} className={`pt-4 ${i > 0 ? 'border-l border-paper-200 pl-5' : ''}`}>
              <dt className="sr-only">{item.label}</dt>
              <dd className="font-display text-[1.75rem] leading-none tracking-tight text-ink-900 [font-variation-settings:'opsz'_72]">
                {item.value}
              </dd>
              <dd aria-hidden="true" className="mt-2 text-sm leading-snug text-ink-500">
                {item.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* ---- The pets, playing (right) ---- */}
      <div className="mt-10 flex flex-1 items-end lg:col-span-7 lg:mt-0 lg:items-center">
        <div className="relative w-full">
          <img
            src={PETS.src}
            srcSet={PETS.srcSet}
            sizes={PETS.sizes}
            width={PETS.width}
            height={PETS.height}
            alt={PETS.alt}
            fetchPriority="high"
            decoding="async"
            className="pets-in pets-edge h-auto w-full"
          />
        </div>
      </div>
    </section>
  )
}

export default HeroCover

import { SITE, whatsappLink } from '../../common/constants/siteInfo'
import { PawIcon, WhatsAppIcon } from '../../LandingV1/components/V1Icons'
import { HERO, NAV_LINKS, PROOF_PETS, SERVICES } from '../constants/heroContent'

const ICONS = {
  paw: <PawIcon className="size-[1.15rem]" />,
  bowl: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="size-[1.15rem]">
      <path d="M3 11h18a9 9 0 0 1-18 0zM8 7c0-1.5 1-2.5 2-3M12 7c0-1.5 1-2.5 2-3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  scissors: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="size-[1.15rem]">
      <circle cx="6" cy="6" r="2.6" />
      <circle cx="6" cy="18" r="2.6" />
      <path d="M8.2 7.4L20 18M8.2 16.6L20 6" strokeLinecap="round" />
    </svg>
  ),
  cross: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="size-[1.15rem]">
      <path d="M9 3.5h6v5.5h5.5v6H15v5.5H9V15H3.5V9H9z" strokeLinejoin="round" />
    </svg>
  ),
}

// Version 2 hero: the whole first screen is one full-bleed red-orange block
// (navbar inside), with a big uppercase headline, a golden retriever in the
// middle and a white service card on the right.
function HeroCard() {
  return (
    <section id="top" aria-labelledby="hero-title" >
      <div className="relative isolate overflow-hidden bg-[radial-gradient(65%_75%_at_60%_45%,#ff8a4c_0%,#f0531f_38%,#c9300f_72%,#8f1d08_100%)] text-white lg:h-svh lg:min-h-[34rem]">
        {/* soft light rays and a glow ring behind the dog */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[repeating-conic-gradient(from_0deg_at_60%_55%,rgb(255_255_255/0.07)_0deg_5deg,transparent_5deg_13deg)] [mask-image:radial-gradient(55%_65%_at_60%_55%,#000_25%,transparent_75%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[58%] -z-10 hidden size-[34rem] -translate-x-[40%] -translate-y-1/2 rounded-full border border-white/15 bg-white/[0.06] lg:block"
        />

        {/* Navbar inside the card */}
        <header className="relative z-10">
          <nav aria-label="Main" className="flex h-16 items-center justify-between gap-4 px-4 sm:h-[4.5rem] sm:px-8 lg:px-12">
            <a href="#top" aria-label={`${SITE.name}, back to top`} className="flex items-center gap-2 rounded-full bg-white py-1.5 pl-1.5 pr-4 text-navy-900">
              <span className="grid size-8 place-items-center rounded-full bg-flame-500 text-white">
                <PawIcon className="size-[1.05rem]" />
              </span>
              <span className="font-grotesk text-[1.05rem] font-bold tracking-[-0.02em]">Wag &amp; Whisker</span>
            </a>

            <ul className="hidden items-center gap-8 lg:flex">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-[0.95rem] font-medium text-white/90 underline-offset-[6px] hover:text-white hover:underline">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>

            <a
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 px-4 py-2.5 text-[0.95rem] font-semibold text-white transition-colors hover:bg-white hover:text-flame-700"
            >
              <WhatsAppIcon className="size-[1.1rem]" />
              <span className="hidden sm:inline">{SITE.phone}</span>
              <span className="sr-only sm:hidden">WhatsApp us</span>
              <span className="sr-only"> (opens WhatsApp in a new tab)</span>
            </a>
          </nav>
        </header>

        <div className="relative grid gap-6 px-5 pb-6 pt-4 sm:px-8 lg:h-[calc(100%-4.5rem)] lg:grid-cols-12 lg:gap-0 lg:px-12 lg:pb-10 lg:pt-0">
          {/* Headline */}
          <div className="relative z-10 flex flex-col justify-center lg:col-span-5 lg:pb-6">
            <p className="w-fit rounded-full bg-white/15 px-3.5 py-1.5 text-[0.8rem] font-semibold backdrop-blur-sm">{HERO.kicker}</p>
            <h1
              id="hero-title"
              className="mt-5 font-grotesk text-[clamp(3.1rem,15vw,4.6rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.045em] lg:text-[clamp(3.4rem,min(6vw,11svh),6.4rem)]"
            >
              {HERO.title}
              <span className="block text-sun-300">{HERO.titleEm}</span>
            </h1>
            <p className="mt-5 max-w-sm text-[1.02rem] leading-relaxed text-white/90">{HERO.text}</p>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-white py-2 pl-2 pr-6 text-[1rem] font-semibold text-navy-900 transition-transform hover:-translate-y-0.5"
              >
                <span className="grid size-9 place-items-center rounded-full bg-[#25d366] text-white">
                  <WhatsAppIcon className="size-[1.15rem]" />
                </span>
                {HERO.cta}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a href={NAV_LINKS[0].href} className="font-semibold text-white underline decoration-white/50 decoration-2 underline-offset-[6px] hover:decoration-white">
                {HERO.secondary}
              </a>
            </div>

            <div className="mt-8 flex items-center gap-3 lg:mt-[clamp(1.5rem,5svh,3rem)]">
              <div className="flex -space-x-3" aria-hidden="true">
                {PROOF_PETS.map((src) => (
                  <img key={src} src={src} alt="" width="360" height="360" className="size-10 rounded-full border-2 border-flame-600 bg-white object-cover" />
                ))}
              </div>
              <p className="text-sm leading-tight">
                <span className="block font-grotesk text-lg font-bold">{HERO.proof.value}</span>
                <span className="text-white/85">{HERO.proof.label}</span>
              </p>
            </div>
          </div>

          {/* Dog */}
          <div className="relative -mx-5 h-[22rem] sm:mx-0 sm:h-[30rem] lg:static lg:col-span-4 lg:h-auto">
            <img
              src={HERO.dog.src}
              srcSet={HERO.dog.srcSet}
              sizes="(max-width: 1023px) 80vw, 36vw"
              alt={HERO.dog.alt}
              width={HERO.dog.width}
              height={HERO.dog.height}
              fetchPriority="high"
              decoding="async"
              className="absolute bottom-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2 object-contain lg:left-[54%] lg:h-[calc(100%-3rem)]"
            />
          </div>

          {/* Service card */}
          <div className="relative z-10 flex items-center lg:col-span-3 lg:justify-end">
            <div className="v2-rise-late w-full rounded-[1.5rem] bg-white p-5 text-navy-900 lg:max-w-[19rem]">
              <p className="font-grotesk text-[1.15rem] font-bold leading-tight tracking-[-0.02em]">{SERVICES.title}</p>
              <ul className="mt-3 divide-y divide-flame-100">
                {SERVICES.items.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} className="group flex items-center gap-3 py-2.5">
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-flame-50 text-flame-600">{ICONS[s.icon]}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[0.95rem] font-semibold">{s.label}</span>
                        <span className="block text-[0.8rem] text-navy-700">{s.note}</span>
                      </span>
                      <span aria-hidden="true" className="text-flame-600 transition-transform group-hover:translate-x-1">
                        →
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroCard

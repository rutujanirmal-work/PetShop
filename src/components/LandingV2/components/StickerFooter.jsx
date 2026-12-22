import { useEffect, useState } from 'react'
import { BUILT_BY, SECTION_IDS, SITE, whatsappLink } from '../../common/constants/siteInfo'
import { PawIcon, WhatsAppIcon } from '../../LandingV1/components/V1Icons'
import { SHELL } from '../constants/layout'
import { FOOTER, LINKS, STICKERS } from '../constants/stickerFooterContent'

function PhoneIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className={className}>
      <path d="M5 4h3.5l1.5 4-2 1.5a11 11 0 0 0 6.5 6.5L16 14l4 1.5V19a1.5 1.5 0 0 1-1.6 1.5A16 16 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4z" strokeLinejoin="round" />
    </svg>
  )
}

function MailIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className={className}>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <path d="M4 7l8 6 8-6" strokeLinejoin="round" />
    </svg>
  )
}

function InstagramIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className={className}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="3.8" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

function FacebookIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4a20 20 0 0 0-2.2-.1c-2.2 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21z" />
    </svg>
  )
}

// Auto Appy's own accounts (it has no Facebook page, so that opens the site).
const SOCIALS = [
  { name: 'WhatsApp', href: SITE.whatsappHref, Icon: WhatsAppIcon },
  { name: 'Instagram', href: 'https://www.instagram.com/autoappy', Icon: InstagramIcon },
  { name: 'Facebook', href: BUILT_BY.href, Icon: FacebookIcon },
]

const SHAPES = {
  circle: 'grid aspect-square place-items-center rounded-full text-center leading-[1.05]',
  pill: 'rounded-full px-5 py-3',
  tag: 'rounded-xl px-5 py-3',
}
const SIZES = {
  lg: 'w-[7.5rem] text-[1.25rem] lg:w-[8.5rem] lg:text-[1.4rem]',
  sm: 'w-[4.5rem]',
}

// One die-cut sticker: a thick white edge, tilted, wiggles on hover.
function Sticker({ s }) {
  return (
    <li
      style={{ '--x': `${s.x}%`, '--y': `${s.y}%`, '--rot': `${s.rot}deg`, background: s.bg, color: s.fg }}
      className={`rotate-[var(--rot)] border-[3px] border-white font-grotesk text-[1.05rem] font-extrabold tracking-[-0.01em] transition-transform duration-300 hover:z-10 hover:scale-110 hover:animate-[v2-wiggle_0.45s_ease-in-out] motion-reduce:hover:animate-none lg:absolute lg:left-[var(--x)] lg:top-[var(--y)] lg:text-[1.2rem] ${SHAPES[s.shape]} ${SIZES[s.size] ?? ''}`}
    >
      {s.text === 'paw' ? (
        <>
          <PawIcon className="size-8" />
          <span className="sr-only">Pet friendly</span>
        </>
      ) : (
        s.text
      )}
    </li>
  )
}

// Version 2, section 9: the footer. A closing line with a WhatsApp CTA
// beside a cluster of stickers, then brand, links, visit and contact
// columns, and the "Demo website. Website by Auto Appy" credit.
function StickerFooter() {
  const [year, setYear] = useState(2026)
  useEffect(() => {
    const id = setTimeout(() => setYear(new Date().getFullYear()), 0)
    return () => clearTimeout(id)
  }, [])

  return (
    <footer id={SECTION_IDS.contact} aria-labelledby="footer-title" className="mt-6 rounded-t-[2.5rem] bg-navy-900 text-white">
      <div className={`${SHELL} pt-12 lg:pt-[clamp(2rem,5svh,3rem)]`}>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <h2
              id="footer-title"
              className="font-grotesk text-[clamp(2.4rem,9vw,3.4rem)] font-extrabold leading-[0.95] tracking-[-0.04em] lg:text-[clamp(2.8rem,4.4vw,4.4rem)]"
            >
              {FOOTER.title} <span className="block text-sun-300">{FOOTER.titleEm}</span>
            </h2>
            <p className="mt-4 max-w-md text-[1rem] leading-relaxed text-white/75">{FOOTER.text}</p>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-6 py-3 text-[1rem] font-semibold text-white transition-colors hover:bg-[#1ea952]"
            >
              <WhatsAppIcon className="size-5" />
              {FOOTER.cta}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>

          <ul aria-label="Why pet parents choose us" className="flex flex-wrap items-center gap-3 lg:relative lg:col-span-6 lg:block lg:h-[13.5rem]">
            {STICKERS.map((s) => (
              <Sticker key={s.text} s={s} />
            ))}
          </ul>
        </div>

        <div className="mt-10 grid gap-8 border-t border-white/10 pt-8 sm:grid-cols-2 lg:mt-[clamp(1.5rem,5svh,2.5rem)] lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p className="flex items-center gap-2 font-grotesk text-[1.3rem] font-extrabold">
              <span className="grid size-8 place-items-center rounded-full bg-flame-500">
                <PawIcon className="size-4" />
              </span>
              {SITE.name}
            </p>
            <p className="mt-3 max-w-xs text-[0.9rem] leading-relaxed text-white/65">{FOOTER.blurb}</p>
            <ul className="mt-4 flex gap-2.5">
              {SOCIALS.map(({ name, href, Icon }) => (
                <li key={name}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${name} (opens in a new tab)`}
                    className="grid size-10 place-items-center rounded-full bg-white/10 transition-colors hover:bg-flame-500"
                  >
                    <Icon className="size-[1.15rem]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer" className="lg:col-span-3">
            <p className="text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-sun-300">Explore</p>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-[0.92rem] text-white/80">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="underline-offset-4 hover:text-white hover:underline">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-sun-300">Visit</p>
            <address className="mt-3 text-[0.92rem] not-italic leading-relaxed text-white/80">
              {FOOTER.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <ul className="mt-2 text-[0.85rem] leading-relaxed text-white/60">
              {FOOTER.hours.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="text-[0.78rem] font-semibold uppercase tracking-[0.12em] text-sun-300">Contact</p>
            <ul className="mt-3 grid gap-2.5 text-[0.92rem] text-white/80">
              <li>
                <a href={SITE.phoneHref} className="inline-flex items-center gap-2 hover:text-white">
                  <PhoneIcon className="size-4 shrink-0" />
                  {SITE.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-2 hover:text-white">
                  <MailIcon className="size-4 shrink-0" />
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-7 flex flex-col gap-2 border-t border-white/10 py-4 text-[0.82rem] text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {SITE.name}
          </p>
          <p>
            {FOOTER.demo}{' '}
            <a href={BUILT_BY.href} target="_blank" rel="noreferrer" className="font-semibold text-white underline-offset-4 hover:underline">
              {BUILT_BY.name}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}

export default StickerFooter

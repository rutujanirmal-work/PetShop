import { useEffect, useState } from 'react'
import { SECTION_IDS, SITE, whatsappLink } from '../../common/constants/siteInfo'
import { SHELL } from '../constants/layout'
import { PawIcon, WhatsAppIcon } from './V1Icons'

const LINKS = [
  { label: 'Pets', href: `#${SECTION_IDS.pets}` },
  { label: 'Food', href: `#${SECTION_IDS.food}` },
  { label: 'Shop', href: `#${SECTION_IDS.shop}` },
  { label: 'Care', href: `#${SECTION_IDS.care}` },
  { label: 'Stories', href: `#${SECTION_IDS.stories}` },
]

// Phone menu: every section of the page.
const MENU = [
  { label: 'Shop by pet', href: `#${SECTION_IDS.pets}` },
  { label: 'Meet our pets', href: `#${SECTION_IDS.meet}` },
  { label: 'Food finder', href: `#${SECTION_IDS.food}` },
  { label: 'Bestsellers', href: `#${SECTION_IDS.shop}` },
  { label: 'Care & maintenance', href: `#${SECTION_IDS.care}` },
  { label: 'Why trust us', href: `#${SECTION_IDS.trust}` },
  { label: 'Pet parent stories', href: `#${SECTION_IDS.stories}` },
  { label: 'Visit the store', href: `#${SECTION_IDS.visit}` },
]

export function Wordmark({ className = '' }) {
  return (
    <span className={`font-display leading-none tracking-[-0.02em] text-ink-900 ${className}`}>
      Wag <em className="font-normal text-wa-600">&amp;</em> Whisker
    </span>
  )
}

// Navbar: logo on the left, links in the middle, WhatsApp on the right.
// Gets a soft white backdrop and a hairline once the page scrolls.
function V1Masthead() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.documentElement.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.documentElement.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      <header className={`mh fixed inset-x-0 top-0 z-50 ${scrolled ? 'is-scrolled' : ''}`}>
        <nav aria-label="Main" className={`${SHELL} flex h-[4.5rem] items-center justify-between gap-6`}>
          <a href="#top" aria-label={`${SITE.name}, back to top`} className="block shrink-0">
            <Wordmark className="text-[1.6rem] [font-variation-settings:'opsz'_96] sm:text-[1.85rem]" />
          </a>

          <ul className="hidden items-center gap-9 lg:flex">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="nav-link text-[0.95rem] font-medium text-ink-700 transition-colors hover:text-ink-900">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noreferrer"
              aria-label={`Chat with ${SITE.name} on WhatsApp`}
              className="btn-shine flex items-center gap-2 rounded-full bg-wa-500 p-2.5 text-ink-900 transition-colors hover:bg-wa-600 sm:px-5 sm:py-2.5"
            >
              <WhatsAppIcon className="size-4" />
              <span className="hidden text-sm font-semibold sm:inline">WhatsApp us</span>
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="v1-menu"
              aria-label="Open menu"
              className="-mr-2 grid min-h-11 min-w-11 place-items-center lg:hidden"
            >
              <span aria-hidden="true" className="flex w-5 flex-col items-end gap-[5px]">
                <span className="h-[1.5px] w-full bg-ink-900" />
                <span className="h-[1.5px] w-3/4 bg-ink-900" />
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* Phone menu */}
      <div
        id="v1-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={`toc fixed inset-0 z-[70] flex flex-col bg-paper-100 px-6 pb-8 pt-5 lg:hidden ${open ? 'is-open' : ''}`}
      >
        <div className="flex items-center justify-between border-b border-paper-200 pb-4">
          <Wordmark className="text-[1.6rem]" />
          <button type="button" onClick={() => setOpen(false)} className="-mr-2 min-h-11 p-2 text-[0.95rem] font-medium text-ink-900">
            Close ✕
          </button>
        </div>
        <ol className="mt-4 flex-1">
          {MENU.map((c, i) => (
            <li key={c.href} style={{ transitionDelay: open ? `${80 + i * 45}ms` : '0ms' }}>
              <a
                href={c.href}
                tabIndex={open ? 0 : -1}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-4 border-b border-paper-200 py-3.5"
              >
                <span className="w-6 text-xs font-semibold text-wa-700">{String(i + 1).padStart(2, '0')}</span>
                <span className="font-display text-[1.6rem] leading-tight text-ink-900">{c.label}</span>
              </a>
            </li>
          ))}
        </ol>
        <div className="flex items-center gap-3 pt-6 text-ink-500">
          <PawIcon className="size-5 text-wa-600" />
          <p className="text-sm">{SITE.city}</p>
        </div>
      </div>
    </>
  )
}

export default V1Masthead

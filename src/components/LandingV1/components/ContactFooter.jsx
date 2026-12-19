import { useState } from 'react'
import { BUILT_BY, SECTION_IDS, SITE, whatsappLink } from '../../common/constants/siteInfo'
import { SHELL } from '../constants/layout'
import { CONTACT, FOOTER, PET_GROUP } from '../constants/footerContent'
import { WhatsAppIcon } from './V1Icons'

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

function FacebookIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4a20 20 0 0 0-2.2-.1c-2.2 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21z" />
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

// Footer social icons in each brand's own colour, linking to Auto Appy's
// official accounts. Auto Appy has no Facebook page, so that one opens the site.
const SOCIALS = [
  { name: 'WhatsApp', href: SITE.whatsappHref, bg: '#25D366', Icon: WhatsAppIcon },
  { name: 'Facebook', href: BUILT_BY.href, bg: '#1877F2', Icon: FacebookIcon },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/autoappy',
    bg: 'radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)',
    Icon: InstagramIcon,
  },
]

// Version 1, section 10: the closing WhatsApp panel (pets sitting on its top
// edge) and the footer: brand, section links, store, contact, and the
// "Demo website. Website by Auto Appy" credit.
function ContactFooter() {
  const [year] = useState(() => new Date().getFullYear())

  return (
    <>
      {/* Closing panel: text + CTA on the left, pet group inside on the right */}
      <section id={SECTION_IDS.contact} aria-labelledby="contact-title" className={`${SHELL} py-14 lg:py-16`}>
        <div className="relative grid overflow-hidden rounded-[2.25rem] bg-[radial-gradient(120%_140%_at_0%_0%,#6fe7a0_0%,#25d366_42%,#14a352_78%,#0e7f3f_100%)] text-ink-900 lg:grid-cols-12">
          {/* soft light behind the pets */}
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 bottom-[-30%] size-[34rem] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.35)_0%,rgba(255,255,255,0)_65%)]" />

          <div className="relative px-6 pb-4 pt-10 sm:px-10 lg:col-span-7 lg:py-14 lg:pl-14 lg:pr-4">
            <h2
              id="contact-title"
              className="font-display text-[clamp(2.4rem,8vw,3.4rem)] font-[380] leading-[1.02] tracking-[-0.03em] [font-variation-settings:'opsz'_144] lg:text-[clamp(2.8rem,4vw,4.2rem)]"
            >
              {CONTACT.title}
              <br />
              <em className="font-[340]">{CONTACT.titleEm}</em>
            </h2>
            <p className="mt-4 max-w-md text-[1.02rem] leading-relaxed text-ink-900/80">{CONTACT.intro}</p>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 rounded-full bg-ink-900 py-2.5 pl-2.5 pr-6 text-[1.05rem] font-semibold text-white transition-transform hover:-translate-y-0.5"
              >
                <span className="grid size-10 place-items-center rounded-full bg-wa-500 text-ink-900">
                  <WhatsAppIcon className="size-5" />
                </span>
                {CONTACT.cta}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <p className="flex items-center gap-2 text-sm text-ink-900/80">
                <span className="relative flex size-2">
                  <span className="absolute inset-0 animate-ping rounded-full bg-ink-900/40 motion-reduce:animate-none" />
                  <span className="relative size-2 rounded-full bg-ink-900" />
                </span>
                {CONTACT.reply}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[0.95rem] font-medium">
              <a href={SITE.phoneHref} className="inline-flex items-center gap-2 underline-offset-4 hover:underline">
                <PhoneIcon className="size-4" />
                {SITE.phone}
              </a>
              <a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-2 underline-offset-4 hover:underline">
                <MailIcon className="size-4" />
                {SITE.email}
              </a>
            </div>
          </div>

          {/* pets sitting on the bottom edge */}
          <div className="relative flex items-end justify-center px-6 pt-4 lg:col-span-5 lg:justify-end lg:pr-10 lg:pt-8">
            <img
              src={PET_GROUP.src}
              srcSet={PET_GROUP.srcSet}
              sizes="(min-width: 1024px) 26rem, 20rem"
              alt="A golden retriever puppy, a white kitten, a rabbit, a turtle and three small birds sitting together"
              width={PET_GROUP.width}
              height={PET_GROUP.height}
              loading="lazy"
              decoding="async"
              className="w-[20rem] max-w-full drop-shadow-[0_18px_30px_rgba(8,60,30,0.25)] lg:w-[min(26rem,100%)]"
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-ink-900 text-white/70">
        <div className={`${SHELL} grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8`}>
          <div className="lg:col-span-4">
            <a href="#top" className="font-display text-[1.9rem] leading-none tracking-[-0.02em] text-white [font-variation-settings:'opsz'_96]">
              Wag <em className="font-normal text-wa-500">&amp;</em> Whisker
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed">{FOOTER.tagline}</p>
            <ul className="mt-5 flex items-center gap-3">
              {SOCIALS.map(({ name, href, bg, Icon }) => (
                <li key={name}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${name} (opens in a new tab)`}
                    className="grid size-10 place-items-center rounded-full text-white transition-transform hover:-translate-y-0.5"
                    style={{ background: bg }}
                  >
                    <Icon className="size-5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {FOOTER.columns.map((col) => (
            <nav key={col.title} aria-label={col.title} className="lg:col-span-2">
              <p className="text-sm font-semibold text-white">{col.title}</p>
              <ul className="mt-3 space-y-2 text-sm">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="transition-colors hover:text-wa-500">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="text-sm lg:col-span-4">
            <p className="font-semibold text-white">Visit us</p>
            <address className="mt-3 not-italic leading-relaxed">
              {FOOTER.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <p className="mt-2">{FOOTER.hours}</p>
            <ul className="mt-4 space-y-1.5">
              <li>
                <a href={SITE.phoneHref} className="transition-colors hover:text-wa-500">
                  {SITE.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`} className="transition-colors hover:text-wa-500">
                  {SITE.email}
                </a>
              </li>
              <li>
                <a href={SITE.mapHref} target="_blank" rel="noreferrer" className="transition-colors hover:text-wa-500">
                  Get directions →<span className="sr-only"> (opens Google Maps in a new tab)</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className={`${SHELL} flex flex-col gap-2 py-5 text-xs sm:flex-row sm:items-center sm:justify-between`}>
            <p>
              © {year} {SITE.name}. All rights reserved.
            </p>
            <p>
              Demo website. Website by{' '}
              <a href={BUILT_BY.href} target="_blank" rel="noreferrer" className="font-semibold text-white underline decoration-wa-500 decoration-2 underline-offset-4 hover:text-wa-500">
                {BUILT_BY.name}
              </a>
            </p>
          </div>
        </div>
      </footer>
    </>
  )
}

export default ContactFooter

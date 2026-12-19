import { SECTION_IDS, SITE, whatsappLink } from '../../common/constants/siteInfo'
import { SHELL } from '../constants/layout'
import { CHATS, STORIES } from '../constants/storiesContent'
import { WhatsAppIcon } from './V1Icons'

function Star({ className = '' }) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M10 1.8l2.5 5.2 5.7.8-4.1 4 1 5.7L10 14.8l-5.1 2.7 1-5.7-4.1-4 5.7-.8z" />
    </svg>
  )
}

// WhatsApp's blue double tick, for messages the store sent.
function Ticks() {
  return (
    <svg viewBox="0 0 18 11" aria-hidden="true" className="ml-1 inline size-3.5 text-[#53bdeb]">
      <path d="M1 6l3 3 6-7M7 9l1 0 6-7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

const initials = (name) =>
  name
    .split(' ')
    .map((w) => w[0])
    .join('')

function Chat({ chat }) {
  return (
    <li className="rounded-[1.4rem] border border-paper-200 bg-[#f7f5f0] p-3">
      <div className="flex items-center gap-2.5 px-1 pb-2.5">
        <span
          className="grid size-8 shrink-0 place-items-center rounded-full text-xs font-bold text-white"
          style={{ background: chat.color }}
          aria-hidden="true"
        >
          {initials(chat.name)}
        </span>
        <div className="min-w-0 leading-tight">
          <p className="text-sm font-semibold text-ink-900">{chat.name}</p>
          <p className="text-xs text-ink-500">Pet parent · {chat.area}</p>
        </div>
      </div>
      <div className="space-y-1.5">
        {chat.messages.map((m) => {
          const us = m.from === 'us'
          return (
            <div key={m.time + m.from} className={`flex ${us ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[88%] rounded-2xl px-2.5 py-1.5 text-[0.88rem] leading-snug text-ink-900 border border-paper-200 ${
                  us ? 'rounded-tr-md bg-[#d9fdd3]' : 'rounded-tl-md bg-white'
                }`}
              >
                {us && <span className="sr-only">{SITE.name} replied: </span>}
                {m.img && (
                  <img
                    src={m.img}
                    alt=""
                    width="360"
                    height="360"
                    loading="lazy"
                    decoding="async"
                    className="mb-1.5 aspect-[16/9] w-full rounded-xl bg-white object-contain"
                  />
                )}
                {m.text}
                <span className="float-right ml-2 mt-1.5 text-[0.65rem] leading-none text-ink-500">
                  {m.time}
                  {us && <Ticks />}
                </span>
              </div>
            </div>
          )
        })}
      </div>
    </li>
  )
}

// One column of chats that scrolls slowly on a loop. The list is repeated
// once so the loop has no seam; the copy is hidden from screen readers.
function ChatColumn({ chats, reverse, className = '' }) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <div className={`chat-roll ${reverse ? 'is-reverse' : ''}`}>
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1 || undefined} className="space-y-3 pb-3">
            {chats.map((c) => (
              <Chat key={c.name} chat={c} />
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}

// Version 1, section 8: "Pet parent stories". Reviews shown as WhatsApp chats
// with the store (the customer's message, a pet photo, the store's reply),
// rolling slowly in two columns; hovering pauses them.
function PetParentStories() {
  const left = CHATS.filter((_, i) => i % 2 === 0)
  const right = CHATS.filter((_, i) => i % 2 === 1)

  return (
    <section
      id={SECTION_IDS.stories}
      aria-labelledby="stories-title"
      className={`${SHELL} grid gap-10 pb-16 pt-10 sm:pb-20 lg:grid-cols-12 lg:items-center lg:gap-12 lg:pb-12 lg:pt-6`}
    >
      <div className="lg:col-span-5">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-wa-700">{STORIES.kicker}</p>
        <h2
          id="stories-title"
          className="mt-2 font-display text-[clamp(2.4rem,8vw,3.2rem)] font-[380] leading-[1.02] tracking-[-0.03em] text-ink-900 [font-variation-settings:'opsz'_144] lg:text-[clamp(2.6rem,3.6vw,3.8rem)]"
        >
          {STORIES.title} <em className="font-[340] text-wa-600">{STORIES.titleEm}</em>
        </h2>
        <p className="mt-3 max-w-md text-[1.02rem] leading-relaxed text-ink-700">{STORIES.intro}</p>

        <div className="mt-6 flex items-center gap-4">
          <p className="font-display text-[3rem] leading-none text-ink-900 [font-variation-settings:'opsz'_144]">{STORIES.rating}</p>
          <div>
            <p className="flex gap-0.5 text-[#f5a524]" aria-label={`Rated ${STORIES.rating} out of 5`}>
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="size-4" />
              ))}
            </p>
            <p className="mt-1 text-sm text-ink-500">{STORIES.reviews}</p>
          </div>
          <div className="ml-auto hidden -space-x-2 sm:flex" aria-hidden="true">
            {CHATS.slice(0, 4).map((c) => (
              <span
                key={c.name}
                className="grid size-9 place-items-center rounded-full border-2 border-white text-xs font-bold text-white"
                style={{ background: c.color }}
              >
                {initials(c.name)}
              </span>
            ))}
          </div>
        </div>

        <a
          href={whatsappLink(`Hi ${SITE.name}, I'd love to share my pet's story with you!`)}
          target="_blank"
          rel="noreferrer"
          className="btn-shine mt-6 inline-flex items-center gap-2 rounded-full bg-wa-500 px-6 py-3 text-[0.95rem] font-semibold text-ink-900"
        >
          <WhatsAppIcon className="size-5" />
          {STORIES.cta}
          <span className="sr-only"> on WhatsApp (opens in a new tab)</span>
        </a>
      </div>

      <div className="chat-wall grid h-[34rem] grid-cols-1 gap-3 overflow-hidden rounded-[1.75rem] border border-paper-200 bg-white p-3 sm:grid-cols-2 lg:col-span-7 lg:h-[clamp(28rem,74svh,38rem)]">
        <ChatColumn chats={CHATS} className="sm:hidden" />
        <ChatColumn chats={left} className="hidden sm:block" />
        <ChatColumn chats={right} reverse className="hidden sm:block" />
      </div>
    </section>
  )
}

export default PetParentStories

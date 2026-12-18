import { useState } from 'react'
import { SECTION_IDS, SITE, whatsappLink } from '../../common/constants/siteInfo'
import { SHELL } from '../constants/layout'
import { FOOD_FINDER, FOOD_PETS } from '../constants/foodFinderContent'
import { WhatsAppIcon } from './V1Icons'

const rupees = (n) => `₹${n.toLocaleString('en-IN')}`

function Chip({ active, onClick, children, className = '' }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`inline-flex items-center gap-2 rounded-full border text-[0.9rem] font-medium transition-colors ${
        active
          ? 'border-ink-900 bg-ink-900 text-white'
          : 'border-paper-200 bg-white text-ink-700 hover:border-ink-900/40 hover:text-ink-900'
      } ${className}`}
    >
      {children}
    </button>
  )
}

function Step({ n, label, children }) {
  return (
    <div role="group" aria-labelledby={`ff-step-${n}`}>
      <p id={`ff-step-${n}`} className="flex items-center gap-2.5 text-sm font-semibold text-ink-900">
        <span className="grid size-6 place-items-center rounded-full bg-wa-500 text-xs font-bold text-ink-900">{n}</span>
        {label}
      </p>
      <div className="mt-2.5 flex flex-wrap gap-2">{children}</div>
    </div>
  )
}

// "+ Add" turns into "✓ Added" (tap again to take it out).
function AddButton({ added, onClick, label, big = false }) {
  return (
    <button
      type="button"
      aria-pressed={added}
      onClick={onClick}
      className={`inline-flex shrink-0 items-center justify-center gap-1 rounded-full font-semibold transition-colors ${
        big ? 'px-4 py-2 text-sm' : 'px-3 py-1.5 text-[0.8rem]'
      } ${added ? 'bg-wa-100 text-wa-700' : 'bg-ink-900 text-white hover:bg-ink-700'}`}
    >
      {added ? '✓ Added' : '+ Add'}
      <span className="sr-only"> {label} {added ? '(tap to remove)' : 'to cart'}</span>
    </button>
  )
}

function QtyButton({ onClick, label, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="grid size-6 place-items-center rounded-full border border-paper-200 bg-white text-sm leading-none text-ink-900 hover:border-ink-900/40"
    >
      {children}
    </button>
  )
}

const orderMessage = (cart, total, free) =>
  [
    `Hi ${SITE.name}, I'd like to order:`,
    ...cart.map((c, i) => `${i + 1}. ${c.name} x${c.qty} = ${rupees(c.price * c.qty)}`),
    `Total: ${rupees(total)}`,
    `Delivery: ${free ? 'Free' : 'please tell me the charge'}`,
    'Please confirm and share the delivery time.',
  ].join('\n')

// Version 1, section 4: "Food finder". Three quick choices on the left; on
// the right the food to buy, how much to feed, a tip and the extras that go
// with it. Every item has "+ Add"; the cart beside it shows name, quantity,
// price and total, and sends the whole order on WhatsApp.
function FoodFinder() {
  const [petIdx, setPetIdx] = useState(0)
  const [ageIdx, setAgeIdx] = useState(0)
  const [needIdx, setNeedIdx] = useState(0)
  const [cart, setCart] = useState([])

  const pet = FOOD_PETS[petIdx]
  const age = pet.ages[ageIdx]
  const need = pet.needs[needIdx]
  const foodItem = { name: `${age.food.name} (${age.food.pack})`, price: age.food.price }

  const pickPet = (i) => {
    setPetIdx(i)
    setAgeIdx(0)
    setNeedIdx(0)
  }

  const inCart = (name) => cart.some((c) => c.name === name)
  const toggle = (it) =>
    setCart((c) => (c.some((x) => x.name === it.name) ? c.filter((x) => x.name !== it.name) : [...c, { ...it, qty: 1 }]))
  const changeQty = (name, d) =>
    setCart((c) => c.map((x) => (x.name === name ? { ...x, qty: x.qty + d } : x)).filter((x) => x.qty > 0))

  const count = cart.reduce((s, c) => s + c.qty, 0)
  const total = cart.reduce((s, c) => s + c.price * c.qty, 0)
  const free = total >= FOOD_FINDER.freeDeliveryAt

  return (
    <section
      id={SECTION_IDS.food}
      aria-labelledby="food-finder-title"
      className={`${SHELL} grid gap-8 pb-16 pt-10 sm:pb-20 lg:grid-cols-12 lg:items-center lg:gap-10 lg:pb-14 lg:pt-8`}
    >
      {/* Questions */}
      <div className="lg:col-span-5">
        <h2
          id="food-finder-title"
          className="font-display text-[clamp(2.4rem,8vw,3.2rem)] font-[380] leading-none tracking-[-0.03em] text-ink-900 [font-variation-settings:'opsz'_144] lg:text-[clamp(2.6rem,3.6vw,3.8rem)]"
        >
          {FOOD_FINDER.title} <em className="font-[340] text-wa-600">{FOOD_FINDER.titleEm}</em>
        </h2>
        <p className="mt-3 max-w-md text-[1.02rem] leading-relaxed text-ink-700 lg:mt-2">{FOOD_FINDER.intro}</p>

        <div className="mt-6 space-y-4 lg:mt-5 lg:space-y-3.5">
          <Step n="1" label={FOOD_FINDER.steps[0]}>
            {FOOD_PETS.map((p, i) => (
              <Chip key={p.name} active={i === petIdx} onClick={() => pickPet(i)} className="py-0.5 pl-0.5 pr-3">
                <img src={p.thumb} alt="" width="360" height="360" loading="lazy" decoding="async" className="size-7 rounded-full bg-white object-contain" />
                {p.name}
              </Chip>
            ))}
          </Step>
          <Step n="2" label={FOOD_FINDER.steps[1]}>
            {pet.ages.map((a, i) => (
              <Chip key={a.label} active={i === ageIdx} onClick={() => setAgeIdx(i)} className="px-3.5 py-1.5">
                {a.label}
                <span className={`text-xs font-normal ${i === ageIdx ? 'text-white/70' : 'text-ink-500'}`}>{a.hint}</span>
              </Chip>
            ))}
          </Step>
          <Step n="3" label={FOOD_FINDER.steps[2]}>
            {pet.needs.map((nd, i) => (
              <Chip key={nd.label} active={i === needIdx} onClick={() => setNeedIdx(i)} className="px-3.5 py-1.5">
                {nd.label}
              </Chip>
            ))}
          </Step>
        </div>
      </div>

      {/* Pick + cart */}
      <div className="grid overflow-hidden rounded-[2rem] border border-paper-200 bg-white shadow-[0_30px_60px_-40px_rgb(21_19_28/0.35)] sm:grid-cols-[1.25fr_1fr] lg:col-span-7">
        {/* Our pick */}
        <div key={`${petIdx}-${ageIdx}-${needIdx}`} className="ff-result p-5 sm:p-6" aria-live="polite">
          <div className="flex items-start gap-3">
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-wa-700">{FOOD_FINDER.pickLabel}</p>
              <p className="mt-1.5 font-display text-[1.45rem] leading-[1.12] tracking-[-0.02em] text-ink-900 [font-variation-settings:'opsz'_96]">
                {age.food.name}
              </p>
            </div>
            <img
              src={pet.thumb}
              alt=""
              width="360"
              height="360"
              loading="lazy"
              decoding="async"
              className="size-14 shrink-0 rounded-full bg-wa-100 object-contain p-1"
            />
          </div>
          <div className="mt-3 flex items-center justify-between gap-3">
            <p className="text-sm text-ink-500">
              {age.food.pack} · <span className="text-base font-semibold text-ink-900">{rupees(age.food.price)}</span>
            </p>
            <AddButton big added={inCart(foodItem.name)} onClick={() => toggle(foodItem)} label={foodItem.name} />
          </div>

          <dl className="mt-4 space-y-2 border-t border-paper-200 pt-4 text-sm leading-snug">
            <div>
              <dt className="inline font-semibold text-ink-900">{FOOD_FINDER.feedLabel}: </dt>
              <dd className="inline text-ink-700">{age.feed}</dd>
            </div>
            <div>
              <dt className="inline font-semibold text-ink-900">Tip: </dt>
              <dd className="inline text-ink-700">{need.tip}</dd>
            </div>
          </dl>

          <p className="mt-4 text-xs font-semibold text-ink-500">{FOOD_FINDER.addLabel}</p>
          <ul className="mt-1.5 divide-y divide-paper-200">
            {age.add.map((it) => (
              <li key={it.name} className="flex items-center gap-3 py-2">
                <span className="min-w-0 flex-1 text-sm text-ink-900">{it.name}</span>
                <span className="text-sm font-semibold text-ink-900">{rupees(it.price)}</span>
                <AddButton added={inCart(it.name)} onClick={() => toggle(it)} label={it.name} />
              </li>
            ))}
          </ul>
        </div>

        {/* Cart */}
        <div className="flex flex-col border-t border-paper-200 bg-wa-100/50 p-5 sm:border-l sm:border-t-0 sm:p-6">
          <p className="flex items-center justify-between text-sm font-semibold text-ink-900">
            {FOOD_FINDER.cartTitle}
            <span className="rounded-full bg-white px-2.5 py-0.5 text-xs text-ink-700">
              {count} {count === 1 ? 'item' : 'items'}
            </span>
          </p>

          {cart.length === 0 ? (
            <p className="my-auto py-8 text-center text-sm text-ink-500">{FOOD_FINDER.cartEmpty}</p>
          ) : (
            <ul className="no-scrollbar mt-3 max-h-[13.5rem] space-y-2.5 overflow-y-auto" aria-live="polite">
              {cart.map((c) => (
                <li key={c.name} className="rounded-xl bg-white p-2.5">
                  <p className="text-[0.82rem] font-medium leading-snug text-ink-900">{c.name}</p>
                  <div className="mt-1.5 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <QtyButton onClick={() => changeQty(c.name, -1)} label={`One less ${c.name}`}>−</QtyButton>
                      <span className="w-4 text-center text-sm font-semibold">{c.qty}</span>
                      <QtyButton onClick={() => changeQty(c.name, 1)} label={`One more ${c.name}`}>+</QtyButton>
                    </div>
                    <span className="text-sm font-semibold text-ink-900">{rupees(c.price * c.qty)}</span>
                  </div>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-auto pt-4">
            <div className="space-y-1 border-t border-ink-900/10 pt-3 text-sm">
              <p className="flex justify-between text-ink-700">
                Delivery
                <span className={free ? 'font-semibold text-wa-700' : ''}>{free ? 'Free' : 'Calculated on WhatsApp'}</span>
              </p>
              {!free && total > 0 && (
                <p className="text-xs text-ink-500">
                  Add {rupees(FOOD_FINDER.freeDeliveryAt - total)} more for free delivery
                </p>
              )}
              <p className="flex items-baseline justify-between pt-1 font-semibold text-ink-900">
                Total
                <span className="text-xl">{rupees(total)}</span>
              </p>
            </div>
            {cart.length > 0 ? (
              <a
                href={whatsappLink(orderMessage(cart, total, free))}
                target="_blank"
                rel="noreferrer"
                className="btn-shine mt-3 flex items-center justify-center gap-2 rounded-full bg-wa-500 px-5 py-3 text-[0.95rem] font-semibold text-ink-900"
              >
                <WhatsAppIcon className="size-5" />
                Order on WhatsApp
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : (
              <span className="mt-3 flex cursor-not-allowed items-center justify-center gap-2 rounded-full bg-ink-900/10 px-5 py-3 text-[0.95rem] font-semibold text-ink-500">
                <WhatsAppIcon className="size-5" />
                Order on WhatsApp
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default FoodFinder

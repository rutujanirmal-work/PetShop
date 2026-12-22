import { useEffect, useRef, useState } from 'react'
import Matter from 'matter-js'
import { SECTION_IDS } from '../../common/constants/siteInfo'
import { SHELL } from '../constants/layout'
import { REVIEWS, STORIES } from '../constants/storyTagsContent'

const { Bodies, Body, Composite, Engine, Events, Mouse, MouseConstraint, Runner } = Matter

const TONES = {
  flame: 'bg-flame-500 text-white',
  navy: 'bg-navy-900 text-white',
  sun: 'bg-sun-300 text-navy-900',
  green: 'bg-[#d9f2e3] text-navy-900',
  white: 'bg-white text-navy-900 ring-1 ring-inset ring-navy-900/15',
}

const WALL = 200 // wall thickness, so fast tags cannot tunnel through

function Stars() {
  return (
    <span className="text-sun-400" aria-label="5 out of 5 stars">
      ★★★★★
    </span>
  )
}

// Version 2, section 7: "Pet parent stories". When the section comes on
// screen, short review tags drop into a box and pile up with real physics
// (matter-js). Mouse users can grab and throw them; hovering or tapping a tag
// shows the full review in the card on the left.
function StoryTags() {
  const sectionRef = useRef(null)
  const boxRef = useRef(null)
  const tagRefs = useRef([])
  const [active, setActive] = useState(0)
  const [seen, setSeen] = useState(false)
  const r = REVIEWS[active]

  // Start the drop once the box is well on screen.
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true)
          io.disconnect()
        }
      },
      { threshold: 0.4 },
    )
    io.observe(boxRef.current)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!seen) return undefined
    const box = boxRef.current
    const W = box.clientWidth
    const H = box.clientHeight
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const engine = Engine.create()
    const walls = [
      Bodies.rectangle(W / 2, H + WALL / 2, W + WALL * 2, WALL, { isStatic: true }),
      Bodies.rectangle(-WALL / 2, H / 2 - H, WALL, H * 4, { isStatic: true }),
      Bodies.rectangle(W + WALL / 2, H / 2 - H, WALL, H * 4, { isStatic: true }),
    ]
    Composite.add(engine.world, walls)

    const els = tagRefs.current
    const bodies = els.map((el, i) => {
      const w = el.offsetWidth
      const h = el.offsetHeight
      const x = w / 2 + 8 + Math.random() * Math.max(1, W - w - 16)
      return Bodies.rectangle(x, still ? H - h * (1 + (i % 4)) : -h - i * 18, w, h, {
        chamfer: { radius: h / 2 },
        angle: (Math.random() - 0.5) * 0.6,
        restitution: 0.3,
        friction: 0.5,
        frictionAir: 0.012,
      })
    })

    // Drop the tags one after another.
    const timers = bodies.map((b, i) => setTimeout(() => Composite.add(engine.world, b), still ? 0 : i * 160))
    // Once all have fallen in, close the top so thrown tags stay inside.
    const lid = Bodies.rectangle(W / 2, -WALL / 2, W + WALL * 2, WALL, { isStatic: true })
    timers.push(setTimeout(() => Composite.add(engine.world, lid), bodies.length * 160 + 1800))

    // Grab and throw with a mouse only; on touch screens the page must scroll.
    let mouse
    if (window.matchMedia('(pointer: fine)').matches) {
      mouse = Mouse.create(box)
      box.removeEventListener('wheel', mouse.mousewheel)
      box.removeEventListener('touchmove', mouse.mousemove)
      box.removeEventListener('touchstart', mouse.mousedown)
      box.removeEventListener('touchend', mouse.mouseup)
      Composite.add(engine.world, MouseConstraint.create(engine, { mouse, constraint: { stiffness: 0.2, render: { visible: false } } }))
    }

    Events.on(engine, 'afterUpdate', () => {
      bodies.forEach((b, i) => {
        const el = els[i]
        // A tag that escaped somehow goes back to the top.
        if (b.position.y > H + 200 || b.position.x < -200 || b.position.x > W + 200) {
          Body.setPosition(b, { x: W / 2, y: 40 })
          Body.setVelocity(b, { x: 0, y: 0 })
        }
        el.style.transform = `translate(${b.position.x - el.offsetWidth / 2}px, ${b.position.y - el.offsetHeight / 2}px) rotate(${b.angle}rad)`
      })
    })

    const runner = Runner.create()
    Runner.run(runner, engine)

    // Pause the simulation while the box is off screen.
    const io = new IntersectionObserver(([e]) => {
      runner.enabled = e.isIntersecting
    })
    io.observe(box)

    return () => {
      timers.forEach(clearTimeout)
      io.disconnect()
      Runner.stop(runner)
      Events.off(engine)
      Composite.clear(engine.world, false)
      Engine.clear(engine)
      if (mouse) {
        box.removeEventListener('mousemove', mouse.mousemove)
        box.removeEventListener('mousedown', mouse.mousedown)
        box.removeEventListener('mouseup', mouse.mouseup)
      }
    }
  }, [seen])

  return (
    <section
      ref={sectionRef}
      id={SECTION_IDS.stories}
      aria-labelledby="stories-title"
      className={`${SHELL} pt-16 pb-14 lg:pt-[clamp(3rem,9svh,5rem)] lg:pb-[clamp(1.25rem,3svh,3rem)]`}
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-semibold text-flame-600">{STORIES.kicker}</p>
          <h2
            id="stories-title"
            className="mt-1 font-grotesk text-[clamp(2.1rem,7.5vw,2.8rem)] font-extrabold leading-[0.98] tracking-[-0.04em] lg:text-[clamp(2.2rem,3vw,3rem)]"
          >
            {STORIES.title} <span className="text-flame-600">{STORIES.titleEm}</span>
          </h2>
          <p className="mt-2 text-[0.95rem] text-navy-700">{STORIES.text}</p>
        </div>
        <p className="flex items-center gap-2.5">
          <span className="font-grotesk text-[2.2rem] font-extrabold leading-none tracking-[-0.04em]">{STORIES.rating}</span>
          <span className="text-[0.82rem] leading-tight text-navy-700">
            <Stars />
            <span className="block">{STORIES.reviews}</span>
          </span>
        </p>
      </div>

      <div className="mt-5 grid gap-3 lg:mt-[clamp(1rem,3svh,1.5rem)] lg:h-[clamp(18rem,56svh,27rem)] lg:grid-cols-12 lg:gap-4">
        {/* The full review */}
        <article key={active} aria-live="polite" className="v2-fade order-2 flex flex-col rounded-[1.75rem] bg-navy-900 p-5 text-white sm:p-6 lg:order-1 lg:col-span-4">
          <p className="text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-sun-300">“{r.tag}”</p>
          <blockquote className="mt-3 font-grotesk text-[clamp(1.1rem,1.5vw,1.3rem)] font-semibold leading-snug tracking-[-0.01em]">{r.text}</blockquote>
          <div className="mt-auto flex items-center gap-3 pt-5">
            <span className="relative size-12 shrink-0 overflow-hidden rounded-full bg-white/15">
              <img src={r.avatar} alt="" width="480" height="600" loading="lazy" decoding="async" className="absolute bottom-0 left-1/2 h-[115%] w-auto max-w-none -translate-x-1/2" />
            </span>
            <p className="min-w-0 text-[0.85rem] leading-tight">
              <span className="block font-semibold">
                {r.name} <span className="font-normal text-white/60">· {r.area}</span>
              </span>
              <span className="block text-white/60">{r.pet}</span>
              <Stars />
            </p>
          </div>
        </article>

        {/* The tag pit */}
        <div
          ref={boxRef}
          role="group"
          aria-label={STORIES.hint}
          className="relative order-1 h-[22rem] touch-pan-y select-none overflow-hidden rounded-[1.75rem] bg-flame-50 sm:h-[24rem] lg:order-2 lg:col-span-8 lg:h-auto"
        >
          {REVIEWS.map((t, i) => (
            <button
              key={t.tag}
              ref={(el) => {
                tagRefs.current[i] = el
              }}
              type="button"
              onPointerEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              aria-pressed={i === active}
              style={{ transform: 'translate(-9999px, 0)' }}
              className={`absolute left-0 top-0 inline-flex cursor-grab items-center gap-2 whitespace-nowrap rounded-full py-1.5 pl-1.5 pr-4 font-grotesk text-[0.92rem] font-bold tracking-[-0.01em] will-change-transform active:cursor-grabbing sm:text-[1.02rem] lg:py-2 lg:pl-2 lg:pr-5 lg:text-[1.08rem] ${TONES[t.tone]} ${
                i === active ? 'outline-2 outline-offset-2 outline-flame-600' : ''
              }`}
            >
              <span className="relative size-7 shrink-0 overflow-hidden rounded-full bg-white/80 lg:size-8">
                <img src={t.avatar} alt="" width="480" height="600" loading="lazy" decoding="async" draggable="false" className="absolute bottom-0 left-1/2 h-[118%] w-auto max-w-none -translate-x-1/2" />
              </span>
              {t.tag}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

export default StoryTags

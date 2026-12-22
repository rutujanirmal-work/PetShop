import { useCallback, useEffect, useRef, useState } from 'react'
import { SECTION_IDS } from '../../common/constants/siteInfo'
import { SHELL } from '../constants/layout'
import { PROMISES, STATS, TRUST } from '../constants/trustScratchContent'

const num = (i) => String(i + 1).padStart(2, '0')
const BRUSH = 22 // scratch radius in CSS px
const DONE_AT = 0.45 // share of foil removed before the card clears itself

// Paints the silver foil: brushed metal gradient, fine diagonal lines, a
// dashed frame and the card number with "Scratch here".
function paintFoil(ctx, w, h, label, n) {
  ctx.globalCompositeOperation = 'source-over'
  const g = ctx.createLinearGradient(0, 0, w, h)
  g.addColorStop(0, '#b9bec8')
  g.addColorStop(0.35, '#eef0f4')
  g.addColorStop(0.55, '#c4c8d0')
  g.addColorStop(0.8, '#e9ebef')
  g.addColorStop(1, '#aeb3bd')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, w, h)

  ctx.strokeStyle = 'rgba(255,255,255,0.35)'
  ctx.lineWidth = 1
  for (let x = -h; x < w; x += 7) {
    ctx.beginPath()
    ctx.moveTo(x, h)
    ctx.lineTo(x + h, 0)
    ctx.stroke()
  }

  ctx.setLineDash([6, 6])
  ctx.strokeStyle = 'rgba(20,33,61,0.25)'
  ctx.lineWidth = 1.5
  ctx.strokeRect(12, 12, w - 24, h - 24)
  ctx.setLineDash([])

  ctx.fillStyle = 'rgba(20,33,61,0.55)'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  const font = "'Bricolage Grotesque Variable', system-ui, sans-serif"
  ctx.font = `800 ${Math.round(Math.min(w, h) * 0.34)}px ${font}`
  ctx.fillText(n, w / 2, h / 2 - h * 0.06)
  ctx.font = `700 ${Math.max(13, Math.round(w * 0.06))}px ${font}`
  ctx.fillText(label.toUpperCase(), w / 2, h / 2 + h * 0.13)
}

function ScratchCard({ promise, index, revealed, onReveal }) {
  const boxRef = useRef(null)
  const canvasRef = useRef(null)
  const state = useRef({ down: false, last: null, moves: 0 })

  // Size the canvas to the card and paint the foil (again on resize).
  useEffect(() => {
    if (revealed) return undefined
    const box = boxRef.current
    const canvas = canvasRef.current
    const draw = () => {
      const { width, height } = box.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      const ctx = canvas.getContext('2d', { willReadFrequently: true })
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      paintFoil(ctx, width, height, TRUST.foil, num(index))
    }
    let ro
    document.fonts?.ready.then(() => {
      draw()
      ro = new ResizeObserver(draw)
      ro.observe(box)
    })
    return () => ro?.disconnect()
  }, [index, revealed])

  const cleared = () => {
    const c = canvasRef.current
    const { data } = c.getContext('2d').getImageData(0, 0, c.width, c.height)
    let clear = 0
    let total = 0
    for (let i = 3; i < data.length; i += 4 * 24) {
      total++
      if (data[i] === 0) clear++
    }
    return clear / total
  }

  const scratch = (e) => {
    const c = canvasRef.current
    const r = c.getBoundingClientRect()
    const p = { x: e.clientX - r.left, y: e.clientY - r.top }
    const ctx = c.getContext('2d')
    ctx.globalCompositeOperation = 'destination-out'
    ctx.strokeStyle = '#000'
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.lineWidth = BRUSH * 2
    ctx.beginPath()
    const from = state.current.last ?? p
    ctx.moveTo(from.x, from.y)
    ctx.lineTo(p.x, p.y)
    ctx.stroke()
    state.current.last = p
    if (++state.current.moves % 10 === 0 && cleared() > DONE_AT) onReveal(index)
  }

  // Mouse scratches just by moving over the card; touch and pen while pressed.
  const onMove = (e) => {
    if (revealed) return
    if (e.pointerType === 'mouse' || state.current.down) scratch(e)
  }
  const onDown = (e) => {
    if (revealed) return
    state.current.down = true
    state.current.last = null
    e.currentTarget.setPointerCapture?.(e.pointerId)
    scratch(e)
  }
  const onUp = () => {
    state.current.down = false
    state.current.last = null
  }

  return (
    <li ref={boxRef} className="relative h-[16rem] select-none overflow-hidden rounded-[1.5rem] sm:h-[18rem] lg:h-[clamp(16rem,50svh,22rem)]" style={{ background: promise.bg }}>
      <div className={`flex h-full flex-col p-4 sm:p-5 ${revealed ? 'v2-rise' : ''}`}>
        <p className="font-grotesk text-sm font-bold tabular-nums text-navy-900/50">{num(index)}</p>
        <h3 className="mt-1 font-grotesk text-[clamp(1.05rem,1.7vw,1.45rem)] font-extrabold leading-[1.05] tracking-[-0.03em]">{promise.title}</h3>
        <p className="mt-1.5 text-[0.8rem] leading-snug text-navy-700 sm:text-[0.86rem]">{promise.text}</p>
        <img
          src={promise.img.src}
          alt=""
          width={promise.img.w}
          height={promise.img.h}
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute bottom-0 left-1/2 h-[38%] sm:h-[48%] w-auto max-w-none -translate-x-1/2 object-contain"
        />
      </div>

      <canvas
        ref={canvasRef}
        aria-hidden="true"
        onPointerMove={onMove}
        onPointerDown={onDown}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onPointerLeave={() => {
          state.current.last = null
        }}
        className={`absolute inset-0 size-full cursor-grab touch-pan-y transition-opacity duration-500 ${revealed ? 'pointer-events-none opacity-0' : 'opacity-100'}`}
      />
      {!revealed && (
        <button type="button" onClick={() => onReveal(index)} className="sr-only focus:not-sr-only focus:absolute focus:bottom-3 focus:left-3 focus:rounded-full focus:bg-navy-900 focus:px-3 focus:py-1.5 focus:text-sm focus:text-white">
          {TRUST.revealOne} {num(index)}
        </button>
      )}
    </li>
  )
}

// Version 2, section 6: "Why trust us". Four silver scratch cards; each one
// hides a promise and a pet. The store's numbers sit underneath.
function TrustScratch() {
  const [revealed, setRevealed] = useState(() => PROMISES.map(() => false))
  const reveal = useCallback((i) => setRevealed((r) => (r[i] ? r : r.map((v, j) => v || j === i))), [])
  const count = revealed.filter(Boolean).length

  return (
    <section
      id={SECTION_IDS.trust}
      aria-labelledby="trust-title"
      className={`${SHELL} pt-16 pb-14 lg:pt-[clamp(3rem,9svh,5rem)] lg:pb-[clamp(1.25rem,3svh,3rem)]`}
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-semibold text-flame-600">{TRUST.kicker}</p>
          <h2
            id="trust-title"
            className="mt-1 font-grotesk text-[clamp(2.1rem,7.5vw,2.8rem)] font-extrabold leading-[0.98] tracking-[-0.04em] lg:text-[clamp(2.2rem,3vw,3rem)]"
          >
            {TRUST.title} <span className="text-flame-600">{TRUST.titleEm}</span>
          </h2>
          <p className="mt-2 text-[0.95rem] text-navy-700">{TRUST.text}</p>
        </div>
        <div className="flex items-center gap-3">
          <p className="text-sm font-semibold tabular-nums text-navy-700" aria-live="polite">
            {count} / {PROMISES.length} revealed
          </p>
          <button
            type="button"
            onClick={() => setRevealed(PROMISES.map(() => true))}
            disabled={count === PROMISES.length}
            className="rounded-full border border-navy-900/15 px-4 py-2 text-sm font-semibold transition-colors hover:bg-navy-900 hover:text-white disabled:pointer-events-none disabled:opacity-40"
          >
            {TRUST.revealAll}
          </button>
        </div>
      </div>

      <ul className="mt-5 grid grid-cols-2 gap-3 lg:mt-[clamp(1rem,3svh,1.5rem)] lg:grid-cols-4 lg:gap-[clamp(0.75rem,1.2vw,1.25rem)]">
        {PROMISES.map((p, i) => (
          <ScratchCard key={p.title} promise={p} index={i} revealed={revealed[i]} onReveal={reveal} />
        ))}
      </ul>

      <dl className="mt-5 grid grid-cols-2 gap-y-3 border-t border-navy-900/10 pt-4 lg:mt-[clamp(0.75rem,2.5svh,1.25rem)] lg:grid-cols-4 lg:pt-[clamp(0.6rem,2svh,1rem)]">
        {STATS.map(([v, l]) => (
          <div key={v} className="flex items-baseline gap-2">
            <dt className="font-grotesk text-[1.35rem] font-extrabold tracking-[-0.03em] text-navy-900">{v}</dt>
            <dd className="text-[0.82rem] text-navy-700">{l}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export default TrustScratch

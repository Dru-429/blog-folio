'use client'
import Image from 'next/image'
import {
  Fragment,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type RefObject
} from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Archivo_Black } from 'next/font/google'
import type {Caption, Expr} from '@/data/Spidy'
import SPIDEY_COMMENTS, { T } from '@/data/Spidy'

const archivo = Archivo_Black({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-archivo'
})

/* ---------- comic  ---------- */
type Phase = 'idle' | 'near' | 'click' | 'click2'

const CAPTION_REF_W = 768 // max-w-3xl, the width w/h/font were designed at
const HOLD_AFTER_LAST = 3200 // ms a click sequence stays up after its last caption
const VIEW_AMOUNT = 0.1 // start the near comments once 10% of the scene is in view
const COMPACT_W = 480 // below this scene width (px) we switch to the compact layout
const COMPACT_MAX_CAPTIONS = 3 // max captions visible at once in compact mode

/* ---------- scene data (from the original html) ---------- */

const FACE_CENTER = [T.face[0], T.face[1]] as const
const FACE_RADIUS = [T.face[2], T.face[3]] as const

/* ---------- expressions ---------- */

const KEYS = ['sx', 'sy', 'top', 'slant', 'bot', 'curve'] as const
const X: Record<string, Expr | readonly [Expr, Expr]> = {
  neutral: { sx: 1, sy: 1, top: 0, slant: 0, bot: 0, curve: 0 },
  alert: { sx: 1.03, sy: 1.1, top: 0.1, slant: 0.22, bot: 0.08, curve: 0 },
  shocked: { sx: 1.12, sy: 1.24, top: 0, slant: 0, bot: 0, curve: 0 },
  sleepy: { sx: 1, sy: 1, top: 0.52, slant: 0, bot: 0.04, curve: 0 },
  angry: { sx: 1, sy: 1, top: 0.2, slant: 0.55, bot: 0.12, curve: 0 },
  squint: { sx: 1.08, sy: 1, top: 0.34, slant: 0.12, bot: 0.4, curve: 0.1 },
  happy: { sx: 1, sy: 0.95, top: 0.04, slant: 0, bot: 0.5, curve: 0.9 },
  confused: [
    { sx: 1, sy: 1.12, top: 0, slant: -0.12, bot: 0, curve: 0 },
    { sx: 1, sy: 0.85, top: 0.28, slant: 0.35, bot: 0.05, curve: 0 }
  ],
  curious: { sx: 0.92, sy: 1, top: 0.12, slant: -0.2, bot: 0.05, curve: 0 }
}
const CLICK_CYCLE = ['angry', 'squint', 'confused', 'curious', 'sleepy']

const expr = (name: string, k: number): Expr => {
  const v = X[name] ?? X.neutral!
  return Array.isArray(v)
    ? (v as readonly [Expr, Expr])[k as 0 | 1]
    : (v as Expr)
}
const mix = (a: Expr, b: Expr, w: number): Expr => {
  const o = {} as Expr
  for (const k of KEYS) o[k] = a[k] + (b[k] - a[k]) * w
  return o
}

/* ---------- helpers ---------- */
const smooth = (a: number, b: number, v: number) => {
  const x = Math.min(1, Math.max(0, (v - a) / (b - a)))
  return x * x * (3 - 2 * x)
}
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v))
const hash = (a: number, b: number) => {
  const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453
  return x - Math.floor(x)
}

/** deterministic torn-paper edges (same output on server and client) */
function tornEdges () {
  let seed = 7
  const rnd = () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
  const edge = (n: number, base: number, amp: number) => {
    const out: number[] = []
    let w = 0
    for (let i = 0; i <= n; i++) {
      w = (w + (rnd() - 0.5) * amp * 0.9) * 0.82
      out.push(base + w + (rnd() - 0.5) * amp * 0.7)
    }
    return out
  }
  const poly = (a: number[], top: boolean) => {
    const n = a.length - 1
    const p = a.map((y, i) => `${((i / n) * 100).toFixed(1)}% ${y.toFixed(1)}%`)
    return top
      ? `polygon(0 0,100% 0,${p.reverse().join(',')})`
      : `polygon(${p.join(',')},100% 100%,0 100%)`
  }
  const strip = (top: boolean) => {
    const pap = edge(46, top ? 68 : 34, 9)
    const fib = pap.map(y => y + (top ? 1 : -1) * (4 + rnd() * 5))
    return { pap: poly(pap, top), fib: poly(fib, top) }
  }
  const t = strip(true)
  const b = strip(false)
  return { top: t, bot: b }
}

/* ---------- styles (scoped under .ss) ---------- */
const CSS = `
.ss{--sense-paper:var(--paper,oklch(0.975 0.008 85));--sense-rule:var(--rule,oklch(0.72 0.04 240 / 0.55));--sense-backdrop:oklch(0.14 0 0);--sense-fiber:oklch(0.98 0 0);--sense-type:oklch(0.94 0 0);width:100%;container-type:inline-size;container-name:ss}
.ss[data-mono="true"]{--sense-paper:var(--desk,oklch(0.975 0.008 85))}
.ss .tear{--cap-k:1;position:relative;container-type:inline-size;aspect-ratio:2.44/1;overflow:hidden;background:var(--sense-backdrop);border-radius:4px;margin:0}
.ss .big{position:absolute;left:-.5cqw;top:50%;transform:translateY(-50%);z-index:0;font-family:var(--font-archivo),Impact,"Arial Black",sans-serif;font-weight:900;font-size:min(10vw,92px);font-size:10.4cqw;line-height:1;white-space:nowrap;color:var(--sense-type);user-select:none}
.ss .spk{position:absolute;right:2.5cqw;top:38%;width:24cqw;z-index:2;transform:scale(calc(1 + var(--i,0)*.3));transform-origin:center;pointer-events:none}
.ss .spk .r{transform-box:fill-box;transform-origin:center;animation:ss-spin 14s linear infinite}
.ss .spk .r:nth-child(2){animation-duration:9s;animation-direction:reverse}
@keyframes ss-spin{to{transform:rotate(360deg)}}
.ss .strip{position:absolute;left:-1%;right:-1%;z-index:1;filter:drop-shadow(0 5px 7px rgba(0,0,11,.5));pointer-events:none}
.ss .strip.top{top:0;height:20%}
.ss .strip.bot{bottom:0;height:21%;z-index:4}
.ss .strip i{position:absolute;inset:0}
.ss .fib{background:color-mix(in oklch,var(--sense-paper) 85%,var(--sense-fiber))}
.ss .pap{background:var(--sense-paper)}
.ss .pap::before{content:"";position:absolute;inset:0;transition:transform 650ms ease;transform-origin:left;background-image:linear-gradient(180deg,transparent calc(100% - 1.5px),var(--sense-rule) calc(100% - 1.5px));background-size:100% var(--sense-line,36px);background-repeat:repeat-y;background-position-y:var(--sense-rule-offset,0px)}
.ss .pap::after{content:"";position:absolute;inset:0 auto 0 var(--sense-margin-left,-10px);width:5px;border-left:1px solid var(--margin-rule);border-right:1px solid var(--margin-rule);transform-origin:top;transition:transform 650ms ease}
.ss[data-mono="true"] .pap::before{transform:scaleX(0)}
.ss[data-mono="true"] .pap::after{transform:scaleY(0)}
.ss .fig{position:absolute;height:113%;aspect-ratio:856/826;left:50%;top:0;transform:translateX(-50%);z-index:3}
.ss .head{position:absolute;inset:0;transform-origin:50% 62%;pointer-events:none}
.ss .head>img{position:absolute;inset:0;width:100%;height:100%;display:block;max-width:none}
.ss .head>.ol{filter:drop-shadow(0 4px 9px rgba(0,0,0,.55))}
.ss .eyes{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible}
.ss .bolts{position:absolute;inset:0;z-index:4;pointer-events:none}
.ss .bolts img{position:absolute;opacity:0;will-change:transform,opacity;max-width:none;height:auto}
.ss .face{position:absolute;border-radius:50%;z-index:5;cursor:pointer}
.ss .face:focus-visible{outline:2px dashed var(--sense-type);outline-offset:5px}

/* ---------- responsive: taller scene + bigger captions on small containers ---------- */
@container ss (max-width:560px){
  .ss .tear{aspect-ratio:1.7/1;--cap-k:1.35}
}
@container ss (max-width:400px){
  .ss .tear{aspect-ratio:1.25/1;--cap-k:1.7}
  .ss .fig{height:108%}
}

@media (prefers-reduced-motion:reduce){.ss .spk .r{animation:none}.ss .pap::before,.ss .pap::after{transition:none}}
`

type Shared = {
  mx: number
  my: number
  last: number
  burst: number
  ci: number
  cu: number
}
const OFFSCREEN = -1e4

/**
 * One comic caption box.
 * Sizes use cqw (scales with the scene) multiplied by --cap-k (set per breakpoint in the CSS),
 * and the position is clamped so a caption can never spill outside the scene.
 */
function CaptionBox ({ c, reduced }: { c: Caption; reduced: boolean }) {
  const cq = (px: number) =>
    `calc(${((px / CAPTION_REF_W) * 100).toFixed(3)}cqw * var(--cap-k, 1))`
  const w = cq(c.w)
  const h = cq(c.h)

  return (
    <motion.div
      className='pointer-events-none absolute flex select-none items-center justify-center overflow-hidden border-2 min-[480px]:border-[3px] border-[#111] bg-[radial-gradient(rgba(0,0,0,0.14)_1px,transparent_1px)] bg-[length:4px_4px] px-1 py-0.5 min-[480px]:px-2 min-[480px]:py-1 text-center font-[family-name:var(--font-archivo)] italic uppercase leading-[1.12] tracking-tight text-[#1a1a1a] shadow-[2px_2px_0_#111] min-[480px]:shadow-[3px_3px_0_#111]'
      style={{
        // never let a caption spill outside the scene
        left: `min(${c.x}%, calc(100% - ${w}))`,
        top: `min(${c.y}%, calc(100% - ${h}))`,
        width: w,
        height: h,
        zIndex: c.z,
        backgroundColor: c.color,
        fontSize: `max(8px, ${cq(Math.round(c.h * 0.3))})`
      }}
      initial={
        reduced
          ? { opacity: 0, rotate: c.rotate }
          : { opacity: 0, scale: 0.3, rotate: c.rotate - 10 }
      }
      animate={{
        opacity: 1,
        scale: 1,
        rotate: c.rotate,
        transition: reduced
          ? { duration: 0.15 }
          : { type: 'spring', stiffness: 520, damping: 17, mass: 0.7 }
      }}
      exit={{
        opacity: 0,
        scale: reduced ? 1 : 0.6,
        transition: { duration: 0.18, ease: 'easeIn' }
      }}
    >
      {c.text}
    </motion.div>
  )
}

/**
 * Spider-Sense scene.
 * @param mono      page is in monospace mode (hides the ruled lines on the torn paper)
 * @param trackRef  ref of the element whose area the cursor is followed in.
 *                  Falls back to the scene itself when omitted.
 */
export function SpiderSense ({
  mono,
  trackRef
}: {
  mono: boolean
  trackRef?: RefObject<HTMLElement | null>
}) {
  const uid = useId().replace(/:/g, '')
  const edges = useMemo(tornEdges, [])
  const reducedMotion = !!useReducedMotion()
  const rootRef = useRef<HTMLDivElement>(null)
  const tearRef = useRef<HTMLElement>(null)
  const topRef = useRef<HTMLDivElement>(null)
  const botRef = useRef<HTMLDivElement>(null)
  const figRef = useRef<HTMLDivElement>(null)
  const headRef = useRef<HTMLDivElement>(null)
  const spkRef = useRef<SVGSVGElement>(null)
  const lidRefs = useRef<(SVGPathElement | null)[]>([])
  const lensRefs = useRef<(SVGEllipseElement | null)[]>([])
  const boltRefs = useRef<(HTMLImageElement | null)[]>([])
  const shared = useRef<Shared>({
    mx: OFFSCREEN,
    my: OFFSCREEN,
    last: 0,
    burst: -1e4,
    ci: -1,
    cu: 0
  })

  /* ---------- caption sequencer ---------- */
  const [phase, setPhase] = useState<Phase>('idle')
  const [run, setRun] = useState(0) // bump to restart the same phase
  const [visible, setVisible] = useState<string[]>([])
  const [compact, setCompact] = useState(false) // narrow scene -> fewer captions
  const phaseRef = useRef<Phase>('idle')
  const clicksRef = useRef(0)

  const startPhase = useCallback((p: Phase) => {
    phaseRef.current = p
    setPhase(p)
    setRun(r => r + 1)
  }, [])
  const endPhase = useCallback(() => {
    phaseRef.current = 'idle'
    setPhase('idle')
  }, [])

  useEffect(() => {
    setVisible([]) // new phase: clear whatever was on screen
    if (phase === 'idle') return
    const list = SPIDEY_COMMENTS.filter(c => c.trigger === phase)
    const timers = list.map(c =>
      setTimeout(() => setVisible(v => (v.includes(c.id) ? v : [...v, c.id])), c.at + 30)
    )
    // click sequences clean up after themselves; "near" ends when the scene leaves the viewport
    if (phase !== 'near') {
      const last = Math.max(...list.map(c => c.at))
      timers.push(setTimeout(endPhase, last + HOLD_AFTER_LAST))
    }
    return () => timers.forEach(clearTimeout)
  }, [phase, run, endPhase])

  /* comments begin once 10% of the scene has entered the viewport */
  useEffect(() => {
    const tear = tearRef.current
    if (!tear) return
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1]
        if (!entry) return
        const seen = entry.isIntersecting && entry.intersectionRatio >= VIEW_AMOUNT
        if (seen) {
          if (phaseRef.current === 'idle') startPhase('near')
          return
        }
        if (!entry.isIntersecting && phaseRef.current === 'near') {
          endPhase()
          clicksRef.current = 0
        }
      },
      { threshold: [0, VIEW_AMOUNT] }
    )
    observer.observe(tear)
    return () => observer.disconnect()
  }, [startPhase, endPhase])

  /* compact flag: only re-renders when the scene crosses the breakpoint */
  useEffect(() => {
    const tear = tearRef.current
    if (!tear) return
    const ro = new ResizeObserver(([entry]) => {
      if (entry) setCompact(entry.contentRect.width < COMPACT_W)
    })
    ro.observe(tear)
    return () => ro.disconnect()
  }, [])

  const poke = () => {
    const S = shared.current,
      n = performance.now()
    S.burst = n
    S.ci = (S.ci + 1) % CLICK_CYCLE.length
    S.cu = n + 1700
    clicksRef.current += 1
    // 1 → phase 2, 2 → phase 3, then the next click returns to phase 1
    const step = clicksRef.current % 3
    startPhase(step === 1 ? 'click' : step === 2 ? 'click2' : 'near')
  }

  /* Align the torn paper's ruled lines and margin with the notebook page. */
  useEffect(() => {
    const root = rootRef.current,
      tear = tearRef.current
    if (!root || !tear) return
    const sync = () => {
      const sheet = root.closest('article')
      const rules = sheet?.querySelector('.paper-rules')
      const margin = sheet?.querySelector('.paper-margin')
      const lh = sheet ? parseFloat(getComputedStyle(sheet).lineHeight) : NaN
      root.style.setProperty(
        '--sense-line',
        `${Number.isFinite(lh) && lh > 0 ? lh : 36}px`
      )
      if (!rules) return
      const offset =
        tear.getBoundingClientRect().top - rules.getBoundingClientRect().top
      for (const s of [topRef.current, botRef.current]) {
        if (!s) continue
        s.style.setProperty(
          '--sense-rule-offset',
          `${-(offset + s.offsetTop)}px`
        )
        if (margin) s.style.setProperty(
          '--sense-margin-left',
          `${margin.getBoundingClientRect().left - s.getBoundingClientRect().left}px`
        )
      }
    }
    const ro = new ResizeObserver(sync)
    ro.observe(tear)
    window.addEventListener('resize', sync)
    sync()
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', sync)
    }
  }, [])

  /* animation + cursor following (only inside the tracking element) */
  useEffect(() => {
    const area: HTMLElement | null = trackRef?.current ?? rootRef.current
    const fig = figRef.current,
      head = headRef.current,
      spk = spkRef.current
    if (!area || !fig || !head || !spk) return

    const S = shared.current
    S.last = performance.now()
    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    const eyes = T.eyes.map((e, k) => ({
      e,
      inner: k ? -1 : 1,
      p: { ...expr('neutral', 0) },
      ox: 0,
      oy: 0
    }))

    const move = (ev: PointerEvent) => {
      S.mx = ev.clientX
      S.my = ev.clientY
      S.last = performance.now()
    }
    const leave = () => {
      S.mx = OFFSCREEN
      S.my = OFFSCREEN
    }
    area.addEventListener('pointermove', move)
    area.addEventListener('pointerdown', move)
    area.addEventListener('pointerleave', leave)

    const setEye = (k: number, bl: number) => {
      const Q = eyes[k]!,
        lid = lidRefs.current[k],
        lens = lensRefs.current[k]
      if (!lid || !lens) return
      const { e, p } = Q
      const rx = e.rx * 1.1,
        ry = e.ry * 1.1,
        L = rx * 1.9
      const slope = Math.tan(p.slant) * Q.inner,
        a = (e.ang * Math.PI) / 180
      const yb = (x: number) =>
        ry - 2 * ry * p.bot - p.curve * ry * (1 - (x / rx) * (x / rx))
      const tp = Math.min(
        Math.max(p.top, bl * 0.97),
        (yb(0) + ry) / (2 * ry) - 0.03
      )
      const yt = (x: number) => -ry + 2 * ry * tp + slope * x
      const bL = yb(-L),
        bR = yb(L),
        c = 2 * yb(0) - 0.5 * (bL + bR)
      lens.setAttribute('cx', String(Q.ox * Math.cos(a) + Q.oy * Math.sin(a)))
      lens.setAttribute('cy', String(-Q.ox * Math.sin(a) + Q.oy * Math.cos(a)))
      lens.setAttribute('rx', String(rx * p.sx))
      lens.setAttribute('ry', String(ry * p.sy))
      lid.setAttribute(
        'd',
        `M${-L} ${yt(-L)}L${L} ${yt(L)}L${L} ${bR}Q0 ${c} ${-L} ${bL}Z`
      )
    }

    let raf = 0,
      I = 0,
      hx = 0,
      hy = 0,
      nextBlink = 2500,
      blinkAt = -1e4
    const loop = (t: number) => {
      raf = requestAnimationFrame(loop)
      const r = fig.getBoundingClientRect()
      if (r.bottom < 0 || r.top > window.innerHeight) return

      const { mx, my } = S
      const has = mx > OFFSCREEN / 2
      const fx = r.left + FACE_CENTER[0] * r.width,
        fy = r.top + FACE_CENTER[1] * r.height
      const frx = FACE_RADIUS[0] * r.width,
        fry = FACE_RADIUS[1] * r.height
      const dist = Math.hypot((mx - fx) / frx, (my - fy) / fry) // 1 = edge of the face

      const burst = t - S.burst < 700
      let tg = dist < 1 ? 1 : dist < 3.5 ? 0.15 + 0.6 * (1 - (dist - 1) / 2.5) : 0
      if (burst) tg = 1
      I += (tg - I) * (tg > I ? 0.25 : 0.08)
      if (I < 0.01) I = 0

      if (t > nextBlink) {
        blinkAt = t
        nextBlink = t + 2400 + Math.random() * 3600
      }
      const blink =
        !reduced && t - blinkAt < 170
          ? Math.sin((Math.PI * (t - blinkAt)) / 170)
          : 0

      eyes.forEach((Q, k) => {
        const want =
          t < S.cu
            ? expr(CLICK_CYCLE[S.ci] ?? 'neutral', k)
            : I > 0.92
            ? expr('shocked', k)
            : I > 0.12
            ? mix(expr('neutral', k), expr('alert', k), smooth(0.12, 0.7, I))
            : t - S.last > 9000
            ? expr('sleepy', k)
            : expr('neutral', k)
        for (const q of KEYS) Q.p[q] += (want[q] - Q.p[q]) * 0.18
        const ex = r.left + (Q.e.cx / T.W) * r.width,
          ey = r.top + (Q.e.cy / T.H) * r.height
        const dx = mx - ex,
          dy = my - ey,
          d = Math.hypot(dx, dy) || 1
        const s = has ? Math.min(1, d / 260) : 0
        Q.ox += ((dx / d) * s * Q.e.ry * 0.7 - Q.ox) * 0.2
        Q.oy += ((dy / d) * s * Q.e.ry * 0.6 - Q.oy) * 0.2
        setEye(k, blink)
      })

      // head turns toward the cursor and vibrates when the sense is strong
      hx += ((has ? clamp((mx - fx) / 420, -1, 1) : 0) - hx) * 0.12
      hy += ((has ? clamp((my - fy) / 420, -1, 1) : 0) - hy) * 0.12
      const f = Math.floor(t / 40)
      const shake = !reduced && I > 0.5 ? (I - 0.5) * 6 : 0
      const jolt = burst ? 1 + 0.05 * (1 - (t - S.burst) / 700) : 1
      head.style.transform = `perspective(800px) rotateY(${
        hx * 8
      }deg) rotateX(${-hy * 6}deg) translate(${
        hx * 6 + (hash(1, f) - 0.5) * shake
      }px,${hy * 4 + (hash(2, f) - 0.5) * shake}px) scale(${jolt})`

      // tingle bolts: more appear the closer you get, all at max
      T.bolts.forEach((o, k) => {
        const el = boltRefs.current[k]
        if (!el) return
        const th = (k + 0.6) / 7.4
        const lo = Math.max(0.03, th - 0.12)
        const li = smooth(lo, Math.max(th, lo + 0.05), I)
        if (li < 0.01) {
          el.style.opacity = '0'
          return
        }
        const dx = (o.cx - FACE_CENTER[0]) * r.width,
          dy = (o.cy - FACE_CENTER[1]) * r.height
        const n = Math.hypot(dx, dy) || 1,
          j = hash(k, f),
          j2 = hash(k + 9, f)
        const off =
          li * (4 + I * I * 14) * (0.55 + 0.45 * Math.sin(t / 60 + k * 2))
        const sc =
          (0.8 + 0.25 * li) * (burst ? 1 + 0.25 * (1 - (t - S.burst) / 700) : 1)
        el.style.opacity = String(I > 0.9 ? 0.75 + 0.25 * j2 : li)
        el.style.transform = `translate(${
          (dx / n) * off + (j - 0.5) * I * 8
        }px,${(dy / n) * off + (j2 - 0.5) * I * 8}px) rotate(${
          (j - 0.5) * I * 14
        }deg) scale(${sc})`
      })
      spk.style.setProperty('--i', reduced ? '0' : I.toFixed(3))
    }
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      area.removeEventListener('pointermove', move)
      area.removeEventListener('pointerdown', move)
      area.removeEventListener('pointerleave', leave)
    }
  }, [trackRef])

  return (
    <section
      className='spider-sense-section mx-auto w-full max-w-3xl pb-2'
      aria-label='Spider-Sense'
    >
      <style>{CSS}</style>
      <div
        ref={rootRef}
        className={`ss ${archivo.variable}`}
        data-mono={String(mono)}
      >
        <section ref={tearRef} className='tear ' aria-label='Spider-sense'>
          <div className='big'></div>

          <svg
            ref={spkRef}
            className='spk'
            viewBox='0 0 220 60'
            aria-hidden='true'
          >
          </svg>

          <div ref={topRef} className='strip top' aria-hidden='true'>
            <i className='fib' style={{ clipPath: edges.top.fib }} />
            <i className='pap' style={{ clipPath: edges.top.pap }} />
          </div>

          <div ref={figRef} className='fig'>
            <div ref={headRef} className='head'>
              <Image className='ol' src={T.outline} alt='' fill sizes='(min-width: 768px) 360px, 65vw' />
              <Image src={T.head} alt='Spider-Man' fill sizes='(min-width: 768px) 360px, 65vw' />
              <svg
                className='eyes'
                viewBox={`0 0 ${T.W} ${T.H}`}
                preserveAspectRatio='none'
                aria-hidden='true'
              >
                <defs>
                  {T.eyes.map((e, k) => (
                    <Fragment key={k}>
                      <clipPath id={`${uid}-sk${k}`}>
                        <path d={e.sock} />
                      </clipPath>
                      <clipPath id={`${uid}-cl${k}`}>
                        <path
                          ref={el => {
                            lidRefs.current[k] = el
                          }}
                        />
                      </clipPath>
                    </Fragment>
                  ))}
                </defs>
                {T.eyes.map((e, k) => (
                  <g key={k} clipPath={`url(#${uid}-sk${k})`}>
                    <g
                      transform={`translate(${e.cx} ${e.cy}) rotate(${e.ang})`}
                    >
                      <ellipse
                        ref={el => {
                          lensRefs.current[k] = el
                        }}
                        clipPath={`url(#${uid}-cl${k})`}
                        style={{ fill: 'var(--sense-type)' }}
                      />
                    </g>
                  </g>
                ))}
              </svg>
            </div>

            <div className='bolts'>
              {T.bolts.map((b, k) => (
                <Image
                  key={b.src}
                  ref={el => {
                    boltRefs.current[k] = el
                  }}
                  src={b.src}
                  width={b.width}
                  height={b.height}
                  sizes='(min-width: 768px) 65px, 12vw'
                  alt=''
                  style={{
                    left: `${b.x * 100}%`,
                    top: `${b.y * 100}%`,
                    width: `${b.w * 100}%`
                  }}
                />
              ))}
            </div>

            <div
              className='face'
              role='button'
              tabIndex={0}
              aria-label='Change Spider-Man expression'
              style={{
                left: `${(T.face[0] - T.face[2]) * 100}%`,
                top: `${(T.face[1] - T.face[3]) * 100}%`,
                width: `${T.face[2] * 200}%`,
                height: `${T.face[3] * 200}%`
              }}
              onPointerDown={poke}
              onKeyDown={e => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  poke()
                }
              }}
            />
          </div>

          <div ref={botRef} className='strip bot' aria-hidden='true'>
            <i className='fib' style={{ clipPath: edges.bot.fib }} />
            <i className='pap' style={{ clipPath: edges.bot.pap }} />
          </div>

          {/* comic captions: above everything, never blocks the face */}
          <div
            className='pointer-events-none absolute inset-0 z-[6]'
            aria-hidden='true'
          >
            <AnimatePresence>
              {SPIDEY_COMMENTS
                .filter(c => visible.includes(c.id))
                // compact (narrow) scenes show fewer captions; desktop shows all
                .slice(0, compact ? COMPACT_MAX_CAPTIONS : undefined)
                .map(c => (
                  <CaptionBox key={c.id} c={c} reduced={reducedMotion} />
                ))}
            </AnimatePresence>
          </div>
        </section>
      </div>
    </section>
  )
}

'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import NextImage from 'next/image'
import Link from 'next/link'
import './BuntoRingSection.css'

interface ServiceRingItem {
  image: string
  shortKind: string
  category: string
  title: string
  description: string
  slug: string
  stack: string[]
}

const SERVICES_RING: readonly ServiceRingItem[] = [
  {
    image: '/images/web-app-dev-3d.png',
    shortKind: 'WEB APPS',
    category: 'Custom Web Apps · React & Next.js',
    title: 'Web App Development',
    description:
      'Fast, scalable React and Next.js web applications engineered with clean TypeScript and solid system design.',
    slug: 'nextjs-development',
    stack: ['React', 'Next.js', 'TypeScript', 'Tailwind'],
  },
  {
    image: '/images/ai-automation-3d.png',
    shortKind: 'AI SYSTEMS',
    category: 'AI Automation · Gemini & Node.js',
    title: 'AI Automation & Agents',
    description:
      'Custom AI assistants, automated lead capture, and intelligent backend pipelines built to save hours every week.',
    slug: 'ai-automation-development',
    stack: ['Gemini AI', 'Node.js', 'Webhooks', 'MongoDB'],
  },
  {
    image: '/images/dev-laptop-3d.png',
    shortKind: 'WEB DEV',
    category: 'Website Development · React & Next.js',
    title: 'Web Development',
    description:
      'Custom responsive websites and web platforms engineered with clean code, fast load times, and Node.js APIs.',
    slug: 'react-development',
    stack: ['React', 'Next.js', 'Node.js', 'Tailwind'],
  },
  {
    image: '/images/seo-3d.png',
    shortKind: 'TECH SEO',
    category: 'Performance · Core Web Vitals & GEO',
    title: 'Technical SEO & GEO',
    description:
      'Search-friendly architecture, JSON-LD schema, and sub-1.5s Core Web Vitals built for Google and AI search.',
    slug: 'technical-seo',
    stack: ['JSON-LD', 'Next.js', 'Core Web Vitals', 'llms.txt'],
  },
  {
    image: '/images/fullstack-dev-3d.png',
    shortKind: 'FULL-STACK',
    category: 'End-to-End · MERN & Next.js',
    title: 'Full-Stack Websites',
    description:
      'Responsive business and portfolio websites engineered from database to UI to convert visitors into leads.',
    slug: 'full-stack-website-development',
    stack: ['Next.js', 'React', 'Node.js', 'Tailwind'],
  },
]

const ACCENT_DOTS = [
  { name: 'Electric Cyan', hex: '#22d3ee' },
  { name: 'Vibrant Pink', hex: '#ec4899' },
  { name: 'Studio Lime', hex: '#a3e635' },
  { name: 'Studio Gold', hex: '#FED41A' },
] as const

// Ring geometry constants (1440 x 900 design space)
const CX = 718
const CY = 418
const R = 411
const DROP = 110
const S0 = 0.97
const TILT = 9
const N = SERVICES_RING.length
const STEP = (Math.PI * 2) / N
const OMEGA = STEP / 4.2

const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max)
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3)

export default function BuntoRingSection() {
  const heroRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const itemRefs = useRef<Array<HTMLDivElement | null>>([])
  const artRefs = useRef<Array<HTMLDivElement | null>>([])
  const shadowRef = useRef<HTMLDivElement>(null)
  const dotsContainerRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const bagBtnRef = useRef<HTMLButtonElement>(null)
  const bagBadgeRef = useRef<HTMLSpanElement>(null)
  const numRef = useRef<HTMLSpanElement>(null)

  const [selectedAccent, setSelectedAccent] = useState(0)
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const [frontIndex, setFrontIndex] = useState(0)
  const [bagCount, setBagCount] = useState(0)
  const [addedText, setAddedText] = useState(false)
  const defaultKind = SERVICES_RING[0].shortKind
  const [indexLabel, setIndexLabel] = useState({ num: '01', kind: defaultKind })

  const stateRef = useRef({
    base: 0,
    autoWeight: 1,
    fling: 0,
    dragging: false,
    isDragGesture: false,
    dragStartX: 0,
    dragLastX: 0,
    dragLastT: 0,
    velocity: 0,
    openIdx: null as number | null,
    detailBlend: 0,
    detailTarget: 0,
    detailAnimStart: 0,
    detailFrom: 0,
    entered: 0,
    entranceStarted: false,
    lastFront: 0,
    reducedMotion: false,
    bounceIdx: null as number | null,
    bounceStart: 0,
  })

  const rollIndex = useCallback((numStr: string, kindUpper: string) => {
    const numEl = numRef.current
    if (!numEl || stateRef.current.reducedMotion) {
      setIndexLabel({ num: numStr, kind: kindUpper })
      return
    }
    numEl.style.transition = 'transform 0.7s cubic-bezier(0.65, 0, 0.35, 1)'
    numEl.style.transform = 'translateY(-110%)'
    setTimeout(() => {
      setIndexLabel({ num: numStr, kind: kindUpper })
      if (!numRef.current) return
      numRef.current.style.transition = 'none'
      numRef.current.style.transform = 'translateY(110%)'
      requestAnimationFrame(() => {
        if (!numRef.current) return
        numRef.current.style.transition = 'transform 0.7s cubic-bezier(0.65, 0, 0.35, 1)'
        numRef.current.style.transform = 'translateY(0)'
      })
    }, 300)
  }, [])

  const openPiece = useCallback(
    (idx: number) => {
      if (stateRef.current.isDragGesture) return
      const s = stateRef.current
      s.openIdx = idx
      s.fling = 0
      s.detailFrom = s.detailBlend
      s.detailTarget = 1
      s.detailAnimStart = performance.now()
      setOpenIndex(idx)

      const kind = SERVICES_RING[idx].shortKind
      rollIndex(String(idx + 1).padStart(2, '0'), kind)
      setTimeout(() => closeRef.current?.focus(), 260)
    },
    [rollIndex]
  )

  const closePiece = useCallback(() => {
    const s = stateRef.current
    const prevIdx = s.openIdx
    if (prevIdx === null) return
    s.detailFrom = s.detailBlend
    s.detailTarget = 0
    s.detailAnimStart = performance.now()
    s.openIdx = null
    setOpenIndex(null)
    rollIndex('01', defaultKind)
    setTimeout(() => {
      if (prevIdx !== null) itemRefs.current[prevIdx]?.focus()
    }, 50)
  }, [defaultKind, rollIndex])

  useEffect(() => {
    const s = stateRef.current
    s.reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
    let rafId = 0
    let lastT = performance.now()

    const startEntrance = () => {
      if (s.entranceStarted) return
      s.entranceStarted = true
      const hero = heroRef.current
      if (!hero) return

      const rvEls = Array.from(hero.querySelectorAll<HTMLElement>('.rv'))
      if (s.reducedMotion) {
        s.entered = 1
        rvEls.forEach((el) => el.classList.remove('rv'))
        return
      }

      rvEls.forEach((el) => {
        const order = Number(el.dataset.rv ?? '0')
        const isGhost = el.classList.contains('bunto-ghost')
        const baseTransform = getComputedStyle(el).transform
        const rest = baseTransform && baseTransform !== 'none' ? baseTransform : ''
        const yOffset = isGhost ? '40px' : '14px'
        const anim = el.animate(
          [
            { opacity: 0, transform: `${rest} translateY(${yOffset})`.trim() },
            { opacity: 1, transform: rest || 'none' },
          ],
          {
            duration: isGhost ? 1400 : 1000,
            delay: isGhost ? 150 : 80 + order * 60,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            fill: 'forwards',
          }
        )
        anim.onfinish = () => {
          el.classList.remove('rv')
          anim.cancel()
        }
      })

      const enterStart = performance.now() + 300
      const stepEnter = (now: number) => {
        const elapsed = Math.max(0, now - enterStart)
        s.entered = clamp(elapsed / 1600, 0, 1)
        if (s.entered < 1) requestAnimationFrame(stepEnter)
      }
      requestAnimationFrame(stepEnter)
    }

    const img = new Image()
    const failsafe = setTimeout(startEntrance, 2500)
    img.onload = () => {
      clearTimeout(failsafe)
      startEntrance()
    }
    img.src = SERVICES_RING[0].image

    const render = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastT) / 1000))
      lastT = now

      const isPhone = window.innerWidth <= 820 && window.innerHeight >= 521
      const hero = heroRef.current
      const stage = stageRef.current
      const u = stage ? stage.clientWidth / 1440 : 1

      // Detail blend animation (560ms, or 1ms for reduced motion)
      if (s.detailBlend !== s.detailTarget) {
        const dur = s.reducedMotion ? 1 : 560
        const p = clamp((now - s.detailAnimStart) / dur, 0, 1)
        const eased = easeInOutCubic(p)
        s.detailBlend = s.detailFrom + (s.detailTarget - s.detailFrom) * eased
      }

      const d = s.detailBlend

      if (!document.hidden && !s.dragging && s.openIdx === null && !s.reducedMotion) {
        if (Math.abs(s.fling) > 0.0005) {
          s.base += s.fling
          s.fling *= Math.pow(0.92, dt * 60)
        } else {
          s.fling = 0
        }
        s.autoWeight = Math.min(1, s.autoWeight + 0.8 * dt)
        s.base += OMEGA * dt * s.autoWeight
      }

      let bestCos = -2
      let bestIdx = 0
      const poses: Array<{ x: number; y: number; scale: number; rot: number; z: number; c: number }> = []

      for (let i = 0; i < N; i++) {
        const theta = s.base + i * STEP
        const c = Math.cos(theta)
        const sinT = Math.sin(theta)
        const k = (1 + c) / 2
        if (c > bestCos) {
          bestCos = c
          bestIdx = i
        }
        poses.push({
          x: CX + R * sinT,
          y: CY + (1 - k) * DROP,
          scale: S0 * (0.72 + 0.28 * k),
          rot: TILT * sinT,
          z: Math.round(k * 100) + 1,
          c,
        })
      }

      if (bestIdx !== s.lastFront) {
        s.lastFront = bestIdx
        setFrontIndex(bestIdx)
      }

      const targetX = isPhone ? 716 : 470
      const targetY = isPhone ? 300 : 425
      const targetScale = isPhone ? 0.86 : 1.12

      for (let i = 0; i < N; i++) {
        const el = itemRefs.current[i]
        if (!el) continue
        const pose = poses[i]

        // Entrance wave
        let enterY = 0
        let enterScale = 1
        let enterOpacity = 1
        if (s.entered < 1 && !s.reducedMotion) {
          const ep = clamp((s.entered * 1600 - (1 - pose.c) * 260) / 1000, 0, 1)
          const ee = easeOutCubic(ep)
          enterY = (1 - ee) * 36
          enterScale = 0.95 + 0.05 * ee
          enterOpacity = ee
        }

        let x = pose.x
        let y = pose.y + enterY
        let sc = pose.scale * enterScale
        let rot = pose.rot
        let op = enterOpacity
        let z = pose.z

        if (d > 0 && s.openIdx !== null) {
          const chosenPose = poses[s.openIdx]
          if (i === s.openIdx) {
            x = pose.x + (targetX - pose.x) * d
            y = pose.y + (targetY - pose.y) * d
            sc = pose.scale + (targetScale - pose.scale) * d
            rot = pose.rot * (1 - d)
            z = 300
          } else {
            const dir = pose.x >= chosenPose.x ? 1 : -1
            x = pose.x + dir * 240 * d
            sc = pose.scale * (1 - 0.45 * d)
            op = enterOpacity * Math.max(0, 1 - 1.4 * d)
          }
        }

        if (s.bounceIdx === i) {
          const bt = clamp((now - s.bounceStart) / 420, 0, 1)
          sc *= 1 + 0.035 * Math.sin(Math.PI * bt)
          if (bt >= 1) s.bounceIdx = null
        }

        el.style.transform = `translate(${x * u}px, ${y * u}px) scale(${sc}) rotate(${rot}deg)`
        el.style.zIndex = String(z)
        el.style.opacity = String(op)
        el.style.pointerEvents = d > 0.05 && i !== s.openIdx ? 'none' : 'auto'
      }

      if (shadowRef.current) {
        const sx = (targetX - 718) * 0.82 * d * u
        const sy = ((targetY - 418) * d + (isPhone ? -60 * d : 0)) * u
        shadowRef.current.style.transform = `translate(${sx}px, ${sy}px) scaleX(${1 - 0.45 * d})`
      }

      if (dotsContainerRef.current) {
        dotsContainerRef.current.style.opacity = String(1 - d)
      }

      if (closeRef.current) {
        const cxPos = (targetX + 205 * targetScale) * u
        const cyPos = (targetY - 200 * targetScale) * u
        closeRef.current.style.left = `${cxPos}px`
        closeRef.current.style.top = `${cyPos}px`
      }

      if (hero) {
        if (d > 0.02 || s.openIdx !== null) {
          hero.classList.add('detail')
        } else {
          hero.classList.remove('detail')
        }
      }

      rafId = requestAnimationFrame(render)
    }

    rafId = requestAnimationFrame(render)
    return () => {
      cancelAnimationFrame(rafId)
      clearTimeout(failsafe)
    }
  }, [])

  // Drag & fling pointer handlers
  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return

    const onPointerDown = (e: PointerEvent) => {
      const s = stateRef.current
      if (e.button !== 0 || s.openIdx !== null) return
      s.dragging = true
      s.isDragGesture = false
      s.dragStartX = e.clientX
      s.dragLastX = e.clientX
      s.dragLastT = performance.now()
      s.velocity = 0
      s.fling = 0
    }

    const onPointerMove = (e: PointerEvent) => {
      const s = stateRef.current
      if (!s.dragging) return
      const stageWidth = stage.clientWidth || 1440
      const designScale = stageWidth / 1440
      const dx = (e.clientX - s.dragLastX) / designScale
      const totalDx = Math.abs((e.clientX - s.dragStartX) / designScale)

      if (!s.isDragGesture && totalDx > 6) {
        s.isDragGesture = true
        stage.classList.add('dragging')
        try {
          stage.setPointerCapture(e.pointerId)
        } catch {
          // ignore
        }
      }

      const dTheta = dx / R
      s.base += dTheta
      const now = performance.now()
      const dtMs = Math.max(4, now - s.dragLastT)
      const instV = dTheta * (16.7 / dtMs)
      s.velocity = 0.6 * s.velocity + 0.4 * instV
      s.dragLastX = e.clientX
      s.dragLastT = now
    }

    const onPointerUp = (e: PointerEvent) => {
      const s = stateRef.current
      if (!s.dragging) return
      s.dragging = false
      stage.classList.remove('dragging')
      try {
        stage.releasePointerCapture(e.pointerId)
      } catch {
        // ignore
      }
      if (s.isDragGesture) {
        s.fling = clamp(s.velocity, -0.12, 0.12)
        s.autoWeight = 0
        setTimeout(() => {
          s.isDragGesture = false
        }, 60)
      }
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && stateRef.current.openIdx !== null) {
        closePiece()
      }
    }

    stage.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('pointermove', onPointerMove)
    window.addEventListener('pointerup', onPointerUp)
    window.addEventListener('pointercancel', onPointerUp)
    window.addEventListener('keydown', onKeyDown)

    return () => {
      stage.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
      window.removeEventListener('pointercancel', onPointerUp)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [closePiece])

  const handleSwatchClick = (swatchIdx: number) => {
    const idx = stateRef.current.openIdx
    setSelectedAccent(swatchIdx)
    if (idx !== null) {
      stateRef.current.bounceIdx = idx
      stateRef.current.bounceStart = performance.now()
    }
  }

  const handleAddToBag = () => {
    const idx = stateRef.current.openIdx
    if (idx === null) return

    const pieceEl = itemRefs.current[idx]
    const bagEl = bagBtnRef.current
    const finishAdd = () => {
      setBagCount((c) => c + 1)
      setAddedText(true)
      setTimeout(() => setAddedText(false), 1800)

      if (!stateRef.current.reducedMotion) {
        bagEl?.animate(
          [
            { transform: 'scale(1) rotate(0deg)' },
            { transform: 'scale(1.28) rotate(-8deg)', offset: 0.35 },
            { transform: 'scale(0.94) rotate(4deg)', offset: 0.7 },
            { transform: 'scale(1) rotate(0deg)' },
          ],
          { duration: 520, easing: 'ease-out' }
        )
        bagBadgeRef.current?.animate(
          [{ transform: 'scale(1)' }, { transform: 'scale(1.45)' }, { transform: 'scale(1)' }],
          { duration: 420, delay: 60, easing: 'ease-out' }
        )
      }
    }

    if (stateRef.current.reducedMotion || !pieceEl || !bagEl) {
      finishAdd()
      return
    }

    const pRect = pieceEl.getBoundingClientRect()
    const bRect = bagEl.getBoundingClientRect()
    const fly = document.createElement('div')
    fly.className = 'bunto-fly'
    fly.style.left = `${pRect.left}px`
    fly.style.top = `${pRect.top}px`
    fly.style.width = `${pRect.width}px`
    fly.style.height = `${pRect.height}px`
    const piece = SERVICES_RING[idx]
    fly.style.backgroundImage = `url("${piece.image}")`
    fly.style.backgroundSize = '78%'
    fly.style.backgroundPosition = 'center'
    fly.style.transformOrigin = 'top left'
    document.body.appendChild(fly)

    const startX = pRect.left
    const startY = pRect.top
    const endX = bRect.left + bRect.width / 2 - pRect.width * 0.02
    const endY = bRect.top + bRect.height / 2 - pRect.height * 0.02
    const ctrlX = startX + 0.62 * (endX - startX)
    const ctrlY = Math.max(0, Math.min(startY, endY) - 0.12 * pRect.height)
    const finalScale = Math.max(0.04, (bRect.width * 0.9) / pRect.width)

    const keyframes: Keyframe[] = []
    for (let s = 0; s <= 24; s++) {
      const t = s / 24
      const inv = 1 - t
      const x = inv * inv * startX + 2 * inv * t * ctrlX + t * t * endX
      const y = inv * inv * startY + 2 * inv * t * ctrlY + t * t * endY
      const sc =
        t < 0.12
          ? 1 + 0.06 * Math.sin((t / 0.12) * (Math.PI / 2))
          : 1.06 + (finalScale - 1.06) * Math.pow((t - 0.12) / 0.88, 0.55)
      const rot = -14 * Math.sin(Math.PI * t)
      const op = t > 0.9 ? 1 - ((t - 0.9) / 0.1) * 0.6 : 1
      keyframes.push({
        transform: `translate(${x - startX}px, ${y - startY}px) scale(${sc}) rotate(${rot}deg)`,
        opacity: op,
      })
    }

    const anim = fly.animate(keyframes, {
      duration: 950,
      easing: 'cubic-bezier(0.45, 0, 0.25, 1)',
      fill: 'forwards',
    })
    anim.onfinish = () => {
      fly.remove()
      finishAdd()
    }
  }

  const activeIdx = openIndex ?? 0
  const activeService = SERVICES_RING[activeIdx]

  return (
    <section
      id="services"
      ref={heroRef}
      className="bunto-hero relative z-20 -mt-12 rounded-t-[40px] sm:rounded-t-[56px]"
      aria-label="Bachelor Services"
    >
      {/* Hidden SVG alpha clean filter */}
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <defs>
          <filter id="clean" colorInterpolationFilters="sRGB">
            <feComponentTransfer>
              <feFuncA type="linear" slope="1.1" intercept="-0.1" />
            </feComponentTransfer>
          </filter>
        </defs>
      </svg>

      {/* Edge Chrome */}
      <Link href="/services" className="bunto-logo rv" data-rv="0">
        BACHELOR<sup>°</sup>
      </Link>

      <div className="bunto-tagline rv" data-rv="1">
        <h2 className="bunto-section-title">SERVICES</h2>
        <p className="bunto-section-sub caps">FAST, SCALABLE WEB APPS &amp; AI</p>
      </div>

      <nav className="bunto-nav rv" data-rv="2" aria-label="Services Navigation">
        <Link href="/services" className="bunto-menu-link caps">
          SERVICES
        </Link>
        <button
          ref={bagBtnRef}
          type="button"
          className="bunto-bag-btn"
          aria-label={`Project quote list, ${bagCount} ${bagCount === 1 ? 'service' : 'services'}`}
        >
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3">
            <path d="M3.5 5.5h9l-.7 8h-7.6z" />
            <path d="M5.8 5.5V4.4a2.2 2.2 0 0 1 4.4 0v1.1" />
          </svg>
          <span
            ref={bagBadgeRef}
            className={`bunto-bag-badge ${bagCount > 0 ? 'is-visible' : ''}`}
          >
            {bagCount}
          </span>
        </button>
      </nav>

      <div className="bunto-left-label caps rv" data-rv="3">
        MY SERVICES — 05 CORE
      </div>

      <div className="bunto-right-label caps rv" data-rv="4">
        REACT · NEXT.JS
        <br />
        NODE.JS
      </div>

      <div className="bunto-vert-wrap rv" data-rv="5">
        <span className="bunto-vert-label caps">
          ENGINEERING DIGITAL PRODUCTS FROM IDEA TO LAUNCH
        </span>
      </div>

      <div className="bunto-index rv" data-rv="9">
        <div className="bunto-index-num-box">
          <span ref={numRef} className="bunto-index-num">
            {indexLabel.num}
          </span>
        </div>
        <span className="bunto-index-bar" aria-hidden="true" />
        <div className="bunto-index-labels">
          <span className="bunto-index-label is-collection caps">
            {indexLabel.kind}
            <br />
            SERVICE
          </span>
          <span className="bunto-index-label is-choose caps">
            EXPLORE
            <br />
            SERVICE
          </span>
        </div>
      </div>

      <div className="bunto-scroll-hint rv" data-rv="10">
        <svg
          className="bunto-scroll-arrow"
          viewBox="0 0 11 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          aria-hidden="true"
        >
          <path d="M5.5 1v13M1.5 10l4 4 4-4" />
        </svg>
        <span className="bunto-scroll-text caps">DRAG OR CLICK TO EXPLORE</span>
      </div>

      {/* Centred 1440 x 900 Stage */}
      <div ref={stageRef} className="bunto-stage">
        <div className="bunto-ghost rv" data-rv="6" aria-hidden="true">
          BUILD
        </div>

        <div ref={shadowRef} className="bunto-shadow rv" data-rv="7" aria-hidden="true" />

        <div ref={dotsContainerRef} className="bunto-dots rv" data-rv="8" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((dotIdx) => (
            <span
              key={dotIdx}
              className={`bunto-dot ${frontIndex % 5 === dotIdx ? 'is-active' : ''}`}
            />
          ))}
        </div>

        {SERVICES_RING.map((service, idx) => (
          <div
            key={service.slug}
            ref={(el) => {
              itemRefs.current[idx] = el
            }}
            role="button"
            tabIndex={0}
            aria-label={service.title}
            className="bunto-item"
            onMouseEnter={() => {
              if (stateRef.current.openIdx === null) {
                rollIndex(String(idx + 1).padStart(2, '0'), service.shortKind)
              }
            }}
            onMouseLeave={() => {
              if (stateRef.current.openIdx === null) {
                rollIndex('01', defaultKind)
              }
            }}
            onClick={() => openPiece(idx)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                openPiece(idx)
              }
            }}
          >
            <div
              ref={(el) => {
                artRefs.current[idx] = el
              }}
              className="bunto-art"
            >
              <NextImage
                src={service.image}
                alt={service.title}
                width={420}
                height={420}
                priority
                draggable={false}
                style={{ width: '78%', height: '78%', objectFit: 'contain' }}
              />
            </div>
          </div>
        ))}

        <button
          ref={closeRef}
          type="button"
          className="bunto-close"
          aria-label="Close"
          onClick={closePiece}
        >
          <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.3">
            <path d="M1.5 1.5l9 9M10.5 1.5l-9 9" />
          </svg>
        </button>

        <div className="bunto-panel">
          <p className="bunto-cat caps">{activeService.category}</p>
          <h2 className="bunto-title">{activeService.title}</h2>
          <p className="bunto-desc">{activeService.description}</p>

          <div className="bunto-swatches" role="radiogroup" aria-label="Tech stack highlight">
            {ACCENT_DOTS.map((swatch, idx) => (
              <button
                key={swatch.name}
                type="button"
                role="radio"
                aria-label={activeService.stack[idx] ?? swatch.name}
                title={activeService.stack[idx] ?? swatch.name}
                aria-checked={selectedAccent === idx}
                className="bunto-swatch"
                style={{ backgroundColor: swatch.hex }}
                onClick={() => handleSwatchClick(idx)}
              />
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <button type="button" className="bunto-add-btn caps" onClick={handleAddToBag}>
              {addedText ? 'ADDED TO QUOTE ✓' : 'ADD TO QUOTE →'}
            </button>
            <Link
              href={`/services/${activeService.slug}`}
              className="bunto-add-btn caps"
              style={{ textDecoration: 'none' }}
            >
              VIEW DETAILS →
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

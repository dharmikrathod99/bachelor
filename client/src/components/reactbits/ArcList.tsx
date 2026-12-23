'use client'

import { useCallback, useRef, useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Code2,
  Cpu,
  Gauge,
  Globe,
  Layers,
  Orbit,
  Server,
  Sparkles,
} from 'lucide-react'
import type { ServiceItem } from '@/content/site'

interface ArcListProps {
  items: ServiceItem[]
}

const SERVICE_ICONS = [Code2, Globe, Server, Gauge, Layers, Sparkles, Orbit, Cpu]

const SERVICE_ACCENTS = [
  { glow: 'rgba(47, 107, 255, 0.32)', badge: 'Next.js • React' },
  { glow: 'rgba(92, 200, 255, 0.28)', badge: 'Conversion • Speed' },
  { glow: 'rgba(47, 107, 255, 0.30)', badge: 'Node.js • Databases' },
  { glow: 'rgba(92, 200, 255, 0.30)', badge: 'Core Web Vitals • Schema' },
  { glow: 'rgba(47, 107, 255, 0.34)', badge: 'End-to-End MERN' },
  { glow: 'rgba(129, 140, 248, 0.32)', badge: 'AI Agents • Workflows' },
  { glow: 'rgba(92, 200, 255, 0.34)', badge: 'WebGL • 60fps Scroll' },
  { glow: 'rgba(47, 107, 255, 0.34)', badge: 'Auth • Billing • Scale' },
]

export default function ArcList({ items }: ArcListProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const wheelLockRef = useRef(0)
  const prefersReduced = useReducedMotion()
  const total = items.length

  const stepIndex = useCallback(
    (delta: number) => {
      setActiveIndex((prev) => (prev + delta + total) % total)
    },
    [total]
  )

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaY) < 8) return
    e.preventDefault()
    const now = Date.now()
    if (now - wheelLockRef.current < 160) return
    wheelLockRef.current = now
    stepIndex(e.deltaY > 0 ? 1 : -1)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      stepIndex(1)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      stepIndex(-1)
    }
  }

  const activeItem = items[activeIndex] ?? items[0]
  const ActiveIcon = SERVICE_ICONS[activeIndex % SERVICE_ICONS.length] ?? Code2
  const accent = SERVICE_ACCENTS[activeIndex % SERVICE_ACCENTS.length] ?? SERVICE_ACCENTS[0]

  // Compute wrapped shortest signed offset for smooth circular arc
  const getSignedOffset = (idx: number) => {
    let diff = idx - activeIndex
    if (diff > total / 2) diff -= total
    if (diff < -total / 2) diff += total
    return diff
  }

  return (
    <div
      onKeyDown={handleKeyDown}
      tabIndex={0}
      aria-label="Interactive services arc list"
      className="grid grid-cols-1 items-center gap-10 outline-none lg:grid-cols-12 lg:gap-8"
    >
      {/* LEFT: Interactive Curved Arc List */}
      <div
        onWheel={handleWheel}
        className="relative flex flex-col justify-center lg:col-span-6"
      >
        <div className="mb-3 flex items-center justify-between px-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/45">
          <span>Hover or scroll to explore</span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => stepIndex(-1)}
              aria-label="Previous service"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/75 transition-colors hover:border-[#5CC8FF] hover:text-white"
            >
              <ChevronUp className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => stepIndex(1)}
              aria-label="Next service"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/75 transition-colors hover:border-[#5CC8FF] hover:text-white"
            >
              <ChevronDown className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Desktop Curved Arc Stage */}
        <div className="relative hidden h-[470px] w-full overflow-hidden select-none sm:block">
          {/* Subtle Arc Guide Curve */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-[340px] top-1/2 h-[720px] w-[720px] -translate-y-1/2 rounded-full border border-white/[0.06]"
          />

          {items.map((item, idx) => {
            const offset = getSignedOffset(idx)
            const abs = Math.abs(offset)
            const visible = abs <= 3
            const isActive = offset === 0

            // Circular arc geometry: items curve gently along an arc from left
            const angleDeg = offset * 14
            const angleRad = (angleDeg * Math.PI) / 180
            const arcRadius = 420
            const y = Math.sin(angleRad) * arcRadius
            const x = (Math.cos(angleRad) - 1) * -arcRadius * 0.42
            const scale = isActive ? 1 : Math.max(0.76, 1 - abs * 0.08)
            const opacity = !visible ? 0 : isActive ? 1 : Math.max(0.18, 0.72 - abs * 0.2)

            return (
              <motion.button
                key={item.id}
                type="button"
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                aria-current={isActive ? 'true' : undefined}
                initial={false}
                animate={{
                  x,
                  y,
                  rotate: prefersReduced ? 0 : angleDeg * 0.55,
                  scale,
                  opacity,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 260,
                  damping: 26,
                  mass: 0.8,
                }}
                style={{
                  pointerEvents: visible ? 'auto' : 'none',
                }}
                className="absolute left-2 top-1/2 flex w-[calc(100%-16px)] -translate-y-1/2 items-start gap-3 text-left focus:outline-none"
              >
                <span
                  className={`mt-2 flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${
                    isActive
                      ? 'bg-[#2F6BFF]/25 text-[#5CC8FF] ring-1 ring-[#5CC8FF]/50'
                      : 'text-white/25'
                  }`}
                >
                  <ChevronRight className="h-4 w-4" />
                </span>

                <div className="min-w-0">
                  <span
                    className={`block font-heading text-2xl font-bold tracking-tight transition-colors duration-200 xl:text-[28px] ${
                      isActive
                        ? 'bg-gradient-to-r from-white via-[#F1F5FF] to-[#5CC8FF] bg-clip-text text-transparent'
                        : 'text-white/55 hover:text-white/85'
                    }`}
                  >
                    {item.title}
                  </span>
                  {isActive && (
                    <motion.span
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2 }}
                      className="mt-1 block text-xs font-medium text-[#9AA7C7]"
                    >
                      {item.shortDescription}
                    </motion.span>
                  )}
                </div>
              </motion.button>
            )
          })}
        </div>

        {/* Mobile Clean List */}
        <div className="grid grid-cols-1 gap-2 sm:hidden">
          {items.map((item, idx) => {
            const isActive = idx === activeIndex
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-left transition-all ${
                  isActive
                    ? 'border-[#2F6BFF]/60 bg-[#2F6BFF]/15 text-white'
                    : 'border-white/10 bg-white/[0.03] text-white/70'
                }`}
              >
                <span className="font-heading text-sm font-bold">{item.title}</span>
                <ChevronRight
                  className={`h-4 w-4 shrink-0 ${isActive ? 'text-[#5CC8FF]' : 'text-white/30'}`}
                />
              </button>
            )
          })}
        </div>
      </div>

      {/* RIGHT: Elevated $5K-Grade Service Preview Card */}
      <div className="lg:col-span-6">
        <AnimatePresence mode="wait">
          <motion.article
            key={activeItem.id}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.985 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-[28px] border border-white/15 bg-[#0B1022]/90 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:p-8"
            style={{
              boxShadow: `0 24px 80px rgba(0,0,0,0.65), 0 0 65px ${accent.glow}`,
            }}
          >
            {/* Visual Header Stage */}
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#0E1530] via-[#090D1C] to-[#070B1A] p-6">
              {/* Subtle Grid Pattern */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-25"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(92,200,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(92,200,255,0.12) 1px, transparent 1px)',
                  backgroundSize: '28px 28px',
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full blur-3xl"
                style={{ background: accent.glow }}
              />

              <div className="relative z-10 flex items-center justify-between">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#5CC8FF]/30 bg-[#2F6BFF]/20 text-[#5CC8FF] shadow-[0_0_25px_rgba(47,107,255,0.35)]">
                  <ActiveIcon className="h-6 w-6" aria-hidden="true" />
                </span>
                <div className="text-right">
                  <span className="block font-mono text-xs font-bold text-[#5CC8FF]">
                    0{activeIndex + 1} / 0{total}
                  </span>
                  <span className="mt-0.5 block text-[11px] font-medium text-white/60">
                    {accent.badge}
                  </span>
                </div>
              </div>

              <div className="relative z-10 mt-6 flex flex-wrap gap-1.5">
                {activeItem.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/15 bg-[#070B1A]/75 px-3 py-1 text-[11px] font-semibold text-[#F1F5FF] backdrop-blur-md"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Service Copy & Outcomes */}
            <h3 className="mt-6 font-heading text-2xl font-extrabold tracking-tight text-white sm:text-[26px]">
              {activeItem.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#9AA7C7] sm:text-[15px]">
              {activeItem.description}
            </p>

            <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5">
              {activeItem.outcomes.slice(0, 3).map((outcome) => (
                <li key={outcome} className="flex items-start gap-2.5 text-xs leading-relaxed text-white/85 sm:text-sm">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#5CC8FF]" />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href={`/services/${activeItem.slug}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#2F6BFF] px-5 py-2.5 text-sm font-bold text-white shadow-[0_8px_24px_rgba(47,107,255,0.4)] transition-all hover:-translate-y-0.5 hover:bg-[#2558DB]"
              >
                <span>{activeItem.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="#contact"
                className="inline-flex min-h-[44px] items-center rounded-xl border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:border-[#5CC8FF]/50 hover:bg-white/[0.08]"
              >
                Request Quote
              </Link>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </div>
  )
}

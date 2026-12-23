'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { Atom, Bot, CheckCircle2, Code2, Cpu, Globe, Layers, User } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'

interface TransformItem {
  id: string
  num: string
  cardLabel: string
  memberTitle: string
  memberRole: string
  photo: string
  photoAlt: string
  outTitle: string
  rows: {
    label: string
    value: string
    color: string
    icon: 'code' | 'bot' | 'globe' | 'layers' | 'cpu' | 'check'
  }[]
}

const TRANSFORM_ITEMS: TransformItem[] = [
  {
    id: 'dharmik-rathod',
    num: '01',
    cardLabel: 'Dharmik Rathod',
    memberTitle: 'Full-Stack & AI Specialist',
    memberRole: 'Bachelor Info Tech',
    photo: '/images/team-member-1.jpg',
    photoAlt: 'Dharmik Rathod — Full-Stack Web Developer & AI Automation Specialist',
    outTitle: 'Dharmik Rathod · Expertise',
    rows: [
      { label: 'Role', value: 'Full-Stack Web Developer', color: '#22d3ee', icon: 'code' },
      { label: 'Specialty', value: 'AI Automation Specialist', color: '#ec4899', icon: 'bot' },
      { label: 'Core Stack', value: 'React.js, Next.js & Node.js', color: '#a3e635', icon: 'layers' },
    ],
  },
  {
    id: 'kaushik-gujjar',
    num: '02',
    cardLabel: 'Kaushik Gujjar',
    memberTitle: 'AI / ML Developer',
    memberRole: 'Bachelor Info Tech',
    photo: '/images/team-member-2.jpg',
    photoAlt: 'Kaushik Gujjar — AI / ML Developer',
    outTitle: 'Kaushik Gujjar · Expertise',
    rows: [
      { label: 'Role', value: 'AI / ML Developer', color: '#a3e635', icon: 'cpu' },
      { label: 'Specialty', value: 'AI Agents & Voice Systems', color: '#22d3ee', icon: 'bot' },
      { label: 'Focus', value: 'Intelligent Automation', color: '#FED41A', icon: 'check' },
    ],
  },
]

function OutputIcon({ type, color }: { type: TransformItem['rows'][number]['icon']; color: string }) {
  const props = { className: 'h-4 w-4', style: { color } }
  switch (type) {
    case 'code':
      return <Code2 {...props} />
    case 'bot':
      return <Bot {...props} />
    case 'globe':
      return <Globe {...props} />
    case 'layers':
      return <Layers {...props} />
    case 'cpu':
      return <Cpu {...props} />
    default:
      return <CheckCircle2 {...props} />
  }
}

export default function MagicTransform() {
  const [activeIdx, setActiveIdx] = useState(0)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % TRANSFORM_ITEMS.length)
    }, 3800)
    return () => clearInterval(timer)
  }, [])

  // Particle stream radiating rightward from the vertical laser beam
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let rafId = 0
    const colors = ['#22d3ee', '#a855f7', '#ec4899', '#FED41A', '#a3e635', '#60a5fa']

    interface Particle {
      x: number
      y: number
      vx: number
      vy: number
      size: number
      alpha: number
      color: string
      life: number
      maxLife: number
    }

    const particles: Particle[] = []

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.floor(rect.width * dpr))
      canvas.height = Math.max(1, Math.floor(rect.height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    const spawn = (w: number, h: number) => {
      const centerX = w * 0.5
      const centerY = h * 0.5
      const streamTargets = [-0.22, 0, 0.22]
      const targetOffset = streamTargets[Math.floor(Math.random() * streamTargets.length)] * h
      const spreadY = (Math.random() - 0.5) * h * 0.62

      particles.push({
        x: centerX + (Math.random() - 0.5) * 14,
        y: centerY + spreadY,
        vx: 0.7 + Math.random() * 2.1,
        vy: (targetOffset - spreadY) * 0.012 + (Math.random() - 0.5) * 0.35,
        size: Math.random() < 0.22 ? 2.6 : 1.5,
        alpha: 0.55 + Math.random() * 0.45,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 0,
        maxLife: 55 + Math.random() * 65,
      })
    }

    const tick = () => {
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      ctx.clearRect(0, 0, w, h)

      for (let i = 0; i < 4; i++) {
        if (particles.length < 220) spawn(w, h)
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]
        p.x += p.vx
        p.y += p.vy
        p.life += 1
        const progress = p.life / p.maxLife
        const fade = progress < 0.15 ? progress / 0.15 : 1 - (progress - 0.15) / 0.85

        ctx.globalAlpha = Math.max(0, p.alpha * fade)
        ctx.fillStyle = p.color
        ctx.fillRect(p.x, p.y, p.size, p.size)

        if (p.life >= p.maxLife || p.x > w * 0.88) {
          particles.splice(i, 1)
        }
      }

      ctx.globalAlpha = 1
      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  const current = TRANSFORM_ITEMS[activeIdx]
  const prev = TRANSFORM_ITEMS[(activeIdx + TRANSFORM_ITEMS.length - 1) % TRANSFORM_ITEMS.length]

  return (
    <div className="relative w-full overflow-hidden rounded-[28px] border border-white/10 bg-[#0A0A0E] px-4 py-10 shadow-[0_28px_70px_rgba(12,12,18,0.32)] sm:px-8 sm:py-14">
      {/* Subtle Ambient Glow Behind Center Beam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 35% 75% at 50% 50%, rgba(168, 85, 247, 0.16) 0%, rgba(34, 211, 238, 0.06) 45%, transparent 75%)',
        }}
      />

      {/* Particle Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 h-full w-full"
      />

      {/* Center Vertical Magic Beam + Core Icon */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center justify-center lg:flex"
      >
        <div
          className="h-full w-[2px]"
          style={{
            background:
              'linear-gradient(to bottom, transparent 4%, #a855f7 25%, #e879f9 50%, #22d3ee 75%, transparent 96%)',
            boxShadow: '0 0 22px 3px rgba(168, 85, 247, 0.65), 0 0 42px 6px rgba(34, 211, 238, 0.25)',
          }}
        />
        <div className="absolute flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-[#17171E] text-white shadow-[0_0_28px_rgba(168,85,247,0.55)]">
          <Atom className="h-5 w-5 animate-[spin_8s_linear_infinite] text-[#e879f9]" />
        </div>
      </div>

      {/* Main 3-Part Transform Stage */}
      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-4">
        {/* Left: Queued Team Member Card + Active Team Member Photo Entering Beam */}
        <div className="flex items-center justify-center gap-4 lg:col-span-6 lg:justify-end lg:pr-3">
          {/* Background Ghost Team Photo Card (desktop) */}
          <div className="hidden w-[210px] shrink-0 rounded-2xl border border-white/10 bg-[#141418]/90 p-3.5 text-left opacity-70 shadow-xl xl:block">
            <div className="flex items-center justify-between border-b border-white/10 pb-2 text-xs text-white/60">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <User className="h-3.5 w-3.5" />
                {prev.cardLabel}
              </span>
              <span className="font-mono text-[11px] text-white/40">{prev.num}</span>
            </div>
            <div className="relative mt-3 aspect-[4/4.2] w-full overflow-hidden rounded-xl border border-white/10 bg-[#1B1B22]">
              <Image
                src={prev.photo}
                alt={prev.photoAlt}
                fill
                sizes="210px"
                className="object-cover object-top"
              />
            </div>
            <p className="mt-3 text-[11px] text-white/45">{prev.memberRole}</p>
            <p className="mt-0.5 truncate font-heading text-base font-bold text-white">
              {prev.memberTitle}
            </p>
          </div>

          {/* Active Team Member Photo Card Flying Into the Beam */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: -34 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 26 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-[270px] rounded-2xl border border-white/12 bg-[#141418] p-4 text-left shadow-[0_18px_40px_rgba(0,0,0,0.45)]"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5 text-xs text-white/70">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <User className="h-3.5 w-3.5 text-[#22d3ee]" />
                  {current.cardLabel}
                </span>
                <span className="font-mono text-[11px] text-white/40">{current.num}</span>
              </div>

              {/* Team Member Portrait */}
              <div className="relative mt-3 aspect-[4/4.2] w-full overflow-hidden rounded-xl border border-white/10 bg-[#1B1B22]">
                <Image
                  src={current.photo}
                  alt={current.photoAlt}
                  fill
                  sizes="270px"
                  className="object-cover object-top"
                />
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5">
                <div>
                  <p className="text-[11px] text-white/45">{current.memberRole}</p>
                  <p className="font-heading text-base font-extrabold text-white">
                    {current.memberTitle}
                  </p>
                </div>
                <span className="font-mono text-xs font-bold text-[#22d3ee]">{current.num}</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Spacer Column for Beam on Desktop */}
        <div className="hidden lg:col-span-1 lg:block" aria-hidden="true" />

        {/* Right: Transformed Personal Expertise Card */}
        <div className="flex justify-center lg:col-span-5 lg:justify-start lg:pl-2">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${current.id}-out`}
              initial={{ opacity: 0, x: -16, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 20, scale: 0.96 }}
              transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-[300px] rounded-2xl border border-white/15 bg-[#141418] p-4 text-left shadow-[0_20px_50px_rgba(0,0,0,0.55)]"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-white/85">
                  <User className="h-3.5 w-3.5 text-[#e879f9]" />
                  {current.outTitle}
                </span>
                <span
                  className="h-4 w-4 rounded-full border-2 border-[#a855f7] border-t-transparent animate-spin"
                  aria-hidden="true"
                />
              </div>

              <div className="mt-3 divide-y divide-white/10 rounded-xl border border-white/10 bg-[#18181E]">
                {current.rows.map((row) => (
                  <div key={row.label} className="flex items-center gap-3 px-3.5 py-3">
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border"
                      style={{
                        borderColor: `${row.color}55`,
                        backgroundColor: `${row.color}18`,
                      }}
                    >
                      <OutputIcon type={row.icon} color={row.color} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium text-white/50">{row.label}</p>
                      <p className="truncate text-sm font-bold text-white">{row.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

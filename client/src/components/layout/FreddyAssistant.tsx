'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import type { AvatarLibrary } from '@bible-strong/avatar-core'
import { createAvatar, type AvatarHandle } from '@bible-strong/avatar-react'
import freddy from '@/content/freddy.avatar.json'
import freddyLibraryJson from '@/content/freddy-library.json'

const Freddy = createAvatar(freddy)
const freddyLibrary = freddyLibraryJson as unknown as AvatarLibrary

interface GuideReaction {
  state: string
  face: string
  gesture: 'nod' | 'bounce'
  title: string
  message: string
}

function getReactionForTarget(target: HTMLElement): GuideReaction {
  const buttonOrLink = target.closest('button, a') as HTMLElement | null
  const buttonLabel = buttonOrLink?.textContent?.trim()
  const section = target.closest('section, header, footer, [id]') as HTMLElement | null
  const id = section?.id?.toLowerCase() ?? ''
  const tag = section?.tagName?.toLowerCase() ?? ''

  if (target.closest('#hero-city-input')) {
    return {
      state: 'listening',
      face: 'ring',
      gesture: 'nod',
      title: 'Local Growth Audit',
      message: 'Enter your city and pick a service to get a tailored local SEO plan.',
    }
  }

  if (tag === 'header') {
    return {
      state: 'curious',
      face: 'wink',
      gesture: 'nod',
      title: buttonLabel ? buttonLabel.slice(0, 24) : 'Navigation',
      message: 'Jump directly to Services, Portfolio, Blog, or book a 30-minute audit.',
    }
  }

  if (id === 'services') {
    return {
      state: 'excited',
      face: 'Star',
      gesture: 'bounce',
      title: 'Our Services',
      message: 'Eight focused systems across SEO, GBP, Web Strategy, Ads & AI Search.',
    }
  }

  if (id === 'our-work') {
    return {
      state: 'happy',
      face: 'wink',
      gesture: 'bounce',
      title: 'Our Work',
      message: 'Real WordCamp sessions, client collaborations, and global workshops.',
    }
  }

  if (id === 'case-results') {
    return {
      state: 'proud',
      face: 'Star',
      gesture: 'bounce',
      title: 'Proven Results',
      message: 'Measured growth in Google Maps rankings, calls, and qualified leads.',
    }
  }

  if (id === 'about') {
    return {
      state: 'happy',
      face: 'calm',
      gesture: 'nod',
      title: 'About Bachelor',
      message: 'Full-stack developer building fast apps with React, Next.js, Node.js & MongoDB.',
    }
  }

  if (id === 'contact' || tag === 'footer') {
    return {
      state: 'celebrate',
      face: 'Star',
      gesture: 'bounce',
      title: 'Let’s Connect',
      message: 'Share your business goals or book your free 30-minute strategy call.',
    }
  }

  if (buttonLabel) {
    return {
      state: 'happy',
      face: 'wink',
      gesture: 'bounce',
      title: buttonLabel.slice(0, 26),
      message: 'Designed to guide visitors smoothly toward booking a strategy call.',
    }
  }

  const label =
    section?.getAttribute('aria-label') ||
    section?.querySelector('h1, h2, h3')?.textContent?.trim()

  if (label && label.toLowerCase().includes('tools')) {
    return {
      state: 'working',
      face: 'inspecting',
      gesture: 'nod',
      title: 'Verified Stack',
      message: 'Every campaign runs on GA4, Search Console, Hotjar, and call tracking.',
    }
  }

  if (label && label.toLowerCase().includes('faq')) {
    return {
      state: 'curious',
      face: 'confused',
      gesture: 'nod',
      title: 'Clear Answers',
      message: 'Transparent timelines, deliverables, and reporting from day one.',
    }
  }

  return {
    state: 'happy',
    face: 'happy',
    gesture: 'nod',
    title: label ? label.slice(0, 26) : 'Bachelor',
    message: 'Built to make your business easier to find, trust, and choose.',
  }
}

function CloudBubble({
  title,
  message,
  flipTail,
}: {
  title: string
  message: string
  flipTail: boolean
}) {
  return (
    <div className="relative w-[270px] select-none drop-shadow-[0_14px_30px_rgba(9,9,11,0.22)] sm:w-[295px]">
      <svg
        viewBox="0 0 320 190"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={`h-auto w-full ${flipTail ? '-scale-x-100' : ''}`}
      >
        <path
          d="M92 152C75 152 60 144 52 132C31 131 14 114 14 93C14 76 26 61 42 57C44 35 63 18 86 18C99 18 110 23 118 32C129 18 147 10 167 10C195 10 218 28 224 53C231 49 239 47 248 47C278 47 302 70 302 99C302 126 281 148 254 150C246 161 232 168 216 168C201 168 188 162 179 152C169 160 156 165 141 165C126 165 113 159 104 150C98 159 86 173 66 178C74 170 81 161 84 152H92Z"
          fill="#FFFFFF"
        />
      </svg>

      <div className="font-apple absolute inset-0 flex flex-col items-center justify-center px-10 pb-6 pt-3 text-center">
        <span className="text-[11.5px] font-bold tracking-[-0.01em] text-[#09090B]">
          {title}
        </span>
        <p className="mt-1 text-[11px] leading-[1.35] text-[#111111]/80">{message}</p>
      </div>
    </div>
  )
}

const DROPLETS = [
  { angle: 0, dist: 54, size: 9, color: '#38BDF8', delay: 0 },
  { angle: 36, dist: 62, size: 7, color: '#7DD3FC', delay: 0.02 },
  { angle: 72, dist: 50, size: 10, color: '#38BDF8', delay: 0.01 },
  { angle: 108, dist: 66, size: 8, color: '#BAE6FD', delay: 0.03 },
  { angle: 144, dist: 52, size: 9, color: '#38BDF8', delay: 0.01 },
  { angle: 180, dist: 60, size: 7, color: '#7DD3FC', delay: 0.02 },
  { angle: 216, dist: 56, size: 10, color: '#38BDF8', delay: 0 },
  { angle: 252, dist: 64, size: 8, color: '#BAE6FD', delay: 0.03 },
  { angle: 288, dist: 48, size: 9, color: '#7DD3FC', delay: 0.01 },
  { angle: 324, dist: 58, size: 7, color: '#38BDF8', delay: 0.02 },
]

function WaterBlast({ blastKey }: { blastKey: number }) {
  return (
    <motion.div
      key={blastKey}
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2"
    >
      {/* Inner water splash ring */}
      <motion.span
        initial={{ scale: 0.25, opacity: 0.85 }}
        animate={{ scale: 1.75, opacity: 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-[#38BDF8]/80 bg-[#7DD3FC]/20"
      />
      {/* Outer water ripple ring */}
      <motion.span
        initial={{ scale: 0.3, opacity: 0.7 }}
        animate={{ scale: 2.2, opacity: 0 }}
        transition={{ duration: 0.7, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
        className="absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#7DD3FC]/70"
      />

      {/* Radial water droplets */}
      {DROPLETS.map((d, idx) => {
        const rad = (d.angle * Math.PI) / 180
        const tx = Math.cos(rad) * d.dist
        const ty = Math.sin(rad) * d.dist
        return (
          <motion.span
            key={idx}
            initial={{ x: 0, y: 0, scale: 0.4, opacity: 0.95 }}
            animate={{ x: tx, y: ty, scale: [0.8, 1.15, 0.2], opacity: [0.95, 0.85, 0] }}
            transition={{ duration: 0.58, delay: d.delay, ease: [0.16, 1, 0.3, 1] }}
            style={{
              width: d.size,
              height: d.size,
              backgroundColor: d.color,
              marginLeft: -d.size / 2,
              marginTop: -d.size / 2,
            }}
            className="absolute left-1/2 top-1/2 rounded-full shadow-[0_0_8px_rgba(56,189,248,0.65)]"
          />
        )
      })}
    </motion.div>
  )
}

export default function FreddyAssistant() {
  const avatarRef = useRef<AvatarHandle>(null)
  const [mounted, setMounted] = useState(false)
  const [reaction, setReaction] = useState<GuideReaction>({
    state: 'idle',
    face: 'neutral',
    gesture: 'nod',
    title: 'Freddy',
    message: 'Click any button or section to explore.',
  })
  const [showDialog, setShowDialog] = useState(false)
  const [blastKey, setBlastKey] = useState(0)
  const [pos, setPos] = useState({ x: 40, y: 40, flipLeft: false })
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const sleepTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const rapidClickRef = useRef({ count: 0, lastAt: 0 })

  useEffect(() => {
    setMounted(true)

    const getCornerPos = () => ({
      x: Math.max(24, window.innerWidth - 104),
      y: Math.max(24, window.innerHeight - 104),
      flipLeft: true,
    })

    setPos(getCornerPos())

    const resetSleepTimer = () => {
      if (sleepTimerRef.current) clearTimeout(sleepTimerRef.current)
      sleepTimerRef.current = setTimeout(() => {
        setReaction((prev) => ({ ...prev, state: 'sleeping', face: 'sleepy' }))
      }, 15000)
    }

    resetSleepTimer()

    const onScroll = () => {
      resetSleepTimer()
      setReaction((prev) =>
        prev.state === 'sleeping'
          ? { ...prev, state: 'waking', face: 'wink' }
          : prev
      )
    }

    const onDocumentClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      if (!target) return

      resetSleepTimer()

      const now = Date.now()
      if (now - rapidClickRef.current.lastAt < 450) {
        rapidClickRef.current.count += 1
      } else {
        rapidClickRef.current.count = 1
      }
      rapidClickRef.current.lastAt = now

      let nextReaction = getReactionForTarget(target)
      if (rapidClickRef.current.count >= 4) {
        nextReaction = {
          state: 'surprised',
          face: 'knocked-out',
          gesture: 'bounce',
          title: 'Whoa, fast clicks!',
          message: 'Take your time — click any section to explore how we grow your leads.',
        }
        rapidClickRef.current.count = 0
      }

      setReaction(nextReaction)
      setShowDialog(true)
      setBlastKey((prev) => prev + 1)
      avatarRef.current?.poke(nextReaction.gesture)

      const isMobile = window.innerWidth < 640
      const targetX = isMobile
        ? Math.max(16, window.innerWidth - 88)
        : Math.min(Math.max(18, e.clientX + 24), window.innerWidth - 96)
      const targetY = isMobile
        ? Math.max(16, window.innerHeight - 96)
        : Math.min(Math.max(96, e.clientY - 24), window.innerHeight - 96)

      setPos({
        x: targetX,
        y: targetY,
        flipLeft: targetX > window.innerWidth - 320,
      })

      if (hideTimerRef.current) clearTimeout(hideTimerRef.current)
      hideTimerRef.current = setTimeout(() => {
        setShowDialog(false)
        setReaction((prev) => ({ ...prev, state: 'idle', face: 'neutral' }))
        setPos(getCornerPos())
      }, 5200)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('click', onDocumentClick, { capture: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('click', onDocumentClick, { capture: true })
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current)
      if (sleepTimerRef.current) clearTimeout(sleepTimerRef.current)
    }
  }, [])

  if (!mounted) return null

  return (
    <motion.div
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 170, damping: 22, mass: 0.9 }}
      className="pointer-events-none fixed left-0 top-0 z-50"
    >
      <div className="relative flex items-center">
        <AnimatePresence>
          {showDialog && (
            <motion.div
              key={reaction.title + reaction.message}
              initial={{ opacity: 0, scale: 0.78, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 8 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className={`pointer-events-none absolute bottom-full mb-1 ${
                pos.flipLeft ? 'right-4' : 'left-6'
              }`}
            >
              <CloudBubble
                title={reaction.title}
                message={reaction.message}
                flipTail={pos.flipLeft}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Water Blast Burst Behind Avatar */}
        <AnimatePresence>
          {blastKey > 0 && <WaterBlast key={blastKey} blastKey={blastKey} />}
        </AnimatePresence>

        <Freddy
          ref={avatarRef}
          library={freddyLibrary}
          state={reaction.state}
          face={reaction.face}
          size={72}
          followPointer
          ariaLabel="Freddy interactive guide avatar"
        />
      </div>
    </motion.div>
  )
}

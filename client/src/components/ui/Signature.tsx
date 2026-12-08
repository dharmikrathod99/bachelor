'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'

interface SignatureProps {
  name?: string
  subtitle?: string
  inkColor?: string
  accentColor?: string
  loopIntervalMs?: number
  className?: string
}

export default function Signature({
  name = 'Ranu',
  subtitle = 'Ranu Patel • Local SEO & Web Strategist',
  inkColor = 'rgba(255, 255, 255, 0.92)',
  accentColor = '#91C63A',
  loopIntervalMs = 5000,
  className = '',
}: SignatureProps) {
  const prefersReduced = useReducedMotion()
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { amount: 0.3 })
  const [replayKey, setReplayKey] = useState(0)

  useEffect(() => {
    if (prefersReduced || !isInView) return
    const timer = setInterval(() => {
      setReplayKey((k) => k + 1)
    }, loopIntervalMs)
    return () => clearInterval(timer)
  }, [prefersReduced, isInView, loopIntervalMs])

  const strokes = [
    {
      // Capital "R"
      d: 'M 28 62 C 30 42 31 24 33 16 C 48 12 66 17 63 30 C 60 40 43 44 32 43 C 44 46 56 57 65 63',
      color: inkColor,
      width: 2.8,
      delay: 0.1,
      duration: 0.75,
    },
    {
      // Cursive "anu"
      d: 'M 68 56 C 74 44 86 43 88 52 C 89 59 77 63 72 57 C 78 57 87 51 91 45 C 90 53 91 59 96 59 C 101 59 106 48 112 46 C 113 52 112 59 114 59 C 118 53 125 45 131 46 C 135 48 134 59 140 59 C 146 59 151 49 155 45 C 154 53 156 60 163 59 C 169 58 176 50 180 44 C 180 54 183 61 193 57 C 202 53 210 47 218 43',
      color: inkColor,
      width: 2.5,
      delay: 0.8,
      duration: 1.15,
    },
    {
      // Underline flourish
      d: 'M 34 73 C 92 68 164 66 226 71',
      color: accentColor,
      width: 2.1,
      delay: 1.9,
      duration: 0.55,
    },
  ]

  return (
    <div
      ref={containerRef}
      onClick={() => setReplayKey((k) => k + 1)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          setReplayKey((k) => k + 1)
        }
      }}
      title="Click to replay signature"
      className={`group flex cursor-pointer flex-col items-center select-none ${className}`}
    >
      <svg
        key={replayKey}
        viewBox="0 0 250 86"
        className="h-16 w-48 overflow-visible sm:h-[70px] sm:w-52"
        aria-label={`${name} handwritten signature`}
      >
        {strokes.map((stroke, idx) =>
          prefersReduced ? (
            <path
              key={idx}
              d={stroke.d}
              fill="none"
              stroke={stroke.color}
              strokeWidth={stroke.width}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ) : (
            <motion.path
              key={idx}
              d={stroke.d}
              fill="none"
              stroke={stroke.color}
              strokeWidth={stroke.width}
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={isInView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
              transition={{
                pathLength: {
                  delay: stroke.delay,
                  duration: stroke.duration,
                  ease: [0.22, 1, 0.36, 1],
                },
                opacity: { delay: stroke.delay, duration: 0.12 },
              }}
            />
          )
        )}
      </svg>

      {subtitle && (
        <p className="-mt-1 text-[11px] font-medium tracking-wide text-white/55 transition-colors group-hover:text-white/80">
          {subtitle}
        </p>
      )}
    </div>
  )
}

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
  name = 'Bachelor',
  subtitle = 'Bachelor • Full-Stack Developer',
  inkColor = 'rgba(255, 255, 255, 0.92)',
  accentColor = '#2F6BFF',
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
      // Capital "D"
      d: 'M 22 60 L 24 18 M 20 19 C 46 14 58 26 55 41 C 52 56 36 62 19 59',
      color: inkColor,
      width: 2.8,
      delay: 0.1,
      duration: 0.55,
    },
    {
      // Capital "R"
      d: 'M 65 60 L 67 18 C 86 15 95 24 91 33 C 87 40 75 41 67 40 C 77 43 87 54 96 60',
      color: inkColor,
      width: 2.8,
      delay: 0.55,
      duration: 0.55,
    },
    {
      // Dot "."
      d: 'M 103 58 C 103 56.5 105.5 56.5 105.5 58 C 105.5 59.5 103 59.5 103 58',
      color: accentColor,
      width: 3,
      delay: 1.0,
      duration: 0.15,
    },
    {
      // Cursive "developer"
      d: 'M 129 45 C 122 41 114 45 114 53 C 114 59 122 60 128 54 C 130 43 132 25 132 20 C 131 38 130 53 133 58 C 137 59 144 52 146 47 C 146 43 141 43 139 48 C 138 54 143 59 150 56 C 154 54 157 46 159 45 C 160 51 162 58 165 58 C 169 58 173 49 175 45 C 178 49 183 49 185 45 C 185 42 180 43 178 48 C 177 54 182 59 189 56 C 194 52 200 32 202 22 C 202 20 198 22 197 32 C 196 44 197 56 203 58 C 208 59 213 53 215 47 C 216 42 209 42 207 48 C 206 55 212 59 218 55 C 221 53 223 48 225 45 C 226 52 224 66 222 70 C 224 58 228 45 234 45 C 239 45 240 53 235 57 C 231 59 227 56 227 53 C 235 56 245 52 248 46 C 249 42 243 43 241 48 C 240 54 246 59 253 56 C 257 54 260 47 262 44 C 264 47 267 47 270 46 C 269 53 271 59 278 57 C 285 55 294 49 300 45',
      color: inkColor,
      width: 2.5,
      delay: 1.1,
      duration: 1.35,
    },
    {
      // Underline flourish
      d: 'M 24 73 C 105 68 215 66 304 71',
      color: accentColor,
      width: 2.1,
      delay: 2.35,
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
        viewBox="0 0 320 86"
        className="h-16 w-56 overflow-visible sm:h-[70px] sm:w-64"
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

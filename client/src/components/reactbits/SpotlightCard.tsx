'use client'

import { useRef, useState, type ReactNode } from 'react'
import { useReducedMotion } from 'motion/react'

interface SpotlightCardProps {
  children: ReactNode
  className?: string
  spotlightColor?: string
}

export default function SpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(145, 198, 58, 0.16)',
}: SpotlightCardProps) {
  const divRef = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [opacity, setOpacity] = useState(0)
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })
  const prefersReducedMotion = useReducedMotion()

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current || prefersReducedMotion) return
    const rect = divRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    setPosition({ x, y })
    const rx = ((y / rect.height) - 0.5) * -4
    const ry = ((x / rect.width) - 0.5) * 4
    setTilt({ rx, ry })
  }

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => !prefersReducedMotion && setOpacity(1)}
      onMouseLeave={() => {
        setOpacity(0)
        setTilt({ rx: 0, ry: 0 })
      }}
      style={{
        transform: prefersReducedMotion
          ? undefined
          : `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1)',
      }}
      className={`relative overflow-hidden rounded-3xl border border-[#1A3548]/12 bg-white shadow-sm ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(520px circle at ${position.x}px ${position.y}px, ${spotlightColor}, transparent 45%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  )
}

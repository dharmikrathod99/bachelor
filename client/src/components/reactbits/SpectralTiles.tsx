'use client'

import { useEffect, useRef, useState } from 'react'

interface SpectralTilesProps {
  className?: string
  tileSize?: number
}

export default function SpectralTiles({
  className = '',
  tileSize = 64,
}: SpectralTilesProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [pointer, setPointer] = useState({ x: 55, y: 45 })
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mq.matches)
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100
    const y = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100
    setPointer({ x, y })
  }

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      aria-hidden="true"
      className={`pointer-events-auto absolute inset-0 overflow-hidden bg-white ${className}`}
    >
      {/* Drifting Spectral Light Layer Underneath Frosted Tiles */}
      <div className="pointer-events-none absolute inset-0">
        {/* Primary Green Spectral Glow */}
        <div
          className={`absolute -right-24 -top-20 h-[440px] w-[440px] rounded-full bg-[#91C63A]/35 blur-[90px] ${
            reducedMotion ? '' : 'animate-[spectral-drift-1_14s_ease-in-out_infinite]'
          }`}
        />
        {/* Secondary Navy-Teal Spectral Glow */}
        <div
          className={`absolute bottom-[-120px] right-[18%] h-[420px] w-[520px] rounded-full bg-[#1A3548]/22 blur-[100px] ${
            reducedMotion ? '' : 'animate-[spectral-drift-2_18s_ease-in-out_infinite]'
          }`}
        />
        {/* Soft Mint/Green Accent Ribbon */}
        <div
          className={`absolute left-[22%] top-[28%] h-[300px] w-[360px] rounded-full bg-[#91C63A]/20 blur-[85px] ${
            reducedMotion ? '' : 'animate-[spectral-drift-3_16s_ease-in-out_infinite]'
          }`}
        />

        {/* Interactive Cursor Light Underneath Tiles */}
        {!reducedMotion && (
          <div
            className="absolute inset-0 transition-opacity duration-300"
            style={{
              background: `radial-gradient(460px circle at ${pointer.x}% ${pointer.y}%, rgba(145, 198, 58, 0.24), rgba(26, 53, 72, 0.08) 45%, transparent 72%)`,
            }}
          />
        )}
      </div>

      {/* Frosted Glass Tiles Grid Overlay */}
      <div
        className="pointer-events-none absolute inset-0 backdrop-blur-[28px]"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(26, 53, 72, 0.07) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(26, 53, 72, 0.07) 1px, transparent 1px),
            linear-gradient(135deg, rgba(255, 255, 255, 0.55) 0%, rgba(255, 255, 255, 0.18) 100%)
          `,
          backgroundSize: `${tileSize}px ${tileSize}px, ${tileSize}px ${tileSize}px, 100% 100%`,
        }}
      />

      {/* Subtle Top & Left Readability Wash */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/75 via-white/35 to-transparent" />

      <style jsx>{`
        @keyframes spectral-drift-1 {
          0%, 100% {
            transform: translate3d(0, 0, 0) scale(1);
          }
          50% {
            transform: translate3d(-70px, 45px, 0) scale(1.12);
          }
        }
        @keyframes spectral-drift-2 {
          0%, 100% {
            transform: translate3d(0, 0, 0) scale(1);
          }
          50% {
            transform: translate3d(60px, -50px, 0) scale(1.08);
          }
        }
        @keyframes spectral-drift-3 {
          0%, 100% {
            transform: translate3d(0, 0, 0) scale(1);
          }
          50% {
            transform: translate3d(45px, 35px, 0) scale(0.94);
          }
        }
      `}</style>
    </div>
  )
}

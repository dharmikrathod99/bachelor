'use client'

import type { ReactNode } from 'react'

interface GradientTextProps {
  children: ReactNode
  className?: string
}

export default function GradientText({ children, className = '' }: GradientTextProps) {
  return (
    <span
      className={`inline-block bg-gradient-to-r from-[#91C63A] via-[#F1F1F1] to-[#91C63A] bg-[length:200%_auto] bg-clip-text text-transparent animate-[gradient-shift_6s_ease_infinite] ${className}`}
    >
      {children}
      <style jsx>{`
        @keyframes gradient-shift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @media (prefers-reduced-motion: reduce) {
          span { animation: none !important; }
        }
      `}</style>
    </span>
  )
}

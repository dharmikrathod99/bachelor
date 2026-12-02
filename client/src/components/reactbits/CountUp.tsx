'use client'

import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'motion/react'

interface CountUpProps {
  to: number
  from?: number
  duration?: number
  suffix?: string
  className?: string
}

export default function CountUp({
  to,
  from = 0,
  duration = 1.1,
  suffix = '',
  className = '',
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.4 })
  const prefersReducedMotion = useReducedMotion()
  const [val, setVal] = useState(prefersReducedMotion ? to : from)

  useEffect(() => {
    if (!isInView) return
    if (prefersReducedMotion) {
      setVal(to)
      return
    }
    let start: number | null = null
    let rafId = 0
    const step = (ts: number) => {
      if (start === null) start = ts
      const progress = Math.min((ts - start) / (duration * 1000), 1)
      const ease = 1 - Math.pow(1 - progress, 3)
      setVal(Math.round(from + (to - from) * ease))
      if (progress < 1) {
        rafId = requestAnimationFrame(step)
      }
    }
    rafId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafId)
  }, [duration, from, isInView, prefersReducedMotion, to])

  return (
    <span ref={ref} className={className}>
      {val.toLocaleString()}
      {suffix}
    </span>
  )
}

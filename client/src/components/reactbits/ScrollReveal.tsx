'use client'

import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'

interface ScrollRevealProps {
  text: string
  className?: string
}

export default function ScrollReveal({ text, className = '' }: ScrollRevealProps) {
  const ref = useRef<HTMLParagraphElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })
  const prefersReducedMotion = useReducedMotion()

  if (prefersReducedMotion) {
    return <p className={className}>{text}</p>
  }

  const words = text.split(' ')

  return (
    <p ref={ref} className={className}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          initial={{ opacity: 0.22 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0.22 }}
          transition={{
            duration: 0.5,
            delay: Math.min(idx * 0.015, 0.65),
            ease: [0.2, 0.8, 0.2, 1],
          }}
          className="inline-block mr-[0.26em]"
        >
          {word}
        </motion.span>
      ))}
    </p>
  )
}

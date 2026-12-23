'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

interface VaporTypeProps {
  words: readonly string[]
  intervalMs?: number
  className?: string
}

export default function VaporType({
  words,
  intervalMs = 2800,
  className = '',
}: VaporTypeProps) {
  const [index, setIndex] = useState(0)
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    if (prefersReduced || words.length <= 1) return undefined
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length)
    }, intervalMs)
    return () => clearInterval(timer)
  }, [words.length, intervalMs, prefersReduced])

  const currentWord = words[index] ?? words[0] ?? ''

  if (prefersReduced) {
    return (
      <span
        className={`bg-clip-text text-transparent ${className}`}
        style={{
          backgroundImage: 'linear-gradient(120deg, #0E7490 0%, #06B6D4 45%, #22d3ee 100%)',
        }}
      >
        {currentWord}
      </span>
    )
  }

  return (
    <span className={`relative inline-block ${className}`}>
      <AnimatePresence mode="wait">
        <motion.span
          key={currentWord}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="inline-flex flex-wrap justify-center"
        >
          {currentWord.split('').map((char, i) => (
            <motion.span
              key={`${currentWord}-${i}`}
              variants={{
                hidden: {
                  opacity: 0,
                  y: 12,
                  scale: 1.18,
                  filter: 'blur(10px)',
                },
                visible: {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  filter: 'blur(0px)',
                  transition: {
                    duration: 0.45,
                    delay: i * 0.025,
                    ease: [0.22, 1, 0.36, 1],
                  },
                },
                exit: {
                  opacity: 0,
                  y: -14,
                  scale: 0.94,
                  filter: 'blur(12px)',
                  transition: {
                    duration: 0.35,
                    delay: i * 0.015,
                    ease: 'easeIn',
                  },
                },
              }}
              animate={
                char === ' '
                  ? undefined
                  : {
                      backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                      transition: {
                        duration: 3.2,
                        delay: i * 0.08,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      },
                    }
              }
              className="inline-block whitespace-pre bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 30% 30%, #FFFFFF 0%, #67E8F9 18%, #06B6D4 45%, #0E7490 80%, #22d3ee 100%)',
                backgroundSize: '220% 220%',
                WebkitTextStroke: '0.6px rgba(6, 182, 212, 0.45)',
                filter: 'drop-shadow(0 0 10px rgba(34, 211, 238, 0.35))',
              }}
            >
              {char}
            </motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

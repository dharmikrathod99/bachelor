'use client'

import { useState } from 'react'
import { motion, useReducedMotion, type PanInfo } from 'motion/react'
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react'
import type { ProjectItem } from '@/content/site'

export interface GradientCarouselCard {
  project: ProjectItem
  color: string
  btnText: string
  videoUrl: string
}

interface GradientCarouselProps {
  cards: GradientCarouselCard[]
  activeIndex: number
  onChange: (index: number) => void
}

export default function GradientCarousel({
  cards,
  activeIndex,
  onChange,
}: GradientCarouselProps) {
  const prefersReduced = useReducedMotion()
  const [isDragging, setIsDragging] = useState(false)
  const total = cards.length

  const step = (delta: number) => {
    onChange((activeIndex + delta + total) % total)
  }

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    setIsDragging(false)
    if (info.offset.x < -50 || info.velocity.x < -300) {
      step(1)
    } else if (info.offset.x > 50 || info.velocity.x > 300) {
      step(-1)
    }
  }

  const getSignedOffset = (idx: number) => {
    let diff = idx - activeIndex
    if (diff > total / 2) diff -= total
    if (diff < -total / 2) diff += total
    return diff
  }

  const activeCard = cards[activeIndex] ?? cards[0]

  return (
    <div className="relative mx-auto w-full select-none">
      {/* 3D Perspective Stage */}
      <div
        className="relative mx-auto flex min-h-[460px] w-full items-center justify-center overflow-visible sm:min-h-[520px]"
        style={{ perspective: '1400px' }}
      >
        {cards.map((card, idx) => {
          const offset = getSignedOffset(idx)
          const abs = Math.abs(offset)
          const isCenter = offset === 0
          const visible = abs <= 2

          const x = offset * 390
          const z = -abs * 150
          const rotateY = prefersReduced ? 0 : offset * -16
          const scale = isCenter ? 1 : Math.max(0.75, 1 - abs * 0.16)
          const opacity = !visible ? 0 : isCenter ? 1 : Math.max(0.4, 0.8 - abs * 0.25)

          return (
            <motion.article
              key={card.project.slug}
              drag={isCenter ? 'x' : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.22}
              onDragStart={() => setIsDragging(true)}
              onDragEnd={handleDragEnd}
              onClick={() => {
                if (!isDragging && !isCenter) onChange(idx)
              }}
              initial={false}
              animate={{
                x,
                z,
                rotateY,
                scale,
                opacity,
              }}
              transition={
                prefersReduced
                  ? { duration: 0 }
                  : { type: 'spring', stiffness: 240, damping: 26, mass: 0.9 }
              }
              style={{
                zIndex: 30 - abs * 5,
                transformStyle: 'preserve-3d',
                pointerEvents: visible ? 'auto' : 'none',
                borderColor: isCenter ? card.color : 'rgba(249,242,233,0.14)',
                boxShadow: isCenter
                  ? `0 28px 70px rgba(62,58,60,0.34), 0 0 42px ${card.color}40`
                  : '0 18px 40px rgba(62,58,60,0.2)',
              }}
              className={`absolute flex w-[92vw] max-w-[540px] flex-col overflow-hidden rounded-[28px] border-[3px] bg-[#3E3A3C] ${
                isCenter ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer'
              }`}
            >
              {/* Responsive Video Stage — fits video's natural aspect ratio cleanly */}
              <div className="relative w-full overflow-hidden bg-[#1D1A1C]">
                <video
                  src={card.videoUrl}
                  autoPlay={isCenter}
                  loop
                  muted
                  playsInline
                  className="block h-auto w-full object-contain"
                />
                <span
                  className="absolute left-4 top-4 rounded-full px-3.5 py-1 text-[11px] font-black shadow-md"
                  style={{ backgroundColor: card.color, color: card.btnText }}
                >
                  {card.project.type}
                </span>
              </div>

              {/* Clean, Short Description & Actions */}
              <div className="flex flex-col gap-3 p-5 sm:p-6">
                <div>
                  <h3 className="font-heading text-xl font-black tracking-tight text-[#F9F2E9]/95 sm:text-2xl">
                    {card.project.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs font-medium leading-relaxed text-[#F9F2E9]/75 sm:text-sm">
                    {card.project.solution}
                  </p>
                </div>

                <div className="pt-1">
                  <a
                    href={card.project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-xs font-black transition-transform hover:-translate-y-0.5"
                    style={{ backgroundColor: card.color, color: card.btnText }}
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </motion.article>
          )
        })}
      </div>

      {/* Controls: Prev / Dots / Next */}
      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Previous project"
          className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#3E3A3C] bg-[#F9F2E9] text-[#3E3A3C] shadow-[0_4px_0_#3E3A3C] transition-transform hover:-translate-y-0.5"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2.5">
          {cards.map((card, idx) => {
            const active = idx === activeIndex
            return (
              <button
                key={card.project.slug}
                type="button"
                aria-label={`Show ${card.project.title}`}
                onClick={() => onChange(idx)}
                className="h-3 rounded-full transition-all duration-300"
                style={{
                  width: active ? '28px' : '12px',
                  backgroundColor: active ? activeCard.color : '#3E3A3C',
                  opacity: active ? 1 : 0.25,
                }}
              />
            )
          })}
        </div>

        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Next project"
          className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#3E3A3C] bg-[#F9F2E9] text-[#3E3A3C] shadow-[0_4px_0_#3E3A3C] transition-transform hover:-translate-y-0.5"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  )
}

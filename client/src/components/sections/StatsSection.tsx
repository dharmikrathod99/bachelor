'use client'

import { useState } from 'react'
import { Effect } from '@animate-ui/react/primitives/effects/effect'
import LiquidDrag, { type LiquidDragItem } from '@/components/reactbits/LiquidDrag'
import { siteConfig } from '@/content/site'

const EXPERTISE_SLIDES: LiquidDragItem[] = [
  {
    title: 'Custom Web Dev',
    image: '/images/expertise-web-mascot.jpg',
    background: '#22d3ee',
    color: '#3E3A3C',
    imageScale: 1.18,
    alt: '3D mascot holding a laptop for Custom Web Development',
  },
  {
    title: 'Full-Stack Apps',
    image: '/images/expertise-fullstack-mascot.jpg',
    background: '#ec4899',
    color: '#F9F2E9',
    imageScale: 1.18,
    alt: '3D mascot assembling full-stack database and API blocks',
  },
  {
    title: 'AI Automation',
    image: '/images/expertise-ai-mascot.jpg',
    background: '#a3e635',
    color: '#3E3A3C',
    imageScale: 1.18,
    alt: '3D mascot with floating AI assistant and automation gears',
  },
  {
    title: 'SEO & Speed',
    image: '/images/expertise-seo-mascot.jpg',
    background: '#FED41A',
    color: '#3E3A3C',
    imageScale: 1.18,
    alt: '3D mascot holding magnifying glass and rocket for Technical SEO',
  },
]

export default function StatsSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeCapability = siteConfig.capabilities.items[activeIndex] ?? siteConfig.capabilities.items[0]
  const activeSlide = EXPERTISE_SLIDES[activeIndex] ?? EXPERTISE_SLIDES[0]

  return (
    <section
      className="relative z-40 -mt-10 overflow-hidden rounded-t-[40px] border-t border-[#E6D9D2] bg-[#F5E6D9] pb-16 pt-10 text-[#3E3A3C] shadow-[0_-20px_50px_rgba(120,96,86,0.08)] sm:rounded-t-[56px] sm:pb-20 sm:pt-12"
      aria-label="Technology and Engineering Expertise"
    >
      {/* Section Heading */}
      <div className="mx-auto max-w-4xl px-5 pb-6 text-center sm:px-8">
        <Effect inView inViewOnce fade slide={{ direction: 'up', offset: 14 }}>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-[#716D71]">
            {siteConfig.capabilities.eyebrow}
          </span>
          <h2 className="font-apple mt-1.5 text-2xl font-semibold tracking-[-0.03em] text-[#3E3A3C] sm:text-3xl">
            {siteConfig.capabilities.title}
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-[#716D71] sm:text-sm">
            {siteConfig.capabilities.subtitle}
          </p>
        </Effect>
      </div>

      {/* Full-Width LiquidDrag Stage sized to fit inside a single viewport */}
      <div className="w-full border-y-[3px] border-[#3E3A3C] bg-[#3E3A3C]">
        <div className="h-[360px] w-full sm:h-[430px] lg:h-[480px]">
          <LiquidDrag
            items={EXPERTISE_SLIDES}
            initialIndex={0}
            duration={0.85}
            dragSensitivity={1}
            distortion={1}
            dispersion={1}
            shine={1}
            titleSize={0.95}
            imageSize={1}
            rotateImages={false}
            fontFamily="Bricolage Grotesque, Plus Jakarta Sans, sans-serif"
            fontWeight={800}
            maxDpr={2}
            draggable
            keyboard
            showArrows
            loop
            ariaLabel="Technology and Engineering Expertise carousel"
            onIndexChange={setActiveIndex}
          />
        </div>

        {/* Active Slide Details Bar */}
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-4 text-center sm:flex-row sm:px-8 sm:text-left">
          <div>
            <div className="flex items-center justify-center gap-2.5 sm:justify-start">
              <span
                className="inline-block h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: activeSlide.background }}
              />
              <h3 className="font-heading text-base font-black text-[#F9F2E9] sm:text-lg">
                {activeCapability.title}
              </h3>
            </div>
            <p className="mt-0.5 max-w-2xl text-xs font-medium leading-relaxed text-[#F9F2E9]/75 sm:text-sm">
              {activeCapability.description}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            {EXPERTISE_SLIDES.map((slide, idx) => (
              <span
                key={slide.title}
                className="h-2.5 rounded-full transition-all duration-300"
                style={{
                  width: idx === activeIndex ? '28px' : '10px',
                  backgroundColor: idx === activeIndex ? slide.background : 'rgba(249, 242, 233, 0.25)',
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

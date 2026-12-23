'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import GradientCarousel, { type GradientCarouselCard } from '@/components/reactbits/GradientCarousel'
import { siteConfig } from '@/content/site'

const WORK_CARDS: GradientCarouselCard[] = [
  {
    project: siteConfig.projects[0],
    color: '#22d3ee',
    btnText: '#3E3A3C',
    videoUrl: '/images/projects/videos/pr1.mp4',
  },
  {
    project: siteConfig.projects[1],
    color: '#ec4899',
    btnText: '#F9F2E9',
    videoUrl: '/images/projects/videos/pr1.mp4',
  },
  {
    project: siteConfig.projects[2],
    color: '#a3e635',
    btnText: '#3E3A3C',
    videoUrl: '/images/projects/videos/pr1.mp4',
  },
]

export default function CaseResultsSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeColor = WORK_CARDS[activeIndex]?.color ?? '#22d3ee'

  return (
    <section
      id="projects"
      className="relative z-40 -mt-10 overflow-hidden rounded-t-[40px] border-t border-[#E6D9D2] bg-[#F5E6D9] pb-24 pt-16 text-[#3E3A3C] shadow-[0_-18px_45px_rgba(120,96,86,0.08)] sm:rounded-t-[56px] sm:pb-28 sm:pt-20"
    >
      {/* Dynamic Background Tint driven by the active carousel card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-all duration-700 ease-out"
        style={{
          background: `radial-gradient(ellipse 65% 55% at 50% 55%, ${activeColor}32 0%, transparent 72%)`,
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-3 border-b border-[#E6D9D2] pb-6 text-center">
          <h2 className="font-heading text-3xl font-black tracking-tight text-[#3E3A3C] sm:text-4xl">
            Our Work
          </h2>
          <p className="max-w-2xl text-sm font-semibold text-[#716D71] sm:text-base">
            Full-stack web applications, AI workflows, and SEO-first websites engineered with React, Next.js, Node.js, MongoDB, and PostgreSQL.
          </p>
          <Link
            href="/projects"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-black text-[#3E3A3C] hover:text-[#ec4899]"
          >
            <span>Explore All Work</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8">
          <GradientCarousel
            cards={WORK_CARDS}
            activeIndex={activeIndex}
            onChange={setActiveIndex}
          />
        </div>
      </div>
    </section>
  )
}

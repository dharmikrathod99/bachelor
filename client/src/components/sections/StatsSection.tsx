'use client'

import { Award, Briefcase, Globe, Layers } from 'lucide-react'
import { CountingNumber } from '@animate-ui/react/primitives/texts/counting-number'
import { Effect } from '@animate-ui/react/primitives/effects/effect'
import { siteConfig } from '@/content/site'

const statIcons = [Award, Briefcase, Globe, Layers]

export default function StatsSection() {
  return (
    <section className="relative z-10 -mt-8 rounded-t-[36px] bg-white pb-24 pt-16 sm:rounded-t-[48px] sm:pb-28 sm:pt-20" aria-label="Key Metrics">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Effect inView inViewOnce fade slide={{ direction: 'up', offset: 16 }}>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[#1A3548] sm:text-4xl">
              Delivering Measurable Business Growth
            </h2>
            <p className="mt-3 text-sm text-[#1A3548]/75 sm:text-base">
              Proven systems built across 16+ years of hands-on Local SEO, Google Business Profile, and website strategy work.
            </p>
          </div>
        </Effect>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.stats.map((stat, idx) => {
            const Icon = statIcons[idx] ?? Award
            return (
              <Effect
                key={stat.label}
                inView
                inViewOnce
                fade
                slide={{ direction: 'up', offset: 18 }}
                delay={idx * 0.08}
              >
                <div className="flex h-full flex-col items-center rounded-2xl border border-[#1A3548]/10 bg-[#F1F1F1]/60 p-6 text-center shadow-sm sm:p-7">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1A3548] text-[#91C63A]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#1A3548] sm:text-4xl">
                    <CountingNumber number={stat.value} inView inViewOnce />
                    {stat.suffix}
                  </div>
                  <p className="mt-2 text-xs font-semibold text-[#1A3548]/80 sm:text-sm">
                    {stat.label}
                  </p>
                </div>
              </Effect>
            )
          })}
        </div>
      </div>
    </section>
  )
}

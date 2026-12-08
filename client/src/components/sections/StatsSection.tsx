'use client'

import { Award, Briefcase, Globe, Layers } from 'lucide-react'
import { CountingNumber } from '@animate-ui/react/primitives/texts/counting-number'
import { Effect } from '@animate-ui/react/primitives/effects/effect'
import { siteConfig } from '@/content/site'

const statIcons = [Award, Briefcase, Globe, Layers]

export default function StatsSection() {
  return (
    <section
      className="relative z-40 -mt-10 overflow-hidden rounded-t-[40px] pb-28 pt-16 text-white shadow-[0_-20px_50px_rgba(5,7,15,0.22)] sm:rounded-t-[56px] sm:pb-32 sm:pt-20"
      aria-label="Key Metrics"
      style={{
        background: `
          radial-gradient(ellipse 65% 45% at 50% 10%, rgba(145, 198, 58, 0.10), transparent 70%),
          linear-gradient(180deg, #0B1220 0%, #070B15 100%)
        `,
      }}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Effect inView inViewOnce fade slide={{ direction: 'up', offset: 16 }}>
          <div className="mx-auto max-w-2xl text-center">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#91C63A]">
              Track Record
            </span>
            <h2 className="font-apple mt-3 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
              Delivering Measurable Business Growth
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/65 sm:text-base">
              Proven systems built across 16+ years of hands-on Local SEO, Google Business Profile, and website strategy work.
            </p>
          </div>
        </Effect>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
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
                <div className="group flex h-full flex-col items-center rounded-[24px] border border-white/10 bg-white/[0.04] p-7 text-center backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#91C63A]/50 hover:bg-white/[0.07]">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#91C63A]/15 text-[#91C63A] ring-1 ring-[#91C63A]/30 transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="font-apple mt-5 text-4xl font-bold tracking-[-0.03em] text-white sm:text-[42px]">
                    <CountingNumber number={stat.value} inView inViewOnce />
                    <span className="text-[#91C63A]">{stat.suffix}</span>
                  </div>
                  <p className="mt-2 text-xs font-medium text-white/70 sm:text-sm">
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

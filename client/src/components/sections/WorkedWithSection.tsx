'use client'

import {
  Calculator,
  Compass,
  Factory,
  Scale,
  Stethoscope,
  Wrench,
} from 'lucide-react'
import { Effect } from '@animate-ui/react/primitives/effects/effect'
import { siteConfig } from '@/content/site'

const industryIcons = [
  Stethoscope,
  Scale,
  Calculator,
  Wrench,
  Compass,
  Factory,
]

export default function WorkedWithSection() {
  return (
    <section
      aria-label="Industries Served"
      className="relative z-40 -mt-10 rounded-t-[40px] bg-white pb-24 pt-16 text-[#0F2230] shadow-[0_-18px_45px_rgba(5,7,15,0.08)] sm:rounded-t-[56px] sm:pb-28 sm:pt-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Centered Apple-style Title + Thin Divider Line (matching Industry Trust) */}
        <div className="border-b border-[#1A3548]/10 pb-5 text-center">
          <h2 className="font-apple text-2xl font-semibold tracking-[-0.03em] text-[#0F2230] sm:text-3xl">
            Industries Served
          </h2>
        </div>

        <Effect inView inViewOnce fade slide={{ direction: 'up', offset: 14 }}>
          <div className="mt-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <h3 className="font-apple max-w-xl text-3xl font-bold leading-[1.15] tracking-[-0.03em] text-[#111827] sm:text-4xl">
              {siteConfig.workedWith.title}
            </h3>

            <p className="max-w-md text-sm leading-relaxed text-[#4B5563] sm:text-[15px]">
              {siteConfig.workedWith.subtitle}
            </p>
          </div>
        </Effect>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {siteConfig.workedWith.cards.map((card, idx) => {
            const Icon = industryIcons[idx] ?? Compass
            return (
              <Effect
                key={card.title}
                inView
                inViewOnce
                fade
                slide={{ direction: 'up', offset: 16 }}
                delay={idx * 0.05}
              >
                <div className="group relative h-full border border-[#E5E7EB] bg-white px-7 py-7 transition-colors duration-300 hover:border-[#D1D5DB]">
                  {/* 4 Corner Brackets appearing smoothly on hover (matching Industry Trust) */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-[1px] -top-[1px] h-3.5 w-3.5 border-l-2 border-t-2 border-[#111827] opacity-0 transition-all duration-300 ease-out group-hover:opacity-100"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-[1px] -top-[1px] h-3.5 w-3.5 border-r-2 border-t-2 border-[#111827] opacity-0 transition-all duration-300 ease-out group-hover:opacity-100"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-[1px] -left-[1px] h-3.5 w-3.5 border-b-2 border-l-2 border-[#111827] opacity-0 transition-all duration-300 ease-out group-hover:opacity-100"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-[1px] -right-[1px] h-3.5 w-3.5 border-b-2 border-r-2 border-[#111827] opacity-0 transition-all duration-300 ease-out group-hover:opacity-100"
                  />

                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F2230] text-[#91C63A]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>

                  <h4 className="font-apple mt-4 text-lg font-bold tracking-[-0.02em] text-[#111827]">
                    {card.title}
                  </h4>

                  <p className="mt-2 text-xs leading-relaxed text-[#6B7280] sm:text-[13px]">
                    {card.subtitle}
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

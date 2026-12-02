'use client'

import { Effect } from '@animate-ui/react/primitives/effects/effect'
import { siteConfig } from '@/content/site'

export default function WorkedWithSection() {
  return (
    <section className="relative z-10 -mt-8 rounded-t-[36px] bg-[#F1F1F1] pb-24 pt-16 sm:rounded-t-[48px] sm:pb-28 sm:pt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Effect inView inViewOnce fade slide={{ direction: 'up', offset: 16 }}>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[#1A3548] sm:text-4xl">
              {siteConfig.workedWith.title}
            </h2>
            <p className="mt-3 text-sm text-[#1A3548]/75 sm:text-base">
              {siteConfig.workedWith.subtitle}
            </p>
          </div>
        </Effect>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.workedWith.cards.map((card, idx) => (
            <Effect
              key={card.title}
              inView
              inViewOnce
              fade
              slide={{ direction: 'up', offset: 16 }}
              delay={idx * 0.05}
            >
              <div className="h-full rounded-2xl border border-[#1A3548]/10 bg-white p-6 text-center shadow-sm transition-shadow hover:shadow-md">
                <h3 className="font-heading text-base font-bold text-[#1A3548] sm:text-lg">
                  {card.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#1A3548]/75 sm:text-sm">
                  {card.subtitle}
                </p>
              </div>
            </Effect>
          ))}
        </div>
      </div>
    </section>
  )
}

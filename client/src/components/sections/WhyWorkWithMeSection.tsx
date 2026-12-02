'use client'

import Link from 'next/link'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { Effect } from '@animate-ui/react/primitives/effects/effect'
import { siteConfig } from '@/content/site'

export default function WhyWorkWithMeSection() {
  return (
    <section className="relative z-10 -mt-8 rounded-t-[36px] bg-white pb-24 pt-16 sm:rounded-t-[48px] sm:pb-32 sm:pt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Effect inView inViewOnce fade slide={{ direction: 'up', offset: 16 }}>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[#1A3548] sm:text-4xl">
              {siteConfig.whyWorkWithMe.title}
            </h2>
            <p className="mt-3 text-sm text-[#1A3548]/75 sm:text-base">
              {siteConfig.whyWorkWithMe.subtitle}
            </p>
          </div>
        </Effect>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.whyWorkWithMe.items.map((item, idx) => (
            <Effect
              key={item.title}
              inView
              inViewOnce
              fade
              slide={{ direction: 'up', offset: 16 }}
              delay={idx * 0.05}
            >
              <div className="flex h-full items-start gap-3.5 rounded-2xl border border-[#1A3548]/10 bg-[#F1F1F1]/55 p-6 shadow-sm">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#91C63A]/25 text-[#1A3548]">
                  <CheckCircle2 className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="font-heading text-base font-bold text-[#1A3548]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#1A3548]/75 sm:text-sm">
                    {item.description}
                  </p>
                </div>
              </div>
            </Effect>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/about"
            className="inline-flex items-center gap-2 rounded-xl border border-[#1A3548]/25 bg-white px-6 py-3 text-sm font-bold text-[#1A3548] transition-colors hover:border-[#1A3548] hover:bg-[#1A3548] hover:text-[#F1F1F1]"
          >
            <span>Learn More About Me</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}

'use client'

import Link from 'next/link'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { Effect } from '@animate-ui/react/primitives/effects/effect'
import {
  CornerBracketCard,
  IndustrySectionHeader,
} from '@/components/ui/IndustryStylePrimitives'
import { siteConfig } from '@/content/site'

export default function WhyWorkWithMeSection() {
  return (
    <section className="relative z-40 -mt-10 rounded-t-[40px] bg-white pb-24 pt-16 text-[#0F2230] shadow-[0_-18px_45px_rgba(5,7,15,0.12)] sm:rounded-t-[56px] sm:pb-28 sm:pt-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Effect inView inViewOnce fade slide={{ direction: 'up', offset: 14 }}>
          <IndustrySectionHeader
            eyebrowTitle="Why Choose Us"
            headline={siteConfig.whyWorkWithMe.title}
            subtitle={siteConfig.whyWorkWithMe.subtitle}
          />
        </Effect>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {siteConfig.whyWorkWithMe.items.map((item, idx) => (
            <Effect
              key={item.title}
              inView
              inViewOnce
              fade
              slide={{ direction: 'up', offset: 16 }}
              delay={idx * 0.05}
            >
              <CornerBracketCard className="h-full">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F2230] text-[#91C63A]">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                </span>
                <h4 className="font-apple mt-4 text-lg font-bold tracking-[-0.02em] text-[#111827]">
                  {item.title}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-[#6B7280] sm:text-[13px]">
                  {item.description}
                </p>
              </CornerBracketCard>
            </Effect>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/about"
            className="font-apple inline-flex items-center gap-2 rounded-full border border-[#1A3548]/20 bg-white px-6 py-3 text-sm font-semibold text-[#111827] transition-colors hover:border-[#111827] hover:bg-[#111827] hover:text-white"
          >
            <span>Learn More About Me</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}

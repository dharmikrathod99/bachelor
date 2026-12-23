'use client'

import Link from 'next/link'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { Effect } from '@animate-ui/react/primitives/effects/effect'
import {
  CornerBracketCard,
  IndustrySectionHeader,
} from '@/components/ui/IndustryStylePrimitives'
import { siteConfig } from '@/content/site'

const brandIconPalette = [
  { bg: '#22d3ee', text: '#1F1D1E' },
  { bg: '#ec4899', text: '#FFFFFF' },
  { bg: '#a3e635', text: '#1F1D1E' },
  { bg: '#fb7185', text: '#FFFFFF' },
  { bg: '#FED41A', text: '#1F1D1E' },
] as const

export default function WhyWorkWithMeSection() {
  return (
    <section className="relative z-40 -mt-10 rounded-t-[40px] bg-[#F9F2E9] pb-24 pt-16 text-[#3E3A3C] shadow-[0_-18px_45px_rgba(5,7,15,0.12)] sm:rounded-t-[56px] sm:pb-28 sm:pt-20">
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
                <span
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl shadow-sm"
                  style={{
                    backgroundColor: brandIconPalette[idx % brandIconPalette.length].bg,
                    color: brandIconPalette[idx % brandIconPalette.length].text,
                  }}
                >
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                </span>
                <h4 className="font-apple mt-4 text-lg font-bold tracking-[-0.02em] text-[#3E3A3C]">
                  {item.title}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-[#716D71] sm:text-[13px]">
                  {item.description}
                </p>
              </CornerBracketCard>
            </Effect>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/about"
            className="font-apple inline-flex items-center gap-2 rounded-full border border-[#E6D9D2] bg-[#F9F2E9] px-6 py-3 text-sm font-semibold text-[#3E3A3C] transition-colors hover:border-[#3E3A3C] hover:bg-[#3E3A3C] hover:text-white"
          >
            <span>About Bachelor Info Tech</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}

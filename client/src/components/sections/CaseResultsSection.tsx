'use client'

import { ArrowRight, TrendingUp } from 'lucide-react'
import { CountingNumber } from '@animate-ui/react/primitives/texts/counting-number'
import { Effect } from '@animate-ui/react/primitives/effects/effect'
import { siteConfig } from '@/content/site'

function AnimatedMetric({ metric }: { metric: string }) {
  if (metric === '+25%') {
    return (
      <>
        +<CountingNumber number={25} inView inViewOnce />%
      </>
    )
  }
  if (metric === 'Top 3') {
    return (
      <>
        Top <CountingNumber number={3} inView inViewOnce />
      </>
    )
  }
  if (metric === '+15%') {
    return (
      <>
        +<CountingNumber number={15} inView inViewOnce />%
      </>
    )
  }
  return <>{metric}</>
}

export default function CaseResultsSection() {
  return (
    <section id="case-results" className="relative z-10 -mt-8 rounded-t-[36px] bg-[#F1F1F1] pb-24 pt-16 sm:rounded-t-[48px] sm:pb-32 sm:pt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Effect inView inViewOnce fade slide={{ direction: 'up', offset: 16 }}>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[#1A3548] sm:text-4xl">
              {siteConfig.caseResults.title}
            </h2>
            <p className="mt-3 text-sm text-[#1A3548]/75 sm:text-base">
              {siteConfig.caseResults.subtitle}
            </p>
          </div>
        </Effect>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {siteConfig.caseResults.items.map((item, idx) => (
            <Effect
              key={item.client}
              inView
              inViewOnce
              fade
              slide={{ direction: 'up', offset: 20 }}
              delay={idx * 0.08}
            >
              <article className="flex h-full flex-col justify-between rounded-2xl border border-[#1A3548]/10 bg-white p-7 shadow-sm">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#91C63A] text-[#0F2230]">
                      <TrendingUp className="h-5 w-5" />
                    </span>
                    <span className="font-heading text-base font-bold text-[#1A3548]">
                      {item.client}
                    </span>
                  </div>

                  <div className="mt-5 font-heading text-3xl font-extrabold tracking-tight text-[#1A3548] sm:text-4xl">
                    <AnimatedMetric metric={item.metric} />{' '}
                    <span className="text-base font-bold text-[#1A3548]/75">{item.unit}</span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#1A3548]/75">
                    {item.detail}
                  </p>
                </div>

                <div className="mt-5 border-t border-[#1A3548]/10 pt-4">
                  <span className="inline-block rounded-lg bg-[#91C63A]/20 px-3 py-1 text-xs font-bold text-[#1A3548]">
                    {item.badge}
                  </span>
                </div>
              </article>
            </Effect>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center gap-3 text-center">
          <a
            href={siteConfig.brand.portfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-[#1A3548]/25 bg-white px-6 py-3 text-sm font-bold text-[#1A3548] transition-colors hover:border-[#1A3548] hover:bg-[#1A3548] hover:text-[#F1F1F1]"
          >
            <span>View Case Studies</span>
            <ArrowRight className="h-4 w-4" />
          </a>
          <p className="text-xs font-medium text-[#1A3548]/65">
            * {siteConfig.caseResults.disclaimer}
          </p>
        </div>
      </div>
    </section>
  )
}

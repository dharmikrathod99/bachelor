'use client'

import { useState } from 'react'
import {
  ArrowRight,
  Award,
  Briefcase,
  Compass,
  Globe,
  Layers,
  LineChart,
  Rocket,
  TrendingUp,
  Wrench,
} from 'lucide-react'
import { CountingNumber } from '@animate-ui/react/primitives/texts/counting-number'
import { Effect } from '@animate-ui/react/primitives/effects/effect'
import { siteConfig } from '@/content/site'

const statIcons = [Award, Briefcase, Globe, Layers]
const stepIcons = [Compass, LineChart, Wrench, Rocket]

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

export default function GrowthImpactSection() {
  const [activeStep, setActiveStep] = useState(0)

  return (
    <section
      aria-label="Track Record, Growth Framework, and Business Outcomes"
      className="relative z-30 -mt-10 overflow-hidden rounded-t-[40px] bg-[#060912] pb-28 pt-16 text-white shadow-[0_-20px_50px_rgba(5,7,15,0.22)] sm:rounded-t-[56px] sm:pb-32 sm:pt-20"
      style={{
        background: `
          radial-gradient(ellipse 65% 30% at 50% 8%, rgba(145, 198, 58, 0.09), transparent 70%),
          radial-gradient(ellipse 60% 30% at 50% 55%, rgba(28, 58, 110, 0.16), transparent 75%),
          linear-gradient(180deg, #080C15 0%, #05070D 50%, #070A12 100%)
        `,
      }}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* 1. Track Record / Stats */}
        <div>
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

        {/* 2. 4-Step Growth Framework */}
        <div id="framework" className="mt-20 border-t border-white/10 pt-20">
          <Effect inView inViewOnce fade slide={{ direction: 'up', offset: 16 }}>
            <div className="mx-auto max-w-2xl text-center">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#91C63A]">
                Process
              </span>
              <h2 className="font-apple mt-3 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
                {siteConfig.framework.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/65 sm:text-base">
                {siteConfig.framework.subtitle}
              </p>
            </div>
          </Effect>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {siteConfig.framework.steps.map((step, index) => {
              const Icon = stepIcons[index] ?? Compass
              const isActive = activeStep === index

              return (
                <Effect
                  key={step.number}
                  inView
                  inViewOnce
                  fade
                  slide={{ direction: 'up', offset: 18 }}
                  delay={index * 0.08}
                >
                  <button
                    type="button"
                    onClick={() => setActiveStep(index)}
                    onMouseEnter={() => setActiveStep(index)}
                    className={`group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[24px] border p-6 text-left transition-all duration-300 ${
                      isActive
                        ? ' -translate-y-1 border-[#91C63A]/60 bg-gradient-to-b from-white/[0.09] to-white/[0.03] shadow-[0_20px_50px_rgba(145,198,58,0.14)]'
                        : 'border-white/10 bg-gradient-to-b from-white/[0.05] to-white/[0.02] hover:-translate-y-0.5 hover:border-white/25'
                    }`}
                  >
                    {/* Subtle active ambient glow */}
                    {isActive && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#91C63A]/15 blur-2xl"
                      />
                    )}

                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-all duration-300 ${
                            isActive
                              ? 'bg-[#91C63A] text-[#0F2230] shadow-[0_8px_20px_rgba(145,198,58,0.35)]'
                              : 'bg-[#0B111C] text-[#91C63A] ring-1 ring-[#91C63A]/35 group-hover:ring-[#91C63A]/70'
                          }`}
                        >
                          <Icon className="h-5 w-5" />
                        </span>

                        <span
                          className={`rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] transition-colors ${
                            isActive
                              ? 'bg-[#91C63A]/20 text-[#91C63A] ring-1 ring-[#91C63A]/40'
                              : 'bg-white/[0.05] text-white/50'
                          }`}
                        >
                          Step {step.number}
                        </span>
                      </div>

                      <h3 className="font-apple mt-5 text-xl font-bold tracking-[-0.02em] text-white">
                        {step.title}
                      </h3>
                      <p className="mt-2.5 text-xs leading-relaxed text-white/65 sm:text-sm">
                        {step.description}
                      </p>
                    </div>

                    {/* Bottom accent progress bar */}
                    <div className="mt-6 h-[2px] w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className={`h-full rounded-full bg-[#91C63A] transition-all duration-500 ${
                          isActive ? 'w-full' : 'w-0 group-hover:w-1/2'
                        }`}
                      />
                    </div>
                  </button>
                </Effect>
              )
            })}
          </div>

          <div className="mt-10 text-center">
            <a
              href={siteConfig.brand.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-apple inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/[0.06] px-6 py-3 text-sm font-semibold text-white transition-all hover:border-[#91C63A] hover:bg-[#91C63A] hover:text-[#0F2230]"
            >
              <span>Book a Strategy Call</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* 3. Selected Business Outcomes */}
        <div id="case-results" className="mt-20 border-t border-white/10 pt-20">
          <Effect inView inViewOnce fade slide={{ direction: 'up', offset: 16 }}>
            <div className="mx-auto max-w-2xl text-center">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#91C63A]">
                Outcomes
              </span>
              <h2 className="font-apple mt-3 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
                {siteConfig.caseResults.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/65 sm:text-base">
                {siteConfig.caseResults.subtitle}
              </p>
            </div>
          </Effect>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {siteConfig.caseResults.items.map((item, idx) => (
              <Effect
                key={item.client}
                inView
                inViewOnce
                fade
                slide={{ direction: 'up', offset: 20 }}
                delay={idx * 0.08}
              >
                <article className="flex h-full flex-col justify-between rounded-[24px] border border-white/10 bg-white/[0.04] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#91C63A]/50 hover:bg-white/[0.07]">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#91C63A] text-[#0F2230]">
                        <TrendingUp className="h-5 w-5" />
                      </span>
                      <span className="font-apple text-base font-bold text-white">
                        {item.client}
                      </span>
                    </div>

                    <div className="font-apple mt-5 text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
                      <AnimatedMetric metric={item.metric} />{' '}
                      <span className="text-base font-semibold text-white/65">{item.unit}</span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-white/65">
                      {item.detail}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-white/10 pt-4">
                    <span className="inline-block rounded-lg bg-[#91C63A]/15 px-3 py-1 text-xs font-bold text-[#91C63A] ring-1 ring-[#91C63A]/25">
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
              className="font-apple inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/[0.06] px-6 py-3 text-sm font-semibold text-white transition-all hover:border-[#91C63A] hover:bg-[#91C63A] hover:text-[#0F2230]"
            >
              <span>View Case Studies</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <p className="text-xs font-medium text-white/45">
              * {siteConfig.caseResults.disclaimer}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

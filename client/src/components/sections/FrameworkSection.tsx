'use client'

import { useState } from 'react'
import { ArrowRight, CheckCircle2, Compass, LineChart, Rocket, Wrench } from 'lucide-react'
import { Effect } from '@animate-ui/react/primitives/effects/effect'
import { siteConfig } from '@/content/site'

const stepIcons = [Compass, LineChart, Wrench, CheckCircle2, Rocket]
const stepColors = [
  { bg: '#22d3ee', text: '#1F1D1E', soft: 'rgba(34,211,238,0.14)' },
  { bg: '#ec4899', text: '#FFFFFF', soft: 'rgba(236,72,153,0.12)' },
  { bg: '#a3e635', text: '#1F1D1E', soft: 'rgba(163,230,53,0.18)' },
  { bg: '#fb7185', text: '#FFFFFF', soft: 'rgba(251,113,133,0.16)' },
  { bg: '#FED41A', text: '#1F1D1E', soft: 'rgba(254,212,26,0.22)' },
] as const

export default function FrameworkSection() {
  const [activeStep, setActiveStep] = useState(0)

  return (
    <section id="framework" className="relative z-10 -mt-8 rounded-t-[36px] bg-[#F9F2E9] pb-24 pt-16 sm:rounded-t-[48px] sm:pb-32 sm:pt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Effect inView inViewOnce fade slide={{ direction: 'up', offset: 16 }}>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[#3E3A3C] sm:text-4xl">
              {siteConfig.framework.title}
            </h2>
            <p className="mt-3 text-sm text-[#3E3A3C]/75 sm:text-base">
              {siteConfig.framework.subtitle}
            </p>
          </div>
        </Effect>

        <div className="relative mt-12">
          <div
            aria-hidden="true"
            className="absolute left-12 right-12 top-7 hidden h-1 rounded-full bg-[#E6D9D2] lg:block"
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {siteConfig.framework.steps.map((step, index) => {
              const Icon = stepIcons[index] ?? Compass
              const color = stepColors[index % stepColors.length]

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
                    className="relative flex h-full w-full flex-col items-center rounded-2xl bg-[#3E3A3C] p-5 text-center shadow-[0_12px_28px_rgba(62,58,60,0.14)] transition-transform hover:-translate-y-1"
                    style={{ borderTop: `4px solid ${color.bg}` }}
                  >
                    <span
                      className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl shadow-sm transition-transform"
                      style={{
                        backgroundColor: color.bg,
                        color: color.text,
                      }}
                    >
                      <Icon className="h-5 w-5" />
                    </span>

                    <span
                      className="mt-4 text-xs font-black uppercase tracking-widest"
                      style={{ color: color.bg }}
                    >
                      Step {step.number}
                    </span>
                    <h3 className="mt-1 font-heading text-lg font-black text-[#F9F2E9]/90">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-xs font-medium leading-relaxed text-[#F9F2E9]/75 sm:text-sm">
                      {step.description}
                    </p>
                  </button>
                </Effect>
              )
            })}
          </div>
        </div>

        <div className="mt-10 text-center">
          <a
            href={siteConfig.brand.calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-[#E6D9D2] bg-[#F9F2E9] px-6 py-3 text-sm font-bold text-[#3E3A3C] transition-colors hover:border-[#3E3A3C] hover:bg-[#3E3A3C] hover:text-[#3E3A3C]"
          >
            <span>Book a Strategy Call</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  )
}

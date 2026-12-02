'use client'

import { useState } from 'react'
import { ArrowRight, Compass, LineChart, Rocket, Wrench } from 'lucide-react'
import { Effect } from '@animate-ui/react/primitives/effects/effect'
import { siteConfig } from '@/content/site'

const stepIcons = [Compass, LineChart, Wrench, Rocket]

export default function FrameworkSection() {
  const [activeStep, setActiveStep] = useState(0)

  return (
    <section id="framework" className="relative z-10 -mt-8 rounded-t-[36px] bg-white pb-24 pt-16 sm:rounded-t-[48px] sm:pb-32 sm:pt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Effect inView inViewOnce fade slide={{ direction: 'up', offset: 16 }}>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[#1A3548] sm:text-4xl">
              {siteConfig.framework.title}
            </h2>
            <p className="mt-3 text-sm text-[#1A3548]/75 sm:text-base">
              {siteConfig.framework.subtitle}
            </p>
          </div>
        </Effect>

        <div className="relative mt-12">
          <div
            aria-hidden="true"
            className="absolute left-12 right-12 top-7 hidden h-0.5 bg-[#91C63A]/45 lg:block"
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
                    className="relative flex h-full w-full flex-col items-center rounded-2xl border border-[#1A3548]/10 bg-[#F1F1F1]/55 p-6 text-center transition-all hover:border-[#91C63A]"
                  >
                    <span
                      className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border-2 transition-colors ${
                        isActive
                          ? 'border-[#91C63A] bg-[#91C63A] text-[#0F2230]'
                          : 'border-[#91C63A]/50 bg-white text-[#1A3548]'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>

                    <span className="mt-4 text-xs font-extrabold uppercase tracking-widest text-[#1A3548]/60">
                      Step {step.number}
                    </span>
                    <h3 className="mt-1 font-heading text-lg font-bold text-[#1A3548]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#1A3548]/75 sm:text-sm">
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
            className="inline-flex items-center gap-2 rounded-xl border border-[#1A3548]/25 bg-white px-6 py-3 text-sm font-bold text-[#1A3548] transition-colors hover:border-[#1A3548] hover:bg-[#1A3548] hover:text-[#F1F1F1]"
          >
            <span>Book a Strategy Call</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  )
}

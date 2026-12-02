'use client'

import Link from 'next/link'
import { ArrowRight, CheckCircle2, Compass, Globe, MapPin, Sparkles } from 'lucide-react'
import { Effect } from '@animate-ui/react/primitives/effects/effect'
import { Shine } from '@animate-ui/react/primitives/effects/shine'
import { siteConfig } from '@/content/site'

const iconMap: Record<string, typeof MapPin> = {
  'local-seo': Compass,
  gbp: MapPin,
  'website-strategy': Globe,
  'ai-search': Sparkles,
}

export default function ServicesBento() {
  return (
    <section id="services" className="relative z-10 -mt-8 rounded-t-[36px] bg-[#F1F1F1] pb-24 pt-16 sm:rounded-t-[48px] sm:pb-32 sm:pt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Effect inView inViewOnce fade slide={{ direction: 'up', offset: 16 }}>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[#1A3548] sm:text-4xl">
              Strategic Services That Drive Results
            </h2>
            <p className="mt-3 text-sm text-[#1A3548]/75 sm:text-base">
              Focused, conversion-engineered systems built to make your business easier to find, trust, and choose.
            </p>
          </div>
        </Effect>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {siteConfig.services.map((service, idx) => {
            const Icon = iconMap[service.id] ?? Compass
            return (
              <Effect
                key={service.id}
                inView
                inViewOnce
                fade
                slide={{ direction: 'up', offset: 20 }}
                delay={idx * 0.08}
              >
                <div className="flex h-full flex-col justify-between rounded-3xl border border-[#1A3548]/10 bg-white p-7 shadow-[0_12px_34px_rgba(15,34,48,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_42px_rgba(15,34,48,0.1)] sm:p-8">
                  <div>
                    <div className="flex items-center gap-3.5">
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#91C63A]/20 text-[#1A3548]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="font-heading text-lg font-bold text-[#1A3548] sm:text-xl">
                        {service.title}
                      </h3>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#1A3548]/80">
                      {service.description}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-[#1A3548]/10 pt-4">
                      {service.outcomes.map((outcome) => (
                        <li
                          key={outcome}
                          className="flex items-start gap-2.5 text-sm text-[#1A3548]/85"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#91C63A]" />
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Shine enableOnHover className="mt-6 w-full">
                    <Link
                      href={`/services#${service.id}`}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#91C63A] px-5 py-3 text-sm font-extrabold text-[#0F2230] transition-transform hover:-translate-y-0.5"
                    >
                      <span>{service.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Shine>
                </div>
              </Effect>
            )
          })}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-xl border border-[#1A3548]/25 bg-white px-6 py-3 text-sm font-bold text-[#1A3548] transition-colors hover:border-[#1A3548] hover:bg-[#1A3548] hover:text-[#F1F1F1]"
          >
            <span>View All Services</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}

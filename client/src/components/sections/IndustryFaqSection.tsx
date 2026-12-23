'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { IndustrySectionHeader } from '@/components/ui/IndustryStylePrimitives'
import { siteConfig } from '@/content/site'

export default function IndustryFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="relative z-40 -mt-10 rounded-t-[40px] bg-white pb-24 pt-16 text-[#09090B] shadow-[0_-18px_45px_rgba(5,7,15,0.08)] sm:rounded-t-[56px] sm:pb-28 sm:pt-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <IndustrySectionHeader
          eyebrowTitle="Industry Questions"
          headline="Industry-Specific Questions"
          subtitle="Focused answers for healthcare clinics, legal practices, CA firms, contractors, and B2B exporters."
        />

        <div className="mt-10 space-y-3">
          {siteConfig.industryFaqs.map((faq, idx) => {
            const isOpen = openIndex === idx
            const panelId = `ind-faq-panel-${idx}`
            const triggerId = `ind-faq-trigger-${idx}`

            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-xl border border-[#111111]/12 bg-[#FAFAFA]/45"
              >
                <h3>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-heading text-sm font-bold text-[#111111] transition-colors hover:bg-[#111111]/[0.03] sm:text-base"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#111111] transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  hidden={!isOpen}
                  className="border-t border-[#111111]/10 bg-white px-5 py-4 text-sm leading-relaxed text-[#111111]/80"
                >
                  {faq.answer}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { siteConfig } from '@/content/site'

export default function IndustryFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="relative z-10 -mt-8 rounded-t-[36px] bg-white pb-24 pt-16 sm:rounded-t-[48px] sm:pb-28 sm:pt-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[#1A3548] sm:text-3xl">
            Industry-Specific Questions
          </h2>
        </div>

        <div className="mt-8 space-y-2.5">
          {siteConfig.industryFaqs.map((faq, idx) => {
            const isOpen = openIndex === idx
            const panelId = `ind-faq-panel-${idx}`
            const triggerId = `ind-faq-trigger-${idx}`

            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-xl border border-[#1A3548]/12 bg-[#F1F1F1]/45"
              >
                <h3>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-heading text-sm font-bold text-[#1A3548] transition-colors hover:bg-[#1A3548]/[0.03] sm:text-base"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#1A3548] transition-transform duration-300 ${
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
                  className="border-t border-[#1A3548]/10 bg-white px-5 py-4 text-sm leading-relaxed text-[#1A3548]/80"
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

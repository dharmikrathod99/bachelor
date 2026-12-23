'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { IndustrySectionHeader } from '@/components/ui/IndustryStylePrimitives'
import { siteConfig } from '@/content/site'

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="relative z-40 -mt-10 rounded-t-[40px] bg-[#F9F2E9] pb-24 pt-16 text-[#3E3A3C] shadow-[0_-18px_45px_rgba(5,7,15,0.08)] sm:rounded-t-[56px] sm:pb-28 sm:pt-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <IndustrySectionHeader
          eyebrowTitle="FAQ"
          headline="Frequently Asked Questions About Our Technology Services"
          subtitle="Clear answers on custom websites, full-stack web applications, AI automation, AI voice calling, CRM development, and starting a project."
        />

        <div className="mt-10 space-y-3">
          {siteConfig.faqs.map((faq, idx) => {
            const isOpen = openIndex === idx
            const panelId = `faq-panel-${idx}`
            const triggerId = `faq-trigger-${idx}`

            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-[#E6D9D2] bg-[#F9F2E9] shadow-sm"
              >
                <h3>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-heading text-base font-bold text-[#3E3A3C] transition-colors hover:bg-[#3E3A3C]/[0.03] sm:text-lg"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#3E3A3C] transition-transform duration-300 ${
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
                  className="border-t border-[#E6D9D2] px-6 py-4 text-sm leading-relaxed text-[#3E3A3C]/80 sm:text-base"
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

'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { siteConfig } from '@/content/site'

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="relative z-10 -mt-8 rounded-t-[36px] bg-[#F1F1F1] pb-24 pt-16 sm:rounded-t-[48px] sm:pb-32 sm:pt-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#1A3548]/70">
            FREQUENTLY ASKED QUESTIONS
          </p>
          <h2 className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-[#1A3548] sm:text-4xl">
            Clear Answers Before We Start
          </h2>
        </div>

        <div className="mt-12 space-y-3">
          {siteConfig.faqs.map((faq, idx) => {
            const isOpen = openIndex === idx
            const panelId = `faq-panel-${idx}`
            const triggerId = `faq-trigger-${idx}`

            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-2xl border border-[#1A3548]/12 bg-white shadow-sm"
              >
                <h3>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-heading text-base font-bold text-[#1A3548] transition-colors hover:bg-[#1A3548]/[0.03] sm:text-lg"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#1A3548] transition-transform duration-300 ${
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
                  className="border-t border-[#1A3548]/10 px-6 py-4 text-sm leading-relaxed text-[#1A3548]/80 sm:text-base"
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

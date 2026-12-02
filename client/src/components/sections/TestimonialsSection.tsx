'use client'

import { useState } from 'react'
import { Quote, Star } from 'lucide-react'
import { Effect } from '@animate-ui/react/primitives/effects/effect'
import { siteConfig } from '@/content/site'

function getInitials(name: string) {
  return name
    .replace(/^(Dr\.|Mr\.|Ms\.)\s*/i, '')
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0] ?? '')
    .join('')
    .toUpperCase()
}

export default function TestimonialsSection() {
  const [page, setPage] = useState(0)
  const items = siteConfig.testimonials
  const visibleItems = [
    items[page % items.length]!,
    items[(page + 1) % items.length]!,
    items[(page + 2) % items.length]!,
  ]

  return (
    <section id="testimonials" className="relative z-10 -mt-8 rounded-t-[36px] bg-[#F1F1F1] pb-24 pt-16 sm:rounded-t-[48px] sm:pb-32 sm:pt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[#1A3548] sm:text-4xl">
            What Clients Say
          </h2>
          <p className="mt-2 text-sm text-[#1A3548]/75 sm:text-base">
            Real feedback from business owners who wanted honest work and measurable calls.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {visibleItems.map((item, idx) => (
            <Effect
              key={`${page}-${item.name}`}
              fade
              slide={{ direction: 'up', offset: 14 }}
              delay={idx * 0.06}
            >
              <blockquote className="flex h-full flex-col justify-between rounded-3xl border border-[#1A3548]/10 bg-white p-7 shadow-[0_10px_30px_rgba(15,34,48,0.06)]">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#91C63A] text-[#0F2230]">
                      <Quote className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="flex items-center gap-0.5 text-[#91C63A]" aria-label="5 out of 5 stars">
                      {Array.from({ length: 5 }).map((_, s) => (
                        <Star key={s} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#1A3548]/85">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <footer className="mt-6 flex items-center gap-3 border-t border-[#1A3548]/10 pt-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1A3548] font-heading text-xs font-extrabold text-[#91C63A]">
                    {getInitials(item.name)}
                  </span>
                  <div>
                    <p className="font-heading text-sm font-bold text-[#1A3548]">{item.name}</p>
                    <p className="text-xs text-[#1A3548]/65">{item.role}</p>
                  </div>
                </footer>
              </blockquote>
            </Effect>
          ))}
        </div>

        {/* Pagination Dots */}
        <div className="mt-8 flex items-center justify-center gap-2">
          {items.map((item, i) => (
            <button
              key={item.name}
              type="button"
              aria-label={`Show testimonial set ${i + 1}`}
              aria-current={i === page ? 'true' : undefined}
              onClick={() => setPage(i)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                i === page ? 'w-8 bg-[#91C63A]' : 'w-2.5 bg-[#1A3548]/25 hover:bg-[#1A3548]/50'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

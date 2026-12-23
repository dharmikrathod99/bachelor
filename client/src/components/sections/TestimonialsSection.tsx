'use client'

import { useState } from 'react'
import { Quote, Star } from 'lucide-react'
import { Effect } from '@animate-ui/react/primitives/effects/effect'
import {
  CornerBracketCard,
  IndustrySectionHeader,
} from '@/components/ui/IndustryStylePrimitives'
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
  if (!items || items.length === 0) return null
  const visibleItems = [
    items[page % items.length]!,
    items[(page + 1) % items.length]!,
    items[(page + 2) % items.length]!,
  ]

  return (
    <section
      id="testimonials"
      className="relative z-40 -mt-10 rounded-t-[40px] bg-[#050506] pb-24 pt-16 text-white shadow-[0_-18px_45px_rgba(5,7,15,0.28)] sm:rounded-t-[56px] sm:pb-28 sm:pt-20"
      style={{
        background: `
          radial-gradient(ellipse 65% 40% at 50% 0%, rgba(47,107,255, 0.08), transparent 70%),
          linear-gradient(180deg, #09090B 0%, #050506 100%)
        `,
      }}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <IndustrySectionHeader
          eyebrowTitle="Client Reviews"
          headline="What Clients Say"
          subtitle="Real feedback from business owners who wanted honest work and measurable calls."
          dark
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {visibleItems.map((item, idx) => (
            <Effect
              key={`${page}-${item.name}`}
              fade
              slide={{ direction: 'up', offset: 14 }}
              delay={idx * 0.06}
            >
              <CornerBracketCard dark className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2F6BFF] text-white">
                      <Quote className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="flex items-center gap-0.5 text-[#2F6BFF]" aria-label="5 out of 5 stars">
                      {Array.from({ length: 5 }).map((_, s) => (
                        <Star key={s} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-white/80">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <footer className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#2F6BFF]/15 font-heading text-xs font-extrabold text-[#2F6BFF] ring-1 ring-[#2F6BFF]/30">
                    {getInitials(item.name)}
                  </span>
                  <div>
                    <p className="font-heading text-sm font-bold text-white">{item.name}</p>
                    <p className="text-xs text-white/60">{item.role}</p>
                  </div>
                </footer>
              </CornerBracketCard>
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
                i === page ? 'w-8 bg-[#2F6BFF]' : 'w-2.5 bg-white/25 hover:bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

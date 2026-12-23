'use client'

import { Star } from 'lucide-react'
import { Effect } from '@animate-ui/react/primitives/effects/effect'

interface PlatformRating {
  id: 'google' | 'clutch' | 'goodfirms'
  rating: string
  filledStars: number
  caption: string
}

const platforms: PlatformRating[] = [
  {
    id: 'google',
    rating: '4.2',
    filledStars: 4,
    caption: 'Based on verified client reviews',
  },
  {
    id: 'clutch',
    rating: '4.8',
    filledStars: 5,
    caption: 'Verified reviews from global businesses',
  },
  {
    id: 'goodfirms',
    rating: '4.4',
    filledStars: 5,
    caption: 'Recognized for quality and delivery',
  },
]

function PlatformLogo({ id }: { id: PlatformRating['id'] }) {
  if (id === 'google') {
    return (
      <div className="font-apple text-[26px] font-medium tracking-[-0.03em] leading-none">
        <span className="text-[#4285F4]">G</span>
        <span className="text-[#EA4335]">o</span>
        <span className="text-[#FBBC05]">o</span>
        <span className="text-[#4285F4]">g</span>
        <span className="text-[#34A853]">l</span>
        <span className="text-[#EA4335]">e</span>
      </div>
    )
  }

  if (id === 'clutch') {
    return (
      <div className="font-apple inline-flex items-center text-[26px] font-bold tracking-[-0.03em] leading-none text-[#17313B]">
        <span>Clut</span>
        <span className="relative inline-flex items-center">
          <span>c</span>
          <span
            aria-hidden="true"
            className="absolute left-[46%] top-[53%] h-[6px] w-[6px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF3D2E]"
          />
        </span>
        <span>h</span>
      </div>
    )
  }

  return (
    <div className="font-apple inline-flex items-center gap-2 text-[22px] font-semibold tracking-[-0.02em] leading-none text-[#2B72FF]">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="h-6 w-6 shrink-0"
      >
        <rect x="2" y="2" width="20" height="20" rx="4" fill="#2B72FF" />
        <path
          d="M7 8H17V10.8H10.2V12.5H15.5V15.2H10.2V18H7V8Z"
          fill="#FFFFFF"
        />
      </svg>
      <span>GoodFirms</span>
    </div>
  )
}

export default function PlatformTrustSection() {
  return (
    <section
      aria-label="Recognized Across Top Platforms"
      className="relative z-40 -mt-10 rounded-t-[40px] bg-white pb-24 pt-16 text-[#09090B] shadow-[0_-18px_45px_rgba(5,7,15,0.16)] sm:rounded-t-[56px] sm:pb-28 sm:pt-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Centered Apple-style Title + Thin Divider Line (matching Our Services & Our Work) */}
        <div className="border-b border-[#111111]/10 pb-5 text-center">
          <h2 className="font-apple text-2xl font-semibold tracking-[-0.03em] text-[#09090B] sm:text-3xl">
            Industry Trust
          </h2>
        </div>

        <Effect inView inViewOnce fade slide={{ direction: 'up', offset: 14 }}>
          <div className="mt-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <h3 className="font-apple text-3xl font-bold leading-[1.15] tracking-[-0.03em] text-[#111827] sm:text-4xl">
              Recognized Across
              <br />
              Top Platforms
            </h3>

            <p className="max-w-md text-sm leading-relaxed text-[#4B5563] sm:text-[15px]">
              Consistently top-rated by the clients we serve and the platforms that evaluate us — our ratings reflect 16+ years of delivering results.
            </p>
          </div>
        </Effect>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {platforms.map((platform, idx) => (
            <Effect
              key={platform.id}
              inView
              inViewOnce
              fade
              slide={{ direction: 'up', offset: 16 }}
              delay={idx * 0.06}
            >
              <div className="group relative border border-[#E5E7EB] bg-white px-7 py-7 transition-colors duration-300 hover:border-[#D1D5DB]">
                {/* 4 Corner Brackets appearing smoothly on hover (matching reference) */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-[1px] -top-[1px] h-3.5 w-3.5 border-l-2 border-t-2 border-[#111827] opacity-0 transition-all duration-300 ease-out group-hover:opacity-100"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-[1px] -top-[1px] h-3.5 w-3.5 border-r-2 border-t-2 border-[#111827] opacity-0 transition-all duration-300 ease-out group-hover:opacity-100"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-[1px] -left-[1px] h-3.5 w-3.5 border-b-2 border-l-2 border-[#111827] opacity-0 transition-all duration-300 ease-out group-hover:opacity-100"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-[1px] -right-[1px] h-3.5 w-3.5 border-b-2 border-r-2 border-[#111827] opacity-0 transition-all duration-300 ease-out group-hover:opacity-100"
                />

                <PlatformLogo id={platform.id} />

                <div className="mt-3.5 flex items-center gap-2">
                  <div className="flex items-center gap-0.5" aria-label={`${platform.rating} out of 5 stars`}>
                    {[0, 1, 2, 3, 4].map((starIdx) => {
                      const filled = starIdx < platform.filledStars
                      return (
                        <Star
                          key={starIdx}
                          className={`h-4 w-4 ${
                            filled
                              ? 'fill-[#F59E0B] text-[#F59E0B]'
                              : 'fill-transparent text-[#F59E0B]'
                          }`}
                        />
                      )
                    })}
                  </div>
                  <span className="font-apple text-sm font-bold text-[#111827]">
                    {platform.rating}
                  </span>
                </div>

                <p className="mt-2.5 text-xs text-[#6B7280] sm:text-[13px]">
                  {platform.caption}
                </p>
              </div>
            </Effect>
          ))}
        </div>
      </div>
    </section>
  )
}

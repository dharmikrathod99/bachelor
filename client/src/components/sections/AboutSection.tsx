'use client'

import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Effect } from '@animate-ui/react/primitives/effects/effect'
import { Magnetic } from '@animate-ui/react/primitives/effects/magnetic'
import { Shine } from '@animate-ui/react/primitives/effects/shine'
import MagicTransform from '@/components/reactbits/MagicTransform'
import { siteConfig } from '@/content/site'

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative z-40 -mt-10 overflow-hidden rounded-t-[40px] border-t border-[#E6D9D2] bg-[#F5E6D9] pb-24 pt-16 text-[#3E3A3C] shadow-[0_-18px_45px_rgba(120,96,86,0.08)] sm:rounded-t-[56px] sm:pb-28 sm:pt-20"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="border-b border-[#E6D9D2] pb-6 text-center">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#716D71]">
            {siteConfig.about.eyebrow}
          </p>
          <h2 className="font-apple mt-2 text-2xl font-semibold tracking-[-0.03em] text-[#3E3A3C] sm:text-4xl">
            {siteConfig.about.title}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#716D71] sm:text-base">
            {siteConfig.about.bio} {siteConfig.about.secondaryBio}
          </p>
        </div>

        {/* Magic Transform Visual Showcase */}
        <Effect inView inViewOnce fade slide={{ direction: 'up', offset: 18 }} className="mt-10">
          <MagicTransform />
        </Effect>

        {/* Concise Agency Narrative & CTAs */}
        <Effect inView inViewOnce fade slide={{ direction: 'up', offset: 16 }} delay={0.1} className="mt-10">
          <div className="mx-auto max-w-4xl text-center">
            <div className="space-y-2.5">
              {siteConfig.about.paragraphs.map((text, idx) => (
                <p
                  key={idx}
                  className={
                    idx === siteConfig.about.paragraphs.length - 1
                      ? 'text-sm font-semibold leading-relaxed text-[#3E3A3C] sm:text-base'
                      : 'text-sm leading-relaxed text-[#716D71] sm:text-[15px]'
                  }
                >
                  {text}
                </p>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href="/about"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#E6D9D2] bg-[#F9F2E9] px-5 py-3 text-sm font-bold text-[#3E3A3C] transition-colors hover:border-[#3E3A3C]"
              >
                <span>Read Full Story</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Magnetic strength={0.2}>
                <Shine enableOnHover>
                  <a
                    href={siteConfig.brand.calendlyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#ec4899] px-5 py-3 text-sm font-black text-[#F9F2E9] shadow-[0_10px_24px_rgba(236,72,153,0.25)] transition-colors hover:bg-[#fb7185]"
                  >
                    <span>Start a Project</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </Shine>
              </Magnetic>
            </div>
          </div>
        </Effect>
      </div>
    </section>
  )
}

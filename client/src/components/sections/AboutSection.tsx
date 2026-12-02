'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Effect } from '@animate-ui/react/primitives/effects/effect'
import { Magnetic } from '@animate-ui/react/primitives/effects/magnetic'
import { Shine } from '@animate-ui/react/primitives/effects/shine'
import { siteConfig } from '@/content/site'

export default function AboutSection() {
  return (
    <section id="about" className="relative z-10 -mt-8 rounded-t-[36px] bg-white pb-24 pt-16 sm:rounded-t-[48px] sm:pb-32 sm:pt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Bio */}
          <Effect inView inViewOnce fade slide={{ direction: 'up', offset: 18 }} className="lg:col-span-7">
            <div>
              <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[#1A3548] sm:text-4xl">
                {siteConfig.about.title}
              </h2>

              <p className="mt-5 text-sm leading-relaxed text-[#1A3548]/85 sm:text-base">
                {siteConfig.about.bio}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#1A3548]/75 sm:text-base">
                {siteConfig.about.secondaryBio}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#1A3548]/25 bg-white px-5 py-3 text-sm font-bold text-[#1A3548] transition-colors hover:border-[#1A3548] hover:bg-[#1A3548] hover:text-[#F1F1F1]"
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
                      className="inline-flex items-center gap-2 rounded-xl bg-[#91C63A] px-5 py-3 text-sm font-extrabold text-[#0F2230]"
                    >
                      <span>Book a Strategy Call</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </Shine>
                </Magnetic>
              </div>
            </div>
          </Effect>

          {/* Right Portrait Image */}
          <Effect inView inViewOnce fade zoom={{ initialScale: 0.96, scale: 1 }} delay={0.12} className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm overflow-hidden rounded-3xl border border-[#1A3548]/12 bg-[#F1F1F1] p-2.5 shadow-lg">
              <div className="relative aspect-[4/4.4] overflow-hidden rounded-2xl bg-[#1A3548]">
                <Image
                  src={siteConfig.about.image}
                  alt={siteConfig.about.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 38vw"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </Effect>
        </div>
      </div>
    </section>
  )
}

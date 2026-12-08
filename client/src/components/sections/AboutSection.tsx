'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Effect } from '@animate-ui/react/primitives/effects/effect'
import { Magnetic } from '@animate-ui/react/primitives/effects/magnetic'
import { Shine } from '@animate-ui/react/primitives/effects/shine'
import AeroShards from '@/components/ui/AeroShards'
import AeroShardsFallback from '@/components/ui/AeroShardsFallback'
import Signature from '@/components/ui/Signature'
import { siteConfig } from '@/content/site'

export default function AboutSection() {
  const [webGpuError, setWebGpuError] = useState(false)

  return (
    <section
      id="about"
      className="relative z-40 -mt-10 overflow-hidden rounded-t-[40px] bg-[#060912] pb-24 pt-16 text-white shadow-[0_-18px_45px_rgba(5,7,15,0.28)] sm:rounded-t-[56px] sm:pb-28 sm:pt-20"
      style={{
        background: `
          radial-gradient(ellipse 65% 40% at 50% 0%, rgba(145, 198, 58, 0.08), transparent 70%),
          linear-gradient(180deg, #090E1A 0%, #05070E 100%)
        `,
      }}
    >
      <div className="pointer-events-none absolute inset-0 z-0 opacity-100" aria-hidden="true">
        {!webGpuError ? (
          <AeroShards
            shardColor="#896ABD"
            accentColor="#A855F7"
            placement="full"
            material="glass"
            markers="plus"
            count={1300}
            depthOfField={0.75}
            vignette={0.3}
            mouseInteraction
            pulseOnClick
            holdToGather
            lightMode={false}
            shardSize={1}
            spread={1}
            twist={1}
            billow={1}
            speed={1}
            scale={1}
            glow={0.35}
            grain={0.06}
            intro
            mouseStrength={0.6}
            parallax={0.5}
            paused={false}
            onError={() => setWebGpuError(true)}
          />
        ) : (
          <AeroShardsFallback shardColor="#896ABD" accentColor="#A855F7" count={420} />
        )}
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="border-b border-white/10 pb-5 text-center">
          <h2 className="font-apple text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl">
            About Ranu Patel
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-white/65 sm:text-[15px]">
            16+ years helping local &amp; global service businesses turn visibility into steady enquiries.
          </p>
        </div>
        <div className="mt-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Bio */}
          <Effect inView inViewOnce fade slide={{ direction: 'up', offset: 18 }} className="lg:col-span-7">
            <div className="space-y-3.5">
              {siteConfig.about.paragraphs.map((text, idx) => {
                const isGoal = idx === siteConfig.about.paragraphs.length - 1
                return (
                  <p
                    key={idx}
                    className={
                      isGoal
                        ? 'pt-1 text-sm font-semibold leading-relaxed text-[#91C63A] sm:text-base'
                        : 'text-sm leading-relaxed text-white/80 sm:text-[15px]'
                    }
                  >
                    {text}
                  </p>
                )
              })}

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/[0.04] px-5 py-3 text-sm font-bold text-white transition-colors hover:border-white/40 hover:bg-white/10"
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

          {/* Right Portrait Image + Signature */}
          <Effect inView inViewOnce fade zoom={{ initialScale: 0.96, scale: 1 }} delay={0.12} className="lg:col-span-5">
            <div className="mx-auto max-w-sm">
              <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-white/[0.04] p-2.5 shadow-[0_24px_60px_rgba(0,0,0,0.6)]">
                <div className="relative aspect-[4/4.4] overflow-hidden rounded-2xl bg-[#0F2230]">
                  <Image
                    src={siteConfig.about.image}
                    alt={siteConfig.about.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 38vw"
                    className="object-cover object-top"
                  />
                </div>
              </div>

              <div className="mt-4 flex justify-center">
                <Signature
                  name="Ranu"
                  subtitle="Ranu Patel • Founder & Local SEO Strategist"
                  inkColor="rgba(255, 255, 255, 0.92)"
                  accentColor="#91C63A"
                />
              </div>
            </div>
          </Effect>
        </div>
      </div>
    </section>
  )
}

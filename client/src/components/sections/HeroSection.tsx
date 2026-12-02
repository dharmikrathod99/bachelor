'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Compass, Globe, MapPin, Sparkles } from 'lucide-react'
import { useReducedMotion } from 'motion/react'
import { Effect } from '@animate-ui/react/primitives/effects/effect'
import { Magnetic } from '@animate-ui/react/primitives/effects/magnetic'
import { Shine } from '@animate-ui/react/primitives/effects/shine'
import TechText from '@/components/reactbits/TechText'
import StrokeText from '@/components/reactbits/StrokeText'
import LiquidSandFog from '@/components/reactbits/LiquidSandFog'
import { siteConfig } from '@/content/site'

const rotatingStrokeLines = [
  'Four services. One goal: more enquiries for your business.',
  'See how a Google search becomes a customer call.',
  'Real businesses. Real growth in calls and bookings.',
  'A simple 4-step path from first visit to steady leads.',
  '16+ years of building websites that bring business.',
  'Ready to turn your website into a lead engine?',
] as const

const quickActions = [
  { label: 'Local SEO', icon: Compass },
  { label: 'GBP Audit', icon: MapPin },
  { label: 'Web Strategy', icon: Globe },
  { label: 'AI Search', icon: Sparkles },
] as const

export default function HeroSection() {
  const [cityQuery, setCityQuery] = useState('')
  const [selectedService, setSelectedService] = useState<string>('Local SEO')
  const [lineIndex, setLineIndex] = useState(0)
  const [idleTechLine, setIdleTechLine] = useState<0 | 1>(0)
  const [hoveredTechLine, setHoveredTechLine] = useState<0 | 1 | null>(null)
  const prefersReducedMotion = useReducedMotion()

  const activeTechLine = hoveredTechLine ?? idleTechLine

  useEffect(() => {
    if (prefersReducedMotion) return undefined
    const timer = setInterval(() => {
      setLineIndex((prev) => (prev + 1) % rotatingStrokeLines.length)
    }, 4400)
    return () => clearInterval(timer)
  }, [prefersReducedMotion])

  useEffect(() => {
    if (prefersReducedMotion || hoveredTechLine !== null) return undefined
    const timer = setInterval(() => {
      setIdleTechLine((prev) => (prev === 0 ? 1 : 0))
    }, 7000)
    return () => clearInterval(timer)
  }, [prefersReducedMotion, hoveredTechLine])

  const auditHref = cityQuery.trim()
    ? `/contact?city=${encodeURIComponent(cityQuery.trim())}&service=${encodeURIComponent(selectedService)}#contact`
    : siteConfig.hero.primaryCta.href

  return (
    <section
      className="relative flex min-h-[700px] flex-col items-center justify-center overflow-hidden pb-28 pt-32 sm:min-h-[760px] sm:pb-36 sm:pt-40"
      style={{
        background: `
          radial-gradient(ellipse 65% 42% at 50% 66%, rgba(145, 198, 58, 0.11), transparent 72%),
          radial-gradient(ellipse 95% 60% at 50% 48%, color-mix(in srgb, #1A3548 22%, transparent), transparent 78%),
          linear-gradient(180deg, #FFFFFF 0%, #FFFFFF 22%, color-mix(in srgb, #1A3548 16%, #FFFFFF) 40%, color-mix(in srgb, #1A3548 52%, #FFFFFF) 58%, #1A3548 78%, #0F2230 100%)
        `,
      }}
    >
      {/* Glowing Liquid Fog + Cursor Sand/Air Turbulence Background */}
      <LiquidSandFog />

      <div className="relative z-10 mx-auto w-full max-w-4xl px-4 text-center sm:px-6">
        {/* Centered Headline (TechText — Text Unchanged) */}
        <h1 className="sr-only">{siteConfig.hero.h1}</h1>
        <div className="font-heading mx-auto max-w-3xl space-y-0.5">
          <div
            className="h-[64px] w-full sm:h-[78px]"
            onMouseEnter={() => setHoveredTechLine(0)}
            onMouseLeave={() => setHoveredTechLine(null)}
          >
            <TechText
              text="Your website should"
              align="center"
              fontWeight={700}
              fontSize={56}
              color="#0F2230"
              accentColor="#91C63A"
              reveal={activeTechLine === 0 ? 'letter' : 'off'}
              selection={activeTechLine === 0}
              sweep={activeTechLine === 0}
              labels={false}
              dashLength={4}
              dashGap={2}
              specks={6}
              intro="none"
              introDuration={2}
              clickKick
              guides={false}
            />
          </div>
          <div
            className="h-[64px] w-full sm:h-[78px]"
            onMouseEnter={() => setHoveredTechLine(1)}
            onMouseLeave={() => setHoveredTechLine(null)}
          >
            <TechText
              text="work as hard as you do."
              align="center"
              fontWeight={700}
              fontSize={56}
              color="#0F2230"
              accentColor="#91C63A"
              reveal={activeTechLine === 1 ? 'letter' : 'off'}
              selection={activeTechLine === 1}
              sweep={activeTechLine === 1}
              labels={false}
              dashLength={4}
              dashGap={2}
              specks={6}
              intro="none"
              introDuration={2}
              clickKick
              guides={false}
            />
          </div>
        </div>

        {/* Centered Rotating StrokeText (Clean Professional Navy Typography) */}
        <div className="mx-auto mt-3 flex min-h-[40px] max-w-2xl items-center justify-center">
          <StrokeText
            key={lineIndex}
            text={rotatingStrokeLines[lineIndex]}
            strokeColor="#1A3548"
            fillColor="#0F2230"
            strokeStyle="solid"
            strokeWidth={0.65}
            drawDuration={1.15}
            fillDelay={0.12}
            stagger={0.02}
            ease="power2.out"
            trigger="mount"
            fillMode="wipe"
            wipeFrom="left"
            fontSize={21}
            fontWeight={500}
            letterSpacing={-0.2}
            hoverRedraw={true}
          />
        </div>

        {/* Centered Floating White Command / Audit Card */}
        <Effect fade slide={{ direction: 'up', offset: 18 }} delay={0.3}>
          <div className="mx-auto mt-8 max-w-3xl rounded-[28px] border border-[#1A3548]/12 bg-white p-5 text-left shadow-[0_28px_70px_rgba(15,34,48,0.28)] transition-shadow focus-within:border-[#1A3548]/30 focus-within:ring-2 focus-within:ring-[#1A3548]/15 sm:p-6">
            <label htmlFor="hero-city-input" className="sr-only">
              Where is your business? Enter city or area
            </label>
            <input
              id="hero-city-input"
              type="text"
              value={cityQuery}
              onChange={(e) => setCityQuery(e.target.value)}
              placeholder="Where is your business? (City or area, e.g. Ahmedabad, Austin)"
              className="w-full bg-transparent pb-5 pt-1 text-base font-medium text-[#0F2230] placeholder:text-[#1A3548]/45 outline-none focus:outline-none focus-visible:outline-none"
            />

            {/* Bottom Action Bar Inside White Card */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex flex-wrap items-center gap-2">
                {quickActions.map((action) => {
                  const Icon = action.icon
                  const isSelected = selectedService === action.label
                  return (
                    <button
                      key={action.label}
                      type="button"
                      onClick={() => setSelectedService(action.label)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                        isSelected
                          ? 'border-[#91C63A] bg-[#91C63A]/25 text-[#0F2230]'
                          : 'border-[#1A3548]/12 bg-[#F1F1F1]/75 text-[#1A3548]/80 hover:border-[#1A3548]/30 hover:text-[#0F2230]'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 text-[#1A3548]" />
                      <span>{action.label}</span>
                    </button>
                  )
                })}
              </div>

              <Magnetic strength={0.18}>
                <Shine enableOnHover>
                  {cityQuery.trim() ? (
                    <Link
                      href={auditHref}
                      aria-label={siteConfig.hero.primaryCta.label}
                      title={siteConfig.hero.primaryCta.label}
                      className="inline-flex h-11 items-center gap-2 rounded-full bg-[#91C63A] px-5 text-xs font-extrabold text-[#0F2230] shadow-[0_8px_22px_rgba(145,198,58,0.35)] transition-transform hover:-translate-y-0.5 sm:text-sm"
                    >
                      <span>{siteConfig.hero.primaryCta.label}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  ) : (
                    <a
                      href={siteConfig.hero.primaryCta.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={siteConfig.hero.primaryCta.label}
                      title={siteConfig.hero.primaryCta.label}
                      className="inline-flex h-11 items-center gap-2 rounded-full bg-[#91C63A] px-5 text-xs font-extrabold text-[#0F2230] shadow-[0_8px_22px_rgba(145,198,58,0.35)] transition-transform hover:-translate-y-0.5 sm:text-sm"
                    >
                      <span>{siteConfig.hero.primaryCta.label}</span>
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  )}
                </Shine>
              </Magnetic>
            </div>
          </div>
        </Effect>

        {/* Credential Line Below Card */}
        <Effect fade slide={{ direction: 'up', offset: 10 }} delay={0.45}>
          <p className="mt-7 text-xs font-medium text-[#F1F1F1]/80 sm:text-sm">
            {siteConfig.hero.chips.join(' • ')}
          </p>
        </Effect>
      </div>
    </section>
  )
}

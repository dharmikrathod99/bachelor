'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { CornerBracketCard } from '@/components/ui/IndustryStylePrimitives'
import FoldText from '@/components/ui/FoldText'
import LaserFlow from '@/components/ui/LaserFlow'
import { siteConfig } from '@/content/site'

const fitHighlights = [
  { label: 'High-Intent Leads', desc: 'Built for businesses that value phone calls & booked jobs over vanity clicks.' },
  { label: 'Local & Global Reach', desc: 'Serving clinics, consultants, B2B firms & local brands across India & worldwide.' },
  { label: 'Direct Execution', desc: 'Work directly with Ranu Patel—no junior handoffs or cookie-cutter templates.' },
  { label: 'Measurable ROI', desc: 'Clear GA4, call tracking & Google Maps visibility metrics every month.' },
] as const

export default function IndustriesSection() {
  const cardRef = useRef<HTMLDivElement>(null)

  return (
    <section
      id="industries"
      className="relative z-40 -mt-10 overflow-hidden rounded-t-[40px] bg-[#060912] pb-24 pt-16 text-white shadow-[0_-18px_45px_rgba(5,7,15,0.28)] sm:rounded-t-[56px] sm:pb-28 sm:pt-20"
      style={{
        background: `
          radial-gradient(ellipse 65% 40% at 50% 0%, rgba(145, 198, 58, 0.08), transparent 70%),
          linear-gradient(180deg, #090E1A 0%, #05070E 100%)
        `,
      }}
    >
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <LaserFlow
          surfaceRef={cardRef}
          beamPosition={0.5}
          color="#91C63A"
          intensity={1.8}
          flare={1.5}
          spread={1.5}
          spill={1}
          fog={0.2}
          dust={1.6}
          theme="dark"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Top Eyebrow Header with dark frosted pill so the laser beam never washes out text */}
        <div className="border-b border-white/10 pb-5 text-center">
          <h2 className="font-apple inline-block rounded-full border border-white/12 bg-[#060912]/80 px-6 py-1.5 text-2xl font-semibold tracking-[-0.03em] text-white backdrop-blur-md sm:text-3xl">
            Best Fit Clients
          </h2>
        </div>

        {/* Flanking Editorial Content + Open Center Channel for Laser Beam */}
        <div className="mt-12 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-6">
          <div className="rounded-2xl border border-white/10 bg-[#060912]/65 p-6 backdrop-blur-md lg:col-span-5">
            <h3 className="font-apple text-3xl font-bold leading-[1.15] tracking-[-0.03em] text-white sm:text-4xl">
              Who I Work Best With
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-[15px]">
              Service businesses, clinics, professionals, and growth-focused teams looking for steady inbound leads.
            </p>
            <Link
              href="#contact"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#91C63A] px-4 py-2.5 text-xs font-extrabold text-[#0F2230] transition-transform hover:-translate-y-0.5 sm:text-sm"
            >
              <span>Check If We&apos;re a Fit</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Center open lane for the vertical LaserFlow beam */}
          <div className="hidden h-44 lg:col-span-2 lg:block" aria-hidden="true" />

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-5">
            {fitHighlights.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-white/10 bg-[#060912]/70 p-3.5 backdrop-blur-md"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#91C63A]" />
                  <p className="text-xs font-bold text-white">{item.label}</p>
                </div>
                <p className="mt-1.5 text-[11px] leading-relaxed text-white/65">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Target Surface Card where the LaserFlow beam lands and spills */}
        <div
          ref={cardRef}
          className="relative z-10 mt-14 rounded-2xl border border-white/15 bg-[#0b0b0d]/95 p-5 shadow-[0_24px_70px_rgba(0,0,0,0.65)] sm:mt-16 sm:p-8"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.industries.map((industry) => (
              <CornerBracketCard key={industry} dark className="py-5">
                <FoldText
                  text={industry}
                  foldStyle="paper"
                  splitBy="char"
                  hinge="top"
                  trigger="scroll"
                  foldAngle={92}
                  duration={0.65}
                  stagger={0.035}
                  staggerFrom="start"
                  ease="power3.out"
                  hoverRefold
                  refoldRadius={110}
                  refoldAngle={40}
                  perspective={700}
                  creaseShading={0.55}
                  fontSize="0.9375rem"
                  fontWeight={700}
                  color="#FFFFFF"
                  className="font-apple"
                />
              </CornerBracketCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

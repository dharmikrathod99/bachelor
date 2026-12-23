'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { CornerBracketCard } from '@/components/ui/IndustryStylePrimitives'
import FoldText from '@/components/ui/FoldText'
import { siteConfig } from '@/content/site'

export default function IndustriesSection() {
  const cardRef = useRef<HTMLDivElement>(null)

  return (
    <section
      id="industries"
      className="relative z-40 -mt-10 overflow-hidden rounded-t-[40px] border-t border-[#E6D9D2] bg-[#F9F2E9] pb-24 pt-16 text-[#3E3A3C] shadow-[0_-18px_45px_rgba(120,96,86,0.08)] sm:rounded-t-[56px] sm:pb-28 sm:pt-20"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="border-b border-[#E6D9D2] pb-5 text-center">
          <h2 className="font-apple inline-block rounded-full border border-[#E6D9D2] bg-white px-6 py-1.5 text-2xl font-semibold tracking-[-0.03em] text-[#3E3A3C] sm:text-3xl">
            {siteConfig.bestFit.title}
          </h2>
        </div>

        {/* Great Fit vs Not the Best Fit */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-6">
          <div
            className="rounded-3xl bg-[#3E3A3C] p-6 shadow-[0_18px_40px_rgba(62,58,60,0.16)] lg:col-span-5"
            style={{ borderTop: '5px solid #a3e635' }}
          >
            <h3 className="font-apple text-2xl font-black tracking-[-0.02em] text-[#F9F2E9]/90 sm:text-3xl">
              Great Fit
            </h3>
            <ul className="mt-4 space-y-3">
              {siteConfig.bestFit.greatFit.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm font-medium leading-relaxed text-[#F9F2E9]/80">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#a3e635]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link
              href="#contact"
              className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#a3e635] px-5 py-2.5 text-xs font-black text-[#3E3A3C] shadow-sm transition-transform hover:-translate-y-0.5 sm:text-sm"
            >
              <span>Start a Project</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="hidden h-44 lg:col-span-2 lg:block" aria-hidden="true" />

          <div
            className="rounded-3xl bg-[#3E3A3C] p-6 shadow-[0_18px_40px_rgba(62,58,60,0.16)] lg:col-span-5"
            style={{ borderTop: '5px solid #fb7185' }}
          >
            <h3 className="font-apple text-2xl font-black tracking-[-0.02em] text-[#F9F2E9]/90 sm:text-3xl">
              Not the Best Fit
            </h3>
            <ul className="mt-4 space-y-3">
              {siteConfig.bestFit.notBestFit.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm font-medium leading-relaxed text-[#F9F2E9]/80">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#fb7185]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          ref={cardRef}
          className="relative z-10 mt-14 rounded-2xl border border-[#E6D9D2] bg-white p-5 shadow-[0_18px_50px_rgba(120,96,86,0.08)] sm:mt-16 sm:p-8"
        >
          <div className="mb-6 text-center">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#716D71]">
              {siteConfig.expertise.eyebrow}
            </p>
            <h3 className="font-apple mt-2 text-2xl font-bold tracking-[-0.02em] text-[#3E3A3C] sm:text-3xl">
              {siteConfig.expertise.title}
            </h3>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-[#716D71]">
              {siteConfig.expertise.subtitle}
            </p>
          </div>

          <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {siteConfig.expertise.items.map((cap) => (
              <CornerBracketCard key={cap.title} className="py-5">
                <h4 className="font-apple text-base font-bold text-[#3E3A3C]">{cap.title}</h4>
                <p className="mt-1.5 text-xs leading-relaxed text-[#716D71] sm:text-[13px]">
                  {cap.description}
                </p>
              </CornerBracketCard>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.industries.map((industry) => (
              <CornerBracketCard key={industry} className="py-5">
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
                  color="#3E3A3C"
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

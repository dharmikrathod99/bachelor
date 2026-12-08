'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CheckCircle2, Globe, MapPin, MessageSquarePlus, Search, ShieldCheck } from 'lucide-react'
import { IndustrySectionHeader } from '@/components/ui/IndustryStylePrimitives'
import { siteConfig } from '@/content/site'

gsap.registerPlugin(ScrollTrigger)

const nodeIcons = [Search, MapPin, Globe, ShieldCheck, MessageSquarePlus]

export default function CustomerJourney() {
  const sectionRef = useRef<HTMLElement>(null)
  const lineFillRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [showToast, setShowToast] = useState(false)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      setActiveIndex(siteConfig.journey.nodes.length - 1)
      setShowToast(true)
      return
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 72%',
        end: 'bottom 75%',
        scrub: 0.35,
        onUpdate: (self) => {
          const p = self.progress
          if (lineFillRef.current) {
            lineFillRef.current.style.transform = `scaleX(${p})`
          }
          const idx = Math.min(
            siteConfig.journey.nodes.length - 1,
            Math.floor(p * siteConfig.journey.nodes.length)
          )
          setActiveIndex(idx)
          setShowToast(p > 0.72)
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="customer-journey"
      className="relative z-40 -mt-10 rounded-t-[40px] bg-white pb-24 pt-16 text-[#0F2230] shadow-[0_-18px_45px_rgba(5,7,15,0.08)] sm:rounded-t-[56px] sm:pb-28 sm:pt-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <IndustrySectionHeader
          eyebrowTitle="Customer Journey"
          headline={siteConfig.journey.title}
          subtitle={siteConfig.journey.subtitle}
        />

        {/* 5-Node Animated Path */}
        <div className="relative mt-12">
          {/* Connector track aligned to the exact vertical center of the 56px icon (p-6 = 24px + 28px = 52px) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[10%] right-[10%] top-[51px] z-0 hidden h-[3px] overflow-hidden rounded-full bg-[#E2E8F0] lg:block"
          >
            <div
              ref={lineFillRef}
              className="h-full w-full origin-left rounded-full bg-[#91C63A] transition-transform duration-150"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {siteConfig.journey.nodes.map((node, index) => {
              const Icon = nodeIcons[index] ?? Search
              const isLit = index <= activeIndex

              return (
                <div
                  key={node.step}
                  className={`relative z-10 flex h-full flex-col items-center rounded-3xl border bg-white p-6 text-center transition-all duration-500 ${
                    isLit
                      ? 'border-[#91C63A] shadow-[0_14px_34px_rgba(145,198,58,0.16)]'
                      : 'border-[#E2E8F0] shadow-[0_4px_16px_rgba(15,34,48,0.04)]'
                  }`}
                >
                  <span
                    className={`relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl transition-colors duration-500 ${
                      isLit
                        ? 'bg-[#91C63A] text-[#0F2230] shadow-[0_6px_16px_rgba(145,198,58,0.3)]'
                        : 'bg-[#F1F5F9] text-[#64748B]'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>

                  <span
                    className={`mt-4 text-[11px] font-extrabold uppercase tracking-widest transition-colors duration-300 ${
                      isLit ? 'text-[#6B9922]' : 'text-[#64748B]'
                    }`}
                  >
                    Step {node.step}
                  </span>
                  <h3 className="mt-1.5 font-heading text-[15px] font-bold leading-snug text-[#1A3548]">
                    {node.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#475569]">
                    {node.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Final-Node Toast Notification */}
        <div className="mt-8 flex justify-center">
          <div
            role="status"
            aria-live="polite"
            className={`inline-flex items-center gap-3 rounded-2xl border px-5 py-3.5 transition-all duration-500 ${
              showToast
                ? 'translate-y-0 border-[#91C63A] bg-[#0F2230] text-[#F1F1F1] opacity-100 shadow-xl'
                : 'translate-y-2 border-[#1A3548]/15 bg-white text-[#1A3548]/60 opacity-60'
            }`}
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#91C63A] text-[#0F2230]">
              <CheckCircle2 className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#91C63A]">
                {siteConfig.journey.toastTitle}
              </p>
              <p className="text-xs opacity-85">{siteConfig.journey.toastBody}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CheckCircle2, Globe, MapPin, MessageSquarePlus, Search, ShieldCheck, UserCheck } from 'lucide-react'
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
        start: 'top 68%',
        end: 'bottom 60%',
        scrub: 0.4,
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
          setShowToast(p > 0.78)
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="customer-journey"
      className="relative z-10 -mt-8 rounded-t-[36px] bg-[#F1F1F1] pb-24 pt-16 text-[#1A3548] sm:rounded-t-[48px] sm:pb-32 sm:pt-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#1A3548]/12 bg-white px-4 py-1.5 text-xs font-bold text-[#1A3548] shadow-sm">
            <UserCheck className="h-3.5 w-3.5 text-[#1A3548]" />
            <span>Follow a Real Buyer&apos;s Decision Journey</span>
          </div>
          <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[#1A3548] sm:text-4xl">
            {siteConfig.journey.title}
          </h2>
          <p className="mt-3 text-sm text-[#1A3548]/75 sm:text-base">
            {siteConfig.journey.subtitle}
          </p>
        </div>

        {/* 5-Node Animated Path */}
        <div className="relative mt-12">
          <div
            aria-hidden="true"
            className="absolute left-10 right-10 top-7 hidden h-1 overflow-hidden rounded-full bg-[#1A3548]/15 lg:block"
          >
            <div
              ref={lineFillRef}
              className="h-full w-full origin-left bg-[#91C63A] transition-transform duration-150"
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
                  className={`relative flex flex-col items-center rounded-3xl border p-6 text-center transition-all duration-500 ${
                    isLit
                      ? 'border-[#91C63A] bg-white shadow-[0_14px_34px_rgba(145,198,58,0.18)]'
                      : 'border-[#1A3548]/10 bg-white/75 opacity-75'
                  }`}
                >
                  <span
                    className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl transition-colors duration-500 ${
                      isLit
                        ? 'bg-[#91C63A] text-[#0F2230]'
                        : 'bg-[#1A3548]/10 text-[#1A3548]/60'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>

                  <span className="mt-4 text-[11px] font-extrabold uppercase tracking-widest text-[#1A3548]/60">
                    Step {node.step}
                  </span>
                  <h3 className="mt-1 font-heading text-base font-bold text-[#1A3548]">
                    {node.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#1A3548]/75">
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

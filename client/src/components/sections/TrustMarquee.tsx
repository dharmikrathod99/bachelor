'use client'

import {
  BarChart3,
  Globe,
  Layout,
  MapPin,
  MousePointerClick,
  PhoneCall,
  Search,
  ShoppingBag,
} from 'lucide-react'
import { siteConfig } from '@/content/site'

const toolIcons = [
  BarChart3,
  Search,
  MapPin,
  Layout,
  MousePointerClick,
  PhoneCall,
  Globe,
  ShoppingBag,
]

export default function TrustMarquee() {
  const items = [...siteConfig.trustStrip, ...siteConfig.trustStrip]

  return (
    <section
      aria-label="Tools and Certifications"
      className="relative z-40 -mt-10 overflow-hidden rounded-t-[40px] bg-white pb-20 pt-14 shadow-[0_-18px_45px_rgba(15,34,48,0.07)] sm:rounded-t-[56px] sm:pb-24 sm:pt-16"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="font-mono text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1A3548]/55">
          Trusted Tools &amp; Platforms Used Across Client Campaigns
        </p>

        {/* Smooth Edge-Faded Infinite Marquee */}
        <div className="relative mt-8 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent sm:w-24"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent sm:w-24"
          />

          <div className="animate-marquee flex items-center gap-4 py-2">
            {items.map((item, idx) => {
              const Icon = toolIcons[idx % toolIcons.length] ?? BarChart3
              return (
                <div
                  key={`${item}-${idx}`}
                  className="flex shrink-0 items-center gap-3 rounded-2xl border border-[#1A3548]/10 bg-[#F7F9FA] px-5 py-3.5 shadow-[0_4px_16px_rgba(15,34,48,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#91C63A] hover:bg-white hover:shadow-[0_10px_24px_rgba(15,34,48,0.08)]"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0F2230] text-[#91C63A]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="font-apple whitespace-nowrap text-sm font-semibold tracking-[-0.01em] text-[#0F2230]">
                    {item}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

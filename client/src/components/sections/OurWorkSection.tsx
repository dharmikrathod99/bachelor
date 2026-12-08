'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Effect } from '@animate-ui/react/primitives/effects/effect'

export interface WorkItem {
  number: string
  title: string
  images: string[]
  href: string
}

export const workItems: WorkItem[] =
[
  {
    number: '01',
    title: 'WordCamp & Community',
    images: [
      '/narayan images/WhatsApp Image 2026-11-22 at 8.35.02 PM.jpeg',
      '/narayan images/WhatsApp Image 2026-11-22 at 8.35.11 PM (1).jpeg',
      '/narayan images/WhatsApp Image 2026-11-22 at 8.35.11 PM (2).jpeg',
    ],
    href: '/services#local-seo',
  },
  {
    number: '02',
    title: 'Client Collaborations',
    images: [
      '/narayan images/WhatsApp Image 2026-11-22 at 8.35.11 PM (3).jpeg',
      '/narayan images/WhatsApp Image 2026-11-22 at 8.35.12 PM.jpeg',
      '/narayan images/WhatsApp Image 2026-11-22 at 8.35.14 PM.jpeg',
    ],
    href: '/services#website-strategy',
  },
  {
    number: '03',
    title: 'Global Connections',
    images: [
      '/narayan images/WhatsApp Image 2026-11-22 at 8.35.14 PM (1).jpeg',
      '/narayan images/WhatsApp Image 2026-11-23 at 11.13.20 AM.jpeg',
      '/narayan images/WhatsApp Image 2026-11-23 at 11.13.20 AM (2).jpeg',
    ],
    href: '/services#ai-search',
  },
  {
    number: '04',
    title: 'Speaking & Events',
    images: [
      '/narayan images/WhatsApp Image 2026-11-23 at 11.13.20 AM (3).jpeg',
      '/narayan images/WhatsApp Image 2026-11-23 at 11.13.21 AM (1).jpeg',
      '/narayan images/WhatsApp Image 2026-11-22 at 8.35.11 PM.jpeg',
    ],
    href: '/services#gbp',
  },
  {
    number: '05',
    title: 'Live Workshops',
    images: [
      '/narayan images/WhatsApp Image 2026-11-23 at 11.13.21 AM.jpeg',
      '/narayan images/WhatsApp Image 2026-11-22 at 8.35.13 PM.jpeg',
    ],
    href: '/services#website-strategy',
  },
  {
    number: '06',
    title: 'Industry Leaders',
    images: [
      '/narayan images/WhatsApp Image 2026-11-22 at 8.35.12 PM (1).jpeg',
      '/narayan images/WhatsApp Image 2026-11-23 at 11.13.20 AM (4).jpeg',
      '/narayan images/WhatsApp Image 2026-11-23 at 11.13.20 AM (5).jpeg',
    ],
    href: '/services',
  },
]

function WorkPhotoCard({ item, index }: { item: WorkItem; index: number }) {
  const [activeImg, setActiveImg] = useState(0)
  const [hovered, setHovered] = useState(false)

  useEffect(() => {
    if (hovered || item.images.length <= 1) return undefined
    const timer = setInterval(() => {
      setActiveImg((prev) => (prev + 1) % item.images.length)
    }, 4200 + index * 350)
    return () => clearInterval(timer)
  }, [hovered, item.images.length, index])

  return (
    <Effect inView inViewOnce fade slide={{ direction: 'up', offset: 18 }} delay={index * 0.06}>
      <Link
        href={item.href}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="group block w-full"
      >
        <div className="relative aspect-square w-full overflow-hidden rounded-[24px] bg-[#F3F5F7] shadow-[0_14px_38px_rgba(15,34,48,0.08)] ring-1 ring-[#1A3548]/8 transition-all duration-500 ease-out group-hover:-translate-y-1.5 group-hover:shadow-[0_24px_56px_rgba(15,34,48,0.16)] group-hover:ring-[#91C63A]/60">
          {item.images.map((src, imgIdx) => {
            const isActive = imgIdx === activeImg
            return (
              <img
                key={src}
                src={encodeURI(src)}
                alt={`${item.title} ${imgIdx + 1}`}
                loading="lazy"
                className={`absolute inset-0 h-full w-full object-cover object-[50%_22%] transition-all duration-700 ease-out ${
                  isActive
                    ? 'scale-100 opacity-100 group-hover:scale-[1.04]'
                    : 'pointer-events-none scale-100 opacity-0'
                }`}
              />
            )
          })}

          {/* Subtle top-right slide indicator dots */}
          {item.images.length > 1 && (
            <div className="pointer-events-none absolute right-3.5 top-3.5 z-10 flex items-center gap-1 rounded-full bg-black/30 px-2.5 py-1 backdrop-blur-md">
              {item.images.map((_, dotIdx) => (
                <span
                  key={dotIdx}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    dotIdx === activeImg ? 'w-4 bg-white' : 'w-1.5 bg-white/50'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </Link>
    </Effect>
  )
}

export default function OurWorkSection() {
  return (
    <section
      id="our-work"
      className="relative z-30 -mt-10 overflow-hidden rounded-t-[40px] bg-white pb-28 pt-14 text-[#0F2230] shadow-[0_-20px_50px_rgba(5,7,15,0.28)] sm:rounded-t-[56px] sm:pb-36 sm:pt-16"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Centered Apple-style Header + Thin Divider Line */}
        <div className="border-b border-[#1A3548]/10 pb-5 text-center">
          <h2 className="font-apple text-2xl font-semibold tracking-[-0.03em] text-[#0F2230] sm:text-3xl">
            Our Work
          </h2>
        </div>

        {/* Uniform Balanced 3x2 Grid */}
        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {workItems.map((item, idx) => (
            <WorkPhotoCard key={item.number} item={item} index={idx} />
          ))}
        </div>
      </div>
    </section>
  )
}

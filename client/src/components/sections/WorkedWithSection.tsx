'use client'

import { Effect } from '@animate-ui/react/primitives/effects/effect'
import FlexCarousel, { type FlexCarouselItem } from '@/components/reactbits/FlexCarousel'
import { siteConfig } from '@/content/site'

const INDUSTRY_IMAGES = [
  '/images/industry-startups-bunny.jpg',
  '/images/industry-ecommerce-bunny.jpg',
  '/images/industry-services-bunny.jpg',
  '/images/industry-education-bunny.jpg',
  '/images/industry-healthcare-bunny.jpg',
  '/images/industry-realestate-bunny.jpg',
  '/images/industry-smb-bunny.jpg',
]

const CAROUSEL_ITEMS: FlexCarouselItem[] = siteConfig.workedWith.cards.map((card, idx) => ({
  src: INDUSTRY_IMAGES[idx % INDUSTRY_IMAGES.length],
  alt: `${card.title} — 3D animated bunny mascot illustrating ${card.subtitle}`,
  title: card.title,
  subtitle: card.subtitle,
}))

export default function WorkedWithSection() {
  return (
    <section
      aria-label="Industries Served"
      className="relative z-40 -mt-10 rounded-t-[40px] bg-[#F9F2E9] pb-20 pt-16 text-[#3E3A3C] shadow-[0_-18px_45px_rgba(5,7,15,0.08)] sm:rounded-t-[56px] sm:pb-24 sm:pt-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="border-b border-[#E6D9D2] pb-5 text-center">
          <h2 className="font-apple text-2xl font-semibold tracking-[-0.03em] text-[#3E3A3C] sm:text-3xl">
            Industries Served
          </h2>
        </div>

        <Effect inView inViewOnce fade slide={{ direction: 'up', offset: 14 }}>
          <div className="mt-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <h3 className="font-apple max-w-xl text-3xl font-bold leading-[1.15] tracking-[-0.03em] text-[#3E3A3C] sm:text-4xl">
              {siteConfig.workedWith.title}
            </h3>

            <p className="max-w-md text-sm leading-relaxed text-[#716D71] sm:text-[15px]">
              {siteConfig.workedWith.subtitle}
            </p>
          </div>
        </Effect>
      </div>

      {/* Full-Width FlexCarousel with 3D Bunny Industry Posters */}
      <div className="relative mt-8 h-[520px] w-full sm:h-[580px]">
        <FlexCarousel
          items={CAROUSEL_ITEMS}
          preset="liquid"
          intro="rise"
          cardHeight={0.5}
          gap={12}
          radius={18}
          fit="portrait"
          lensWidth={0.74}
          lensHeight={1.18}
          tilt={62}
          roundness={1}
          bend={0.34}
          reach={0.38}
          curl="twist"
          dispersion={0.45}
          liquid={0}
          followCursor={false}
          squeeze={0.2}
          focusOnClick
          autoplay
          interval={3.2}
          captions
          captureWheel
        />
      </div>
    </section>
  )
}

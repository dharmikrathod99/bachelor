'use client'

import Link from 'next/link'
import { Effect } from '@animate-ui/react/primitives/effects/effect'
import CurvedProjectGallery from '@/components/reactbits/CurvedProjectGallery'
import { galleryProjects } from '@/content/gallery'
import { siteConfig } from '@/content/site'

export default function ServicesBento() {
  return (
    <section
      id="services"
      className="relative z-20 -mt-12 overflow-hidden rounded-t-[40px] border-t border-white/10 pb-24 pt-12 text-white sm:rounded-t-[56px] sm:pb-28 sm:pt-14"
      style={{
        background: `
          radial-gradient(ellipse 72% 45% at 50% 22%, rgba(28, 58, 110, 0.34), transparent 72%),
          radial-gradient(ellipse 50% 35% at 75% 32%, rgba(34, 145, 185, 0.08), transparent 70%),
          linear-gradient(180deg, #080C17 0%, #05070E 55%, #060913 100%)
        `,
      }}
    >
      {/* Top Centered Header */}
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="border-b border-white/10 pb-5 text-center">
          <h2 className="font-apple text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl">
            Our Services
          </h2>
        </div>
      </div>

      {/* Upper-Middle 3D Curved Cylindrical Gallery */}
      <div className="mt-6 w-full sm:mt-8">
        <CurvedProjectGallery projects={galleryProjects} />
      </div>

      {/* Bottom Editorial Statement */}
      <div className="mx-auto mt-10 max-w-7xl px-5 sm:mt-12 sm:px-8">
        <Effect inView inViewOnce fade slide={{ direction: 'up', offset: 14 }}>
          <div className="max-w-3xl border-t border-white/10 pt-8">
            <h2 className="font-apple text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl lg:text-[46px] lg:leading-[1.08]">
              We build digital experiences{' '}
              <span className="text-white/45">that move brands forward.</span>
            </h2>
          </div>
        </Effect>
      </div>

      {/* Screen-reader / SEO fallback list */}
      <ul className="sr-only">
        {siteConfig.services.map((service) => (
          <li key={service.id}>
            <Link href={`/services#${service.id}`}>{service.title}</Link>: {service.description}
          </li>
        ))}
      </ul>
    </section>
  )
}

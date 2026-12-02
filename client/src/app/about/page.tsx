import type { Metadata } from 'next'
import AboutSection from '@/components/sections/AboutSection'
import FrameworkSection from '@/components/sections/FrameworkSection'
import ContactSection from '@/components/sections/ContactSection'

export const metadata: Metadata = {
  title: 'About Ranu Patel',
  description:
    '16+ years of hands-on experience in Local SEO, Website Strategy, and Google Business Profile consulting for service businesses in India and worldwide.',
  alternates: { canonical: '/about' },
}

export default function AboutPage() {
  return (
    <>
      <section className="bg-[#0F2230] pb-16 pt-36 text-[#F1F1F1]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#91C63A]">
            ABOUT RANU PATEL WEB EXPERT
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-4xl font-extrabold tracking-tight sm:text-5xl">
            16+ Years Helping Service Businesses Become Easier to Find, Trust, and Choose
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#F1F1F1]/80 sm:text-lg">
            Based in Ahmedabad, Gujarat, India — partnering with 120+ business owners across India, the US, UK, Canada, Australia, and UAE.
          </p>
        </div>
      </section>
      <AboutSection />
      <FrameworkSection />
      <ContactSection />
    </>
  )
}

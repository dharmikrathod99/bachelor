import type { Metadata } from 'next'
import ContactSection from '@/components/sections/ContactSection'
import FaqSection from '@/components/sections/FaqSection'

export const metadata: Metadata = {
  title: 'Contact & Free Strategy Audit',
  description:
    'Book a free 30-minute strategy audit or request a free website & Local SEO report from Ranu Patel Web Expert.',
  alternates: { canonical: '/contact' },
}

export default function ContactPage() {
  return (
    <>
      <section className="bg-[#0F2230] pb-8 pt-36 text-[#F1F1F1]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#91C63A]">
            CONTACT RANU PATEL
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-4xl font-extrabold tracking-tight sm:text-5xl">
            Get Your Free Website &amp; Local SEO Report
          </h1>
        </div>
      </section>
      <ContactSection />
      <FaqSection />
    </>
  )
}

import type { Metadata } from 'next'
import ContactSection from '@/components/sections/ContactSection'
import FaqSection from '@/components/sections/FaqSection'

export const metadata: Metadata = {
  title: 'Contact Bachelor',
  description:
    'Get in touch with Bachelor for full-stack React, Next.js, Node.js, and MongoDB projects or full-time developer opportunities. Replies within 24 hours.',
  alternates: { canonical: '/contact' },
}

export default function ContactPage() {
  return (
    <>
      <section className="bg-[#F5E6D9] border-b border-[#E6D9D2] pb-8 pt-36 text-[#3E3A3C]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#3E3A3C]">
            CONTACT BACHELOR
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-4xl font-extrabold tracking-tight sm:text-5xl">
            Let&apos;s Build Something Great Together
          </h1>
        </div>
      </section>
      <ContactSection />
      <FaqSection />
    </>
  )
}

import type { Metadata } from 'next'
import FaqSection from '@/components/sections/FaqSection'
import ContactSection from '@/components/sections/ContactSection'
import JsonLd from '@/components/seo/JsonLd'
import { siteConfig } from '@/content/site'

export const metadata: Metadata = {
  title: 'Frequently Asked Questions',
  description:
    'Answers on tech stack, project cost in 2026, timelines, Technical SEO, and post-launch maintenance with Bachelor.',
  alternates: { canonical: '/faq' },
}

export default function FaqPage() {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.brand.url },
      { '@type': 'ListItem', position: 2, name: 'FAQ', item: `${siteConfig.brand.url}/faq` },
    ],
  }

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <section className="bg-[#F5E6D9] border-b border-[#E6D9D2] pb-12 pt-36 text-[#3E3A3C]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#716D71]">
            FAQ
          </p>
          <h1 className="mt-3 font-heading text-4xl font-extrabold tracking-tight sm:text-5xl">
            Frequently Asked Questions
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#716D71]">
            Clear, direct answers about working with me on your React, Next.js, or Node.js project.
          </p>
        </div>
      </section>
      <FaqSection />
      <ContactSection />
    </>
  )
}

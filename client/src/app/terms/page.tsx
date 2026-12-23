import type { Metadata } from 'next'
import { siteConfig } from '@/content/site'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: `Terms of Service for ${siteConfig.brand.name} freelance full-stack development.`,
  alternates: { canonical: '/terms' },
}

export default function TermsPage() {
  return (
    <section className="bg-[#F9F2E9] pb-24 pt-36 text-[#3E3A3C]">
      <div className="mx-auto max-w-4xl space-y-6 px-4 sm:px-6 lg:px-8">
        <h1 className="font-heading text-4xl font-extrabold tracking-tight">Terms of Service</h1>
        <p className="text-sm text-[#3E3A3C]/65">Last updated: December 2026</p>
        <div className="space-y-4 rounded-3xl border border-[#E6D9D2] bg-[#F9F2E9] p-8 text-base leading-relaxed text-[#3E3A3C]/85">
          <p>
            All freelance web development, API architecture, and technical SEO work is scoped and agreed upon in writing before project kickoff, including deliverables, timelines, and milestone payments.
          </p>
          <p>
            While I build every application with clean semantic code, Core Web Vitals optimization, and structured data, search engine rankings depend on external factors and are not guaranteed. For questions, contact{' '}
            <a href={`mailto:${siteConfig.brand.email}`} className="font-semibold text-[#3E3A3C] underline">
              {siteConfig.brand.email}
            </a>.
          </p>
        </div>
      </div>
    </section>
  )
}

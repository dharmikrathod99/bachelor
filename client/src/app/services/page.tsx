import type { Metadata } from 'next'
import { CheckCircle2, ArrowUpRight } from 'lucide-react'
import { siteConfig } from '@/content/site'
import ContactSection from '@/components/sections/ContactSection'

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Local SEO, Google Business Profile Optimisation, Website Strategy & Development, AI Search Visibility, and comprehensive SEO Audits.',
  alternates: { canonical: '/services' },
}

export default function ServicesPage() {
  return (
    <>
      <section className="bg-[#0F2230] pb-16 pt-36 text-[#F1F1F1]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#91C63A]">
            SERVICES
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-4xl font-extrabold tracking-tight sm:text-5xl">
            Local SEO, Google Business Profile &amp; Website Strategy
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#F1F1F1]/80 sm:text-lg">
            Practical, conversion-focused systems engineered to turn local searchers into qualified client enquiries.
          </p>
        </div>
      </section>

      <section className="bg-[#F1F1F1] py-20">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          {siteConfig.services.map((service) => (
            <article
              key={service.id}
              id={service.id}
              className="scroll-mt-28 rounded-3xl border border-[#1A3548]/12 bg-white p-8 shadow-sm sm:p-10"
            >
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
                <div className="max-w-xl">
                  <h2 className="font-heading text-2xl font-extrabold text-[#1A3548] sm:text-3xl">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-[#1A3548]/80">
                    {service.description}
                  </p>
                  <a
                    href={siteConfig.brand.calendlyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#91C63A] px-5 py-3 text-sm font-bold text-[#0F2230]"
                  >
                    <span>Discuss {service.title}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>

                <ul className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2">
                  {service.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex items-start gap-2.5 rounded-2xl bg-[#F1F1F1] p-4 text-sm font-medium text-[#1A3548]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1A3548]" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}

          <article
            id="seo-audit"
            className="scroll-mt-28 rounded-3xl border border-[#1A3548]/12 bg-[#1A3548] p-8 text-[#F1F1F1] sm:p-10"
          >
            <h2 className="font-heading text-2xl font-extrabold sm:text-3xl">
              Comprehensive SEO &amp; Website Audit
            </h2>
            <p className="mt-3 max-w-2xl text-base text-[#F1F1F1]/80">
              A detailed teardown of your website speed, Google Business Profile signals, local keyword gaps, and competitor positioning—delivered with a clear action roadmap.
            </p>
            <a
              href={siteConfig.brand.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#91C63A] px-6 py-3.5 text-sm font-extrabold text-[#0F2230]"
            >
              <span>Book Free Strategy Audit</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </article>
        </div>
      </section>

      <ContactSection />
    </>
  )
}

import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react'
import { siteConfig } from '@/content/site'
import JsonLd from '@/components/seo/JsonLd'
import ContactSection from '@/components/sections/ContactSection'

interface ServicePageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return siteConfig.services.map((service) => ({ slug: service.slug }))
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params
  const service = siteConfig.services.find((s) => s.slug === slug)
  if (!service) return {}

  return {
    title: service.title,
    description: `${service.description} Built by Bachelor, freelance full-stack developer.`,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.title} | Bachelor`,
      description: service.shortDescription,
      url: `/services/${service.slug}`,
      images: ['/images/founder.jpg'],
    },
  }
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params
  const service = siteConfig.services.find((s) => s.slug === slug)
  if (!service) notFound()

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.brand.url },
      { '@type': 'ListItem', position: 2, name: 'Services', item: `${siteConfig.brand.url}/services` },
      { '@type': 'ListItem', position: 3, name: service.title, item: `${siteConfig.brand.url}/services/${service.slug}` },
    ],
  }

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <section className="bg-[#F5E6D9] border-b border-[#E6D9D2] pb-16 pt-36 text-[#3E3A3C]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#716D71] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All Services</span>
          </Link>
          <h1 className="mt-4 font-heading text-4xl font-extrabold tracking-tight sm:text-5xl">
            {service.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#716D71] sm:text-lg">
            {service.description}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {service.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/15 bg-[#F9F2E9]/[0.05] px-3.5 py-1 text-xs font-semibold text-white"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F9F2E9] py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#E6D9D2] bg-[#F9F2E9] p-8 shadow-sm sm:p-10">
            <h2 className="font-heading text-2xl font-extrabold text-[#3E3A3C]">
              What I Deliver
            </h2>
            <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {service.outcomes.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-[#E6D9D2] bg-[#F9F2E9] p-4"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#3E3A3C]" />
                  <span className="text-sm font-medium text-[#3E3A3C]">{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#3E3A3C] px-6 py-3 text-sm font-bold text-white hover:bg-[#2558DB]"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#E6D9D2] px-6 py-3 text-sm font-bold text-[#3E3A3C] hover:bg-[#3E3A3C] hover:text-white"
              >
                <span>View Projects</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  )
}

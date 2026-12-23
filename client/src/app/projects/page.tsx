import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight, ExternalLink } from 'lucide-react'
import { siteConfig } from '@/content/site'
import JsonLd from '@/components/seo/JsonLd'
import ContactSection from '@/components/sections/ContactSection'

export const metadata: Metadata = {
  title: 'Projects & Case Studies',
  description:
    'Selected React, Next.js, Node.js, MongoDB, and PostgreSQL full-stack projects and case studies built by Bachelor.',
  alternates: { canonical: '/projects' },
}

export default function ProjectsPage() {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.brand.url },
      { '@type': 'ListItem', position: 2, name: 'Projects', item: `${siteConfig.brand.url}/projects` },
    ],
  }

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <section className="bg-[#F5E6D9] border-b border-[#E6D9D2] pb-16 pt-36 text-[#3E3A3C]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#716D71]">
            PROJECTS &amp; CASE STUDIES
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-4xl font-extrabold tracking-tight sm:text-5xl">
            Full-Stack Web Apps Built With React, Next.js &amp; Node.js
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#716D71] sm:text-lg">
            Explore how I solve real product problems with clean architecture, fast page loads, and SEO-friendly structure.
          </p>
        </div>
      </section>

      <section className="bg-[#F9F2E9] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {siteConfig.projects.map((project) => (
              <article
                key={project.slug}
                className="flex flex-col justify-between rounded-3xl border border-[#E6D9D2] bg-[#F9F2E9] p-7 shadow-sm"
              >
                <div>
                  <span className="inline-block rounded-full bg-[#3E3A3C]/10 px-3 py-1 text-xs font-bold text-[#3E3A3C]">
                    {project.type}
                  </span>
                  <h2 className="mt-4 font-heading text-xl font-bold text-[#3E3A3C]">
                    {project.title}
                  </h2>
                  <p className="mt-3 text-sm text-[#3E3A3C]/75">
                    <strong className="text-[#3E3A3C]">Problem:</strong> {project.problem}
                  </p>
                  <p className="mt-2 text-sm text-[#3E3A3C]/75">
                    <strong className="text-[#3E3A3C]">Built:</strong> {project.solution}
                  </p>
                  <p className="mt-2 text-sm font-semibold text-[#3E3A3C]">
                    Result: {project.result}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-[#E6D9D2] bg-[#F9F2E9] px-2.5 py-0.5 text-xs font-medium text-[#3E3A3C]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-3 border-t border-[#E6D9D2] pt-5">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#3E3A3C] px-4 py-2 text-xs font-bold text-[#F9F2E9] hover:bg-[#2558DB]"
                  >
                    <span>View Case Study</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#E6D9D2] px-4 py-2 text-xs font-bold text-[#3E3A3C] hover:bg-[#3E3A3C] hover:text-white"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  )
}

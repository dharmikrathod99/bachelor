import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { siteConfig } from '@/content/site'
import JsonLd from '@/components/seo/JsonLd'
import ContactSection from '@/components/sections/ContactSection'

export const metadata: Metadata = {
  title: 'Blog & Developer Guides',
  description:
    'Practical guides on React, Next.js SEO checklists, Node.js APIs, and web app pricing by Bachelor.',
  alternates: { canonical: '/blog' },
}

export default function BlogPage() {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.brand.url },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${siteConfig.brand.url}/blog` },
    ],
  }

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <section className="bg-[#F5E6D9] border-b border-[#E6D9D2] pb-16 pt-36 text-[#3E3A3C]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#716D71]">
            BLOG &amp; INSIGHTS
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-4xl font-extrabold tracking-tight sm:text-5xl">
            Full-Stack Engineering &amp; Next.js SEO Guides
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#716D71] sm:text-lg">
            Actionable notes on React, Next.js App Router, Node.js APIs, and building search-friendly web apps.
          </p>
        </div>
      </section>

      <section className="bg-[#F9F2E9] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {siteConfig.blogPosts.map((post) => (
              <article
                key={post.slug}
                className="flex flex-col justify-between rounded-3xl border border-[#E6D9D2] bg-[#F9F2E9] p-7 shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-block rounded-lg bg-[#3E3A3C]/12 px-3 py-1 text-xs font-bold text-[#3E3A3C]">
                      {post.category}
                    </span>
                    <span className="text-xs text-[#3E3A3C]/55">{post.readTime}</span>
                  </div>
                  <h2 className="mt-4 font-heading text-2xl font-bold text-[#3E3A3C]">
                    {post.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#3E3A3C]/75">
                    {post.excerpt}
                  </p>
                </div>
                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-6 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-[#3E3A3C] hover:underline"
                >
                  <span>Read Article</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  )
}

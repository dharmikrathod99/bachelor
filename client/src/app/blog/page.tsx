import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import ContactSection from '@/components/sections/ContactSection'

export const metadata: Metadata = {
  title: 'Blog & Insights',
  description:
    'Practical Local SEO, Google Business Profile, and website conversion guides by Ranu Patel Web Expert.',
  alternates: { canonical: '/blog' },
}

const samplePosts = [
  {
    category: 'Google Business Profile',
    title: 'How to Structure GBP Categories & Services for Higher Local Pack Calls',
    excerpt:
      'Most service businesses pick one generic category and leave high-intent local searches on the table. Here is the clean setup checklist.',
  },
  {
    category: 'Website Strategy',
    title: 'Why Fast Service Pages Outconvert Expensive Ad Campaigns',
    excerpt:
      'Clear headline positioning, proof above the fold, and frictionless WhatsApp/call CTAs turn existing search traffic into enquiries.',
  },
  {
    category: 'AI Search Visibility',
    title: 'Preparing Your Local Service Brand for ChatGPT, Gemini & Perplexity',
    excerpt:
      'How structured JSON-LD schema, entity consistency, and answer-first service content help AI search engines recommend your firm.',
  },
]

export default function BlogPage() {
  return (
    <>
      <section className="bg-[#0F2230] pb-16 pt-36 text-[#F1F1F1]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#91C63A]">
            INSIGHTS &amp; PLAYBOOKS
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-4xl font-extrabold tracking-tight sm:text-5xl">
            Local SEO &amp; Website Strategy Blog
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#F1F1F1]/80 sm:text-lg">
            Actionable guides for service business owners who want steady enquiries without agency jargon.
          </p>
        </div>
      </section>

      <section className="bg-[#F1F1F1] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {samplePosts.map((post) => (
              <article
                key={post.title}
                className="flex flex-col justify-between rounded-3xl border border-[#1A3548]/12 bg-white p-7 shadow-sm"
              >
                <div>
                  <span className="inline-block rounded-full bg-[#1A3548] px-3 py-1 text-xs font-bold text-[#91C63A]">
                    {post.category}
                  </span>
                  <h2 className="mt-4 font-heading text-xl font-bold text-[#1A3548]">
                    {post.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#1A3548]/75">
                    {post.excerpt}
                  </p>
                </div>
                <Link
                  href="/contact"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#1A3548] hover:underline"
                >
                  <span>Request Full Playbook</span>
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

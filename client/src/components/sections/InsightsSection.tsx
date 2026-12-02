'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Effect } from '@animate-ui/react/primitives/effects/effect'
import { siteConfig } from '@/content/site'

export default function InsightsSection() {
  return (
    <section className="relative z-10 -mt-8 rounded-t-[36px] bg-white pb-24 pt-16 sm:rounded-t-[48px] sm:pb-32 sm:pt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Effect inView inViewOnce fade slide={{ direction: 'up', offset: 16 }}>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[#1A3548] sm:text-4xl">
              {siteConfig.insights.title}
            </h2>
            <p className="mt-3 text-sm text-[#1A3548]/75 sm:text-base">
              {siteConfig.insights.subtitle}
            </p>
          </div>
        </Effect>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {siteConfig.insights.posts.map((post, idx) => (
            <Effect
              key={post.title}
              inView
              inViewOnce
              fade
              slide={{ direction: 'up', offset: 18 }}
              delay={idx * 0.08}
            >
              <article className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#1A3548]/10 bg-[#F1F1F1]/50 shadow-sm transition-shadow hover:shadow-md">
                <div>
                  <div className="relative h-44 w-full overflow-hidden bg-[#1A3548]">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-top opacity-85"
                    />
                    <span className="absolute right-3 top-3 rounded-lg bg-[#91C63A] px-2.5 py-1 text-[11px] font-extrabold text-[#0F2230]">
                      {post.category}
                    </span>
                  </div>

                  <div className="p-6">
                    <h3 className="font-heading text-base font-bold leading-snug text-[#1A3548] sm:text-lg">
                      {post.title}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#1A3548]/75 sm:text-sm">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <Link
                    href="/blog"
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#1A3548] hover:underline sm:text-sm"
                  >
                    <span>Read Guide</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            </Effect>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 rounded-xl border border-[#1A3548]/25 bg-white px-6 py-3 text-sm font-bold text-[#1A3548] transition-colors hover:border-[#1A3548] hover:bg-[#1A3548] hover:text-[#F1F1F1]"
          >
            <span>View All Insights</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}

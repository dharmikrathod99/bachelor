'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Effect } from '@animate-ui/react/primitives/effects/effect'
import {
  CornerBracketCard,
  IndustrySectionHeader,
} from '@/components/ui/IndustryStylePrimitives'
import { siteConfig } from '@/content/site'

export default function InsightsSection() {
  return (
    <section className="relative z-40 -mt-10 rounded-t-[40px] bg-[#F9F2E9] pb-24 pt-16 text-[#3E3A3C] shadow-[0_-18px_45px_rgba(5,7,15,0.08)] sm:rounded-t-[56px] sm:pb-28 sm:pt-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Effect inView inViewOnce fade slide={{ direction: 'up', offset: 16 }}>
          <IndustrySectionHeader
            eyebrowTitle="Insights & Guides"
            headline={siteConfig.insights.title}
            subtitle={siteConfig.insights.subtitle}
          />
        </Effect>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {siteConfig.blogPosts.map((post, idx) => (
            <Effect
              key={post.title}
              inView
              inViewOnce
              fade
              slide={{ direction: 'up', offset: 18 }}
              delay={idx * 0.08}
            >
              <CornerBracketCard className="flex h-full flex-col justify-between !p-0">
                <div>
                  <div className="relative h-44 w-full overflow-hidden bg-[#3E3A3C]">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-top opacity-85"
                    />
                    <span
                      className="absolute right-3 top-3 rounded-lg px-2.5 py-1 text-[11px] font-extrabold shadow-sm"
                      style={{
                        backgroundColor: idx % 2 === 0 ? '#22d3ee' : '#ec4899',
                        color: idx % 2 === 0 ? '#1F1D1E' : '#FFFFFF',
                      }}
                    >
                      {post.category}
                    </span>
                  </div>

                  <div className="p-6">
                    <h3 className="font-heading text-base font-bold leading-snug text-[#3E3A3C] sm:text-lg">
                      {post.title}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#3E3A3C]/75 sm:text-sm">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-extrabold text-[#3E3A3C] hover:underline sm:text-sm"
                  >
                    <span>Read Guide</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </CornerBracketCard>
            </Effect>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 rounded-xl border border-[#E6D9D2] bg-[#F9F2E9] px-6 py-3 text-sm font-bold text-[#3E3A3C] transition-colors hover:border-[#3E3A3C] hover:bg-[#3E3A3C] hover:text-[#F9F2E9]"
          >
            <span>View All Insights</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}

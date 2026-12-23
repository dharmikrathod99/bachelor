'use client'

import type { ReactNode } from 'react'
import { siteConfig } from '@/content/site'

interface TechBadgeMeta {
  bg: string
  fg: string
  logo: ReactNode
}

const TECH_LOGOS: Record<string, TechBadgeMeta> = {
  React: {
    bg: '#22d3ee',
    fg: '#3E3A3C',
    logo: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="2.1" fill="currentColor" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="currentColor" strokeWidth="1.6" />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          stroke="currentColor"
          strokeWidth="1.6"
          transform="rotate(60 12 12)"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          stroke="currentColor"
          strokeWidth="1.6"
          transform="rotate(120 12 12)"
        />
      </svg>
    ),
  },
  'Next.js': {
    bg: '#3E3A3C',
    fg: '#F9F2E9',
    logo: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <path
          d="M7 17V7l10.5 12.5"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M17 7v6.5"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  'Node.js': {
    bg: '#a3e635',
    fg: '#3E3A3C',
    logo: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <path
          d="M12 2.8 19.8 7.3v9.4L12 21.2l-7.8-4.5V7.3L12 2.8Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M9.5 14.5v-5l5 5v-5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  Express: {
    bg: '#FED41A',
    fg: '#3E3A3C',
    logo: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <path
          d="M4.5 12h6.5c0-2.1-1.3-3.5-3.2-3.5-2 0-3.3 1.5-3.3 3.5s1.3 3.5 3.4 3.5c1.3 0 2.3-.5 2.9-1.4"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="m13.5 8.8 5.5 6.4M19 8.8l-5.5 6.4"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  MongoDB: {
    bg: '#a3e635',
    fg: '#3E3A3C',
    logo: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <path
          d="M12 3.2c2.8 3.2 4.5 6.2 4.5 9.3 0 3.2-1.8 5.6-4.5 7.2-2.7-1.6-4.5-4-4.5-7.2 0-3.1 1.7-6.1 4.5-9.3Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d="M12 8.5v12.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  PostgreSQL: {
    bg: '#22d3ee',
    fg: '#3E3A3C',
    logo: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <ellipse cx="12" cy="6.8" rx="6.5" ry="2.6" stroke="currentColor" strokeWidth="1.8" />
        <path
          d="M5.5 6.8v10.4c0 1.4 2.9 2.6 6.5 2.6s6.5-1.2 6.5-2.6V6.8"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path
          d="M5.5 12c0 1.4 2.9 2.6 6.5 2.6s6.5-1.2 6.5-2.6"
          stroke="currentColor"
          strokeWidth="1.6"
        />
      </svg>
    ),
  },
  TypeScript: {
    bg: '#ec4899',
    fg: '#F9F2E9',
    logo: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <path
          d="M4.5 8.5h6M7.5 8.5v8"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M18.2 9.4c-.6-.6-1.4-.9-2.4-.9-1.5 0-2.5.8-2.5 2 0 1.3 1 1.7 2.5 2.1 1.5.4 2.6.9 2.6 2.3 0 1.3-1.1 2.2-2.8 2.2-1.2 0-2.2-.4-2.9-1.1"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  'Tailwind CSS': {
    bg: '#fb7185',
    fg: '#F9F2E9',
    logo: (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
        <path d="M12 6.5c-2.7 0-4.4 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.7 0 4.4-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3-1-1-2.1-2.2-4.6-2.2Zm-5 5.5c-2.7 0-4.4 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.7 0 4.4-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3-1-1-2.1-2.2-4.6-2.2Z" />
      </svg>
    ),
  },
}

const FALLBACK_META: TechBadgeMeta = {
  bg: '#22d3ee',
  fg: '#3E3A3C',
  logo: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
      <path
        d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 6l-3 12"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
}

export default function TrustMarquee() {
  const items = [...siteConfig.trustStrip, ...siteConfig.trustStrip]

  return (
    <section
      aria-label="Core Technologies"
      className="relative z-40 -mt-10 overflow-hidden rounded-t-[40px] border-t border-[#E6D9D2] bg-[#F9F2E9] pb-20 pt-14 shadow-[0_-18px_45px_rgba(62,58,60,0.07)] sm:rounded-t-[56px] sm:pb-24 sm:pt-16"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="text-center text-xs font-black uppercase tracking-[0.22em] text-[#716D71]">
          Core Technologies &amp; Production Stack
        </p>

        {/* Smooth Edge-Faded Infinite Marquee */}
        <div className="relative mt-8 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-24"
            style={{ background: 'linear-gradient(to right, #F9F2E9 15%, transparent)' }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-24"
            style={{ background: 'linear-gradient(to left, #F9F2E9 15%, transparent)' }}
          />

          <div className="animate-marquee flex items-center gap-4 py-2">
            {items.map((item, idx) => {
              const meta = TECH_LOGOS[item] ?? FALLBACK_META
              return (
                <div
                  key={`${item}-${idx}`}
                  className="flex shrink-0 items-center gap-3.5 rounded-2xl border-2 border-[#E6D9D2] bg-[#F5E6D9] px-5 py-3.5 shadow-[0_4px_16px_rgba(62,58,60,0.05)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#3E3A3C] hover:bg-[#F9F2E9] hover:shadow-[0_10px_24px_rgba(62,58,60,0.1)]"
                >
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#3E3A3C] shadow-[2px_2px_0_#3E3A3C]"
                    style={{ backgroundColor: meta.bg, color: meta.fg }}
                  >
                    {meta.logo}
                  </span>
                  <span className="whitespace-nowrap text-sm font-black tracking-tight text-[#3E3A3C]">
                    {item}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

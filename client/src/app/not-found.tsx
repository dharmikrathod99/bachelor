'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { ArrowLeft, Compass } from 'lucide-react'

const CHARACTER_404_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260713_234424_b1332b69-2e69-4302-8dbc-40f86846afbd.mp4'

export default function NotFound() {
  const containerRef = useRef<HTMLElement>(null)
  const bgTextRef = useRef<HTMLSpanElement>(null)
  const bgOvalRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const updateScale = () => {
      const container = containerRef.current
      const bgText = bgTextRef.current
      const bgOval = bgOvalRef.current
      if (!container || !bgText || !bgOval) return

      const naturalHeight = bgText.offsetHeight || 1
      const viewportHeight = container.clientHeight || window.innerHeight
      const scaleY = viewportHeight / naturalHeight

      bgText.style.transform = `scale(1.15, ${scaleY * 1.4})`
      bgOval.style.transform = `scaleY(${scaleY})`
    }

    updateScale()
    window.addEventListener('resize', updateScale)
    return () => window.removeEventListener('resize', updateScale)
  }, [])

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-[100dvh] w-full flex-col overflow-hidden bg-[#F9F2E9] pt-20 text-[#3E3A3C]"
      style={{
        backgroundImage:
          'radial-gradient(rgba(62, 58, 60, 0.08) 1.25px, transparent 1.25px)',
        backgroundSize: '26px 26px',
      }}
    >
      {/* Background Stretched 404 + Oval Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-90"
        style={{
          WebkitMaskImage: 'linear-gradient(to bottom, black 45%, transparent 96%)',
          maskImage: 'linear-gradient(to bottom, black 45%, transparent 96%)',
        }}
      >
        <div className="absolute inset-0 flex select-none items-center justify-center overflow-hidden">
          <span
            ref={bgTextRef}
            className="font-heading whitespace-nowrap font-black leading-none tracking-[-0.05em] text-[#E6D9D2]"
            style={{
              fontSize: 'clamp(200px, 48vw, 760px)',
              transformOrigin: 'center',
            }}
          >
            404
          </span>
        </div>

        <div className="absolute inset-0 flex items-center justify-center">
          <div
            ref={bgOvalRef}
            className="rounded-full bg-[#F5E6D9]"
            style={{
              width: 'clamp(120px, 20vw, 400px)',
              height: '26vh',
              transformOrigin: 'center',
            }}
          />
        </div>
      </div>

      {/* Character Video Layer (mix-blend-multiply on the z-10 layer so it blends cleanly with #F9F2E9 & 404 backdrop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-16 bottom-44 z-10 flex items-center justify-center mix-blend-multiply sm:bottom-48"
      >
        <div className="relative h-full w-full max-w-[680px]">
          <video
            autoPlay
            loop
            muted
            playsInline
            src={CHARACTER_404_VIDEO}
            className="pointer-events-none h-full w-full object-contain brightness-[1.03] contrast-[1.04]"
          />
        </div>
      </div>

      {/* Bottom Copy & Theme Sticker Actions */}
      <div className="relative z-20 mt-auto flex flex-col items-center px-4 pb-8 text-center sm:pb-12">
        <span className="mb-3 inline-flex items-center rounded-full border-2 border-[#3E3A3C] bg-[#22d3ee] px-4 py-1 text-xs font-black uppercase tracking-[0.2em] text-[#3E3A3C] shadow-[0_3px_0_#3E3A3C]">
          404 · Page Not Found
        </span>
        <h1 className="font-heading text-2xl font-black tracking-tight text-[#3E3A3C] sm:text-3xl md:text-4xl">
          Oops, something went wrong!
        </h1>
        <p className="mt-2 max-w-md text-sm font-semibold text-[#716D71] sm:text-base">
          This page doesn&apos;t exist or may have moved. Let&apos;s get you back on track.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            href="/"
            className="inline-flex min-h-[46px] items-center gap-2 rounded-full border-[2.5px] border-[#3E3A3C] bg-[#ec4899] px-7 text-sm font-black text-[#F9F2E9] shadow-[0_5px_0_#3E3A3C] transition-all hover:-translate-y-0.5 hover:bg-[#fb7185]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/projects"
            className="inline-flex min-h-[46px] items-center gap-2 rounded-full border-[2.5px] border-[#3E3A3C] bg-[#FED41A] px-7 text-sm font-black text-[#3E3A3C] shadow-[0_5px_0_#3E3A3C] transition-all hover:-translate-y-0.5 hover:bg-[#22d3ee]"
          >
            <Compass className="h-4 w-4" />
            <span>View Projects</span>
          </Link>
        </div>
      </div>
    </section>
  )
}

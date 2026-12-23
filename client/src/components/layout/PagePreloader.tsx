'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'

const MASCOT_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260713_234424_b1332b69-2e69-4302-8dbc-40f86846afbd.mp4'

export default function PagePreloader() {
  const [fading, setFading] = useState(false)
  const [done, setDone] = useState(false)

  useEffect(() => {
    const start = performance.now()
    let fadeTimer: ReturnType<typeof setTimeout> | undefined
    let removeTimer: ReturnType<typeof setTimeout> | undefined

    const finish = () => {
      const elapsed = performance.now() - start
      const wait = Math.max(0, 900 - elapsed)
      fadeTimer = setTimeout(() => {
        setFading(true)
        removeTimer = setTimeout(() => setDone(true), 500)
      }, wait)
    }

    const failsafe = setTimeout(() => {
      setFading(true)
      removeTimer = setTimeout(() => setDone(true), 500)
    }, 2200)

    if (document.readyState === 'complete') {
      finish()
    } else {
      window.addEventListener('load', finish, { once: true })
    }

    return () => {
      window.removeEventListener('load', finish)
      clearTimeout(failsafe)
      if (fadeTimer) clearTimeout(fadeTimer)
      if (removeTimer) clearTimeout(removeTimer)
    }
  }, [])

  if (done) return null

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#F9F2E9] transition-opacity duration-500 ${
        fading ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      style={{
        backgroundImage:
          'radial-gradient(rgba(62, 58, 60, 0.06) 1.25px, transparent 1.25px)',
        backgroundSize: '26px 26px',
      }}
    >
      {/* Main Logo */}
      <div className="mb-3 flex items-center gap-3">
        <Image
          src="/images/bachelor_logo_laptop_position_fixed.svg"
          alt="Bachelor Info Tech"
          width={44}
          height={44}
          priority
          className="h-11 w-11 object-contain"
        />
        <span className="font-heading text-2xl font-black tracking-tight text-[#3E3A3C] sm:text-3xl">
          BACHELOR<sup className="ml-0.5 text-sm font-bold">°</sup>
        </span>
      </div>

      {/* Main Animated Character Centered */}
      <div className="relative h-[260px] w-[220px] mix-blend-multiply sm:h-[310px] sm:w-[260px]">
        <video
          autoPlay
          loop
          muted
          playsInline
          src={MASCOT_VIDEO}
          className="pointer-events-none h-full w-full object-contain brightness-[1.03] contrast-[1.04]"
        />
      </div>
    </div>
  )
}

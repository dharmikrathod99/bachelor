'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'
import {
  ScrollProgress,
  ScrollProgressProvider,
} from '@animate-ui/react/primitives/scroll-progress'
import { siteConfig } from '@/content/site'

export default function Navbar() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setMobileOpen(false)
    setServicesOpen(false)
  }, [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 560)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false)
        setServicesOpen(false)
      }
    }
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('mousedown', onClickOutside)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('mousedown', onClickOutside)
    }
  }, [])

  const mainLinks = siteConfig.nav.links.filter((item) => item.label !== 'Contact')
  const contactLink = siteConfig.nav.links.find((item) => item.label === 'Contact')

  const isSolid = true

  return (
    <header
      className={`font-apple fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isSolid
          ? 'border-b border-[#E6D9D2] bg-[#F9F2E9]/95 shadow-[0_1px_20px_rgba(62,58,60,0.08)] backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <ScrollProgressProvider global>
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Left: Minimal Logo Mark + Brand Name */}
            <Link
              href="/"
              className="group flex items-center text-[#3E3A3C] transition-opacity hover:opacity-85"
              aria-label="Bachelor Home"
            >
              <Image
                src="/images/bachelor_logo_laptop_position_fixed.svg"
                alt="Bachelor logo"
                width={128}
                height={64}
                priority
                className="h-12 w-auto shrink-0"
              />
            </Link>

            {/* Right: Clean Apple-Style Navigation Menu */}
            <div className="flex items-center gap-6">
              <nav className="hidden items-center gap-6 lg:flex" aria-label="Main Navigation">
                {mainLinks.map((item) => {
                  if (item.hasDropdown) {
                    const active = pathname.startsWith('/services')
                    return (
                      <div
                        key={item.label}
                        ref={dropdownRef}
                        className="relative"
                        onMouseEnter={() => setServicesOpen(true)}
                        onMouseLeave={() => setServicesOpen(false)}
                      >
                        <button
                          type="button"
                          aria-expanded={servicesOpen}
                          aria-haspopup="true"
                          onClick={() => setServicesOpen((prev) => !prev)}
                          className={`inline-flex items-center gap-1 py-1.5 text-[13.5px] font-medium tracking-[-0.01em] transition-colors ${
                            active
                              ? 'text-[#3E3A3C]'
                              : 'text-[#3E3A3C]/75 hover:text-[#3E3A3C]'
                          }`}
                        >
                          <span>{item.label}</span>
                          <ChevronDown
                            className={`h-3.5 w-3.5 opacity-60 transition-transform duration-200 ${
                              servicesOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>

                        {servicesOpen && (
                          <div
                            role="menu"
                            className="absolute right-0 top-full z-50 mt-2 w-[500px] rounded-2xl border border-[#E6D9D2] bg-[#F9F2E9]/95 p-3 shadow-[0_20px_50px_rgba(62,58,60,0.12)] backdrop-blur-xl"
                          >
                            <div className="grid grid-cols-2 gap-1.5">
                              {siteConfig.nav.servicesDropdown.map((sub) => (
                                <Link
                                  key={sub.title}
                                  href={sub.href}
                                  role="menuitem"
                                  onClick={() => setServicesOpen(false)}
                                  className="group rounded-xl p-3 transition-colors hover:bg-[#3E3A3C]/[0.04]"
                                >
                                  <div className="flex items-center justify-between text-[13px] font-semibold tracking-[-0.01em] text-[#3E3A3C]">
                                    <span>{sub.title}</span>
                                    <ArrowUpRight className="h-3.5 w-3.5 text-[#3E3A3C]/40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#3E3A3C]" />
                                  </div>
                                  <p className="mt-1 text-[12px] leading-relaxed text-[#3E3A3C]/65">
                                    {sub.description}
                                  </p>
                                </Link>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )
                  }

                  if (item.external) {
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 py-1.5 text-[13.5px] font-medium tracking-[-0.01em] text-[#3E3A3C]/75 transition-colors hover:text-[#3E3A3C]"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="h-3 w-3 opacity-50" />
                      </a>
                    )
                  }

                  const active = pathname === item.href
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      className={`py-1.5 text-[13.5px] tracking-[-0.01em] transition-colors ${
                        active
                          ? 'font-semibold text-[#3E3A3C]'
                          : 'font-medium text-[#3E3A3C]/75 hover:text-[#3E3A3C]'
                      }`}
                    >
                      {item.label}
                    </Link>
                  )
                })}

                {/* Minimal Hairline Divider */}
                <span aria-hidden="true" className="h-px w-4 bg-[#3E3A3C]/20" />

                {contactLink && (
                  <Link
                    href={contactLink.href}
                    aria-current={pathname === contactLink.href ? 'page' : undefined}
                    className={`py-1.5 text-[13.5px] tracking-[-0.01em] transition-colors ${
                      pathname === contactLink.href
                        ? 'font-semibold text-[#3E3A3C]'
                        : 'font-medium text-[#3E3A3C]/75 hover:text-[#3E3A3C]'
                    }`}
                  >
                    {contactLink.label}
                  </Link>
                )}

                <a
                  href={siteConfig.nav.primaryCta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 py-1.5 text-[13.5px] font-semibold tracking-[-0.01em] text-[#3E3A3C] transition-opacity hover:opacity-70"
                >
                  <span>Book Audit</span>
                </a>
              </nav>

              {/* Mobile Toggle */}
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E6D9D2] bg-white/80 text-[#3E3A3C] transition-colors hover:bg-[#3E3A3C]/5 lg:hidden"
              >
                {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Subtle ScrollProgress Bar */}
        <div className="h-[1.5px] w-full overflow-hidden bg-transparent">
          <ScrollProgress
            mode="scaleX"
            className="h-full origin-left bg-[#ec4899]"
          />
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="border-t border-[#E6D9D2] bg-[#F9F2E9]/95 px-5 pb-6 pt-3 backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {siteConfig.nav.links.map((item) => {
                if (item.external) {
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl px-3 py-2.5 text-[15px] font-medium tracking-[-0.01em] text-[#3E3A3C]/85 hover:bg-[#3E3A3C]/[0.04]"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-4 w-4 text-[#3E3A3C]/45" />
                    </a>
                  )
                }

                return (
                  <div key={item.label}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`block rounded-xl px-3 py-2.5 text-[15px] tracking-[-0.01em] hover:bg-[#3E3A3C]/[0.04] ${
                        pathname === item.href
                          ? 'font-semibold text-[#3E3A3C]'
                          : 'font-medium text-[#3E3A3C]/85'
                      }`}
                    >
                      {item.label}
                    </Link>
                    {item.hasDropdown && (
                      <div className="ml-4 mt-1 flex flex-col gap-1 border-l border-[#E6D9D2] pl-3">
                        {siteConfig.nav.servicesDropdown.map((sub) => (
                          <Link
                            key={sub.title}
                            href={sub.href}
                            onClick={() => setMobileOpen(false)}
                            className="py-1.5 text-[13px] text-[#3E3A3C]/70 hover:text-[#3E3A3C]"
                          >
                            {sub.title}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                )
              })}

              <a
                href={siteConfig.nav.primaryCta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#3E3A3C] px-4 py-3 text-[14px] font-semibold tracking-[-0.01em] text-white"
              >
                <span>{siteConfig.nav.primaryCta.label}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </nav>
        )}
      </ScrollProgressProvider>
    </header>
  )
}

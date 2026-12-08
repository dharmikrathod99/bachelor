'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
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

  return (
    <header
      className={`font-apple fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#1A3548]/8 bg-white/85 shadow-[0_1px_20px_rgba(15,34,48,0.05)] backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <ScrollProgressProvider global>
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Left: Minimal Logo Mark + Brand Name */}
            <Link
              href="/"
              className="group flex items-center gap-2.5 text-[#0F2230] transition-opacity hover:opacity-80"
              aria-label="Ranu Patel Web Expert Home"
            >
              <svg
                viewBox="0 0 28 28"
                fill="none"
                aria-hidden="true"
                className="h-6 w-6 shrink-0 text-[#0F2230] transition-transform duration-300 group-hover:rotate-45"
              >
                <g fill="currentColor">
                  <ellipse cx="14" cy="5.5" rx="2.4" ry="4.3" />
                  <ellipse cx="14" cy="5.5" rx="2.4" ry="4.3" transform="rotate(45 14 14)" />
                  <ellipse cx="14" cy="5.5" rx="2.4" ry="4.3" transform="rotate(90 14 14)" />
                  <ellipse cx="14" cy="5.5" rx="2.4" ry="4.3" transform="rotate(135 14 14)" />
                  <ellipse cx="14" cy="5.5" rx="2.4" ry="4.3" transform="rotate(180 14 14)" />
                  <ellipse cx="14" cy="5.5" rx="2.4" ry="4.3" transform="rotate(225 14 14)" />
                  <ellipse cx="14" cy="5.5" rx="2.4" ry="4.3" transform="rotate(270 14 14)" />
                  <ellipse cx="14" cy="5.5" rx="2.4" ry="4.3" transform="rotate(315 14 14)" />
                </g>
                <circle cx="14" cy="14" r="2.2" fill="#FFFFFF" />
              </svg>
              <span className="text-[17px] font-bold tracking-[-0.03em] text-[#0F2230]">
                RP Web Expert
              </span>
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
                              ? 'text-[#0F2230]'
                              : 'text-[#0F2230]/75 hover:text-[#0F2230]'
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
                            className="absolute right-0 top-full z-50 mt-2 w-[500px] rounded-2xl border border-[#1A3548]/10 bg-white/95 p-3 shadow-[0_20px_50px_rgba(15,34,48,0.12)] backdrop-blur-xl"
                          >
                            <div className="grid grid-cols-2 gap-1.5">
                              {siteConfig.nav.servicesDropdown.map((sub) => (
                                <Link
                                  key={sub.title}
                                  href={sub.href}
                                  role="menuitem"
                                  onClick={() => setServicesOpen(false)}
                                  className="group rounded-xl p-3 transition-colors hover:bg-[#1A3548]/[0.04]"
                                >
                                  <div className="flex items-center justify-between text-[13px] font-semibold tracking-[-0.01em] text-[#0F2230]">
                                    <span>{sub.title}</span>
                                    <ArrowUpRight className="h-3.5 w-3.5 text-[#1A3548]/40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0F2230]" />
                                  </div>
                                  <p className="mt-1 text-[12px] leading-relaxed text-[#1A3548]/65">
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
                        className="inline-flex items-center gap-0.5 py-1.5 text-[13.5px] font-medium tracking-[-0.01em] text-[#0F2230]/75 transition-colors hover:text-[#0F2230]"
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
                          ? 'font-semibold text-[#0F2230]'
                          : 'font-medium text-[#0F2230]/75 hover:text-[#0F2230]'
                      }`}
                    >
                      {item.label}
                    </Link>
                  )
                })}

                {/* Minimal Hairline Divider */}
                <span aria-hidden="true" className="h-px w-4 bg-[#1A3548]/20" />

                {contactLink && (
                  <Link
                    href={contactLink.href}
                    aria-current={pathname === contactLink.href ? 'page' : undefined}
                    className={`py-1.5 text-[13.5px] tracking-[-0.01em] transition-colors ${
                      pathname === contactLink.href
                        ? 'font-semibold text-[#0F2230]'
                        : 'font-medium text-[#0F2230]/75 hover:text-[#0F2230]'
                    }`}
                  >
                    {contactLink.label}
                  </Link>
                )}

                <a
                  href={siteConfig.nav.primaryCta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 py-1.5 text-[13.5px] font-semibold tracking-[-0.01em] text-[#0F2230] transition-opacity hover:opacity-70"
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
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#1A3548]/12 bg-white/80 text-[#0F2230] transition-colors hover:bg-[#1A3548]/5 lg:hidden"
              >
                {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Subtle ScrollProgress Bar */}
        <div className="h-[1.5px] w-full overflow-hidden bg-transparent">
          <ScrollProgress mode="scaleX" className="h-full origin-left bg-[#91C63A]" />
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="border-t border-[#1A3548]/10 bg-white/95 px-5 pb-6 pt-3 backdrop-blur-xl lg:hidden"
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
                      className="flex items-center justify-between rounded-xl px-3 py-2.5 text-[15px] font-medium tracking-[-0.01em] text-[#0F2230]/85 hover:bg-[#1A3548]/[0.04]"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-4 w-4 text-[#1A3548]/45" />
                    </a>
                  )
                }

                return (
                  <div key={item.label}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`block rounded-xl px-3 py-2.5 text-[15px] tracking-[-0.01em] hover:bg-[#1A3548]/[0.04] ${
                        pathname === item.href
                          ? 'font-semibold text-[#0F2230]'
                          : 'font-medium text-[#0F2230]/85'
                      }`}
                    >
                      {item.label}
                    </Link>
                    {item.hasDropdown && (
                      <div className="ml-4 mt-1 flex flex-col gap-1 border-l border-[#1A3548]/12 pl-3">
                        {siteConfig.nav.servicesDropdown.map((sub) => (
                          <Link
                            key={sub.title}
                            href={sub.href}
                            onClick={() => setMobileOpen(false)}
                            className="py-1.5 text-[13px] text-[#1A3548]/70 hover:text-[#0F2230]"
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
                className="mt-3 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0F2230] px-4 py-3 text-[14px] font-semibold tracking-[-0.01em] text-white"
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

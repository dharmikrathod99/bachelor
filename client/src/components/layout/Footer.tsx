'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { MapPin, Mail, MessageCircle, ArrowUpRight, X } from 'lucide-react'
import { siteConfig } from '@/content/site'
import CircularText from '@/components/reactbits/CircularText'

type LegalType = 'privacy' | 'terms' | 'refund' | null

export default function Footer() {
  const pathname = usePathname()
  const [legalModal, setLegalModal] = useState<LegalType>(null)

  return (
    <footer className="relative z-[45] -mt-10 overflow-hidden rounded-t-[40px] bg-[#3E3A3C] text-[#F9F2E9] shadow-[0_-20px_50px_rgba(62,58,60,0.16)] sm:rounded-t-[56px]">
      <div
        aria-hidden="true"
        className="h-1.5 w-full bg-[#FED41A]"
      />
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand & Badge */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4">
              <CircularText text="REACT • NEXT.JS • NODE.JS • MONGODB • " />
              <div>
                <p className="font-heading text-xl font-bold text-[#F9F2E9]">
                  {siteConfig.brand.name}
                </p>
                <p className="mt-1 text-sm text-[#F5B55A] font-medium">
                  {siteConfig.brand.tagline}
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#F9F2E9]/75">
              Full-stack developer building fast, scalable web applications with React.js, Next.js, Node.js, Express.js, and MongoDB—engineered for clean system design, Core Web Vitals, and search visibility.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={siteConfig.brand.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-white/15 px-3 py-1.5 text-xs font-semibold text-[#F9F2E9]/85 transition-colors hover:border-[#F5B55A] hover:text-[#F5B55A]"
              >
                LinkedIn
              </a>
              <a
                href={siteConfig.brand.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-white/15 px-3 py-1.5 text-xs font-semibold text-[#F9F2E9]/85 transition-colors hover:border-[#F5B55A] hover:text-[#F5B55A]"
              >
                GitHub
              </a>
              <a
                href={siteConfig.brand.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-white/15 px-3 py-1.5 text-xs font-semibold text-[#F9F2E9]/85 transition-colors hover:border-[#F5B55A] hover:text-[#F5B55A]"
              >
                Facebook
              </a>
              <a
                href={siteConfig.brand.social.x}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-white/15 px-3 py-1.5 text-xs font-semibold text-[#F9F2E9]/85 transition-colors hover:border-[#F5B55A] hover:text-[#F5B55A]"
              >
                X / Twitter
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#F5B55A]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F9F2E9]/80">
              <li><Link href="/" className="hover:text-[#F5B55A]">Home</Link></li>
              <li><Link href="/about" className="hover:text-[#F5B55A]">About</Link></li>
              <li><Link href="/services" className="hover:text-[#F5B55A]">Services</Link></li>
              <li>
                <a
                  href={siteConfig.brand.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#F5B55A]"
                >
                  Portfolio <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li><Link href="/blog" className="hover:text-[#F5B55A]">Blog</Link></li>
              <li><Link href="/contact" className="hover:text-[#F5B55A]">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#F5B55A]">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F9F2E9]/80">
              {siteConfig.nav.servicesDropdown.map((service) => (
                <li key={service.title}>
                  <Link href={service.href} className="hover:text-[#F5B55A]">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Address */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#F5B55A]">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#F9F2E9]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F5B55A]" />
                <span>{siteConfig.brand.location}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#F5B55A]" />
                <a href={`mailto:${siteConfig.brand.email}`} className="hover:text-[#F5B55A]">
                  {siteConfig.brand.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-[#F5B55A]" />
                <a
                  href={siteConfig.brand.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F5B55A]"
                >
                  WhatsApp Direct
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#F9F2E9]/65 sm:flex-row">
          <p>© {new Date().getFullYear()} {siteConfig.brand.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-[#F5B55A]">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#F5B55A]">
              Terms
            </Link>
          </div>
        </div>
      </div>

      {/* Legal Policy Modal */}
      {legalModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Legal Information"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#3E3A3C]/80 p-4 backdrop-blur-sm"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-white/15 bg-[#3E3A3C] p-6 text-[#F9F2E9] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h4 className="font-heading text-lg font-bold text-[#F5B55A]">
                {legalModal === 'privacy' && 'Privacy Policy'}
                {legalModal === 'terms' && 'Terms of Service'}
                {legalModal === 'refund' && 'Refund Policy'}
              </h4>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setLegalModal(null)}
                className="rounded-lg p-1.5 text-[#F9F2E9]/75 hover:bg-white/10 hover:text-[#F9F2E9]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#F9F2E9]/85">
              {legalModal === 'privacy' && (
                <p>
                  We collect contact details, website URLs, and enquiry information solely to prepare your requested audit or strategy consultation. We never sell or share client data with third-party lead brokers.
                </p>
              )}
              {legalModal === 'terms' && (
                <p>
                  Consulting audits, SEO roadmaps, and website strategies are tailored advisory services. Search ranking timelines vary by market competition and algorithm updates and are never guaranteed.
                </p>
              )}
              {legalModal === 'refund' && (
                <p>
                  Because consulting hours and custom technical/SEO audits begin immediately upon booking or project kickoff, completed milestone fees are non-refundable. Unused retainer periods may be paused or cancelled with 14 days&apos; notice.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </footer>
  )
}

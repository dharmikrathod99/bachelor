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

  if (pathname === '/digital-growth-studio') {
    return null
  }

  return (
    <footer className="relative z-[45] -mt-10 rounded-t-[40px] bg-[#0F2230] text-[#F1F1F1] shadow-[0_-20px_50px_rgba(15,34,48,0.16)] sm:rounded-t-[56px]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand & Badge */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4">
              <CircularText text="LOCAL SEO • STRATEGY • GBP • " />
              <div>
                <p className="font-heading text-xl font-bold text-[#F1F1F1]">
                  {siteConfig.brand.name}
                </p>
                <p className="mt-1 text-sm text-[#91C63A] font-medium">
                  {siteConfig.brand.tagline}
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#F1F1F1]/75">
              16+ years helping consultants, medical practices, law firms, CA firms, manufacturers, and local service businesses in India and internationally become easier to find, trust, and choose.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={siteConfig.brand.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-white/15 px-3 py-1.5 text-xs font-semibold text-[#F1F1F1]/85 transition-colors hover:border-[#91C63A] hover:text-[#91C63A]"
              >
                LinkedIn
              </a>
              <a
                href={siteConfig.brand.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-white/15 px-3 py-1.5 text-xs font-semibold text-[#F1F1F1]/85 transition-colors hover:border-[#91C63A] hover:text-[#91C63A]"
              >
                Instagram
              </a>
              <a
                href={siteConfig.brand.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-white/15 px-3 py-1.5 text-xs font-semibold text-[#F1F1F1]/85 transition-colors hover:border-[#91C63A] hover:text-[#91C63A]"
              >
                Facebook
              </a>
              <a
                href={siteConfig.brand.social.x}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-white/15 px-3 py-1.5 text-xs font-semibold text-[#F1F1F1]/85 transition-colors hover:border-[#91C63A] hover:text-[#91C63A]"
              >
                X / Twitter
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#91C63A]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F1F1F1]/80">
              <li><Link href="/" className="hover:text-[#91C63A]">Home</Link></li>
              <li><Link href="/about" className="hover:text-[#91C63A]">About</Link></li>
              <li><Link href="/services" className="hover:text-[#91C63A]">Services</Link></li>
              <li>
                <a
                  href={siteConfig.brand.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#91C63A]"
                >
                  Portfolio <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li><Link href="/blog" className="hover:text-[#91C63A]">Blog</Link></li>
              <li><Link href="/contact" className="hover:text-[#91C63A]">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#91C63A]">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F1F1F1]/80">
              {siteConfig.nav.servicesDropdown.map((service) => (
                <li key={service.title}>
                  <Link href={service.href} className="hover:text-[#91C63A]">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Address */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#91C63A]">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#F1F1F1]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#91C63A]" />
                <span>{siteConfig.brand.location}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#91C63A]" />
                <a href={`mailto:${siteConfig.brand.email}`} className="hover:text-[#91C63A]">
                  {siteConfig.brand.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-[#91C63A]" />
                <a
                  href={siteConfig.brand.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#91C63A]"
                >
                  WhatsApp Direct
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#F1F1F1]/65 sm:flex-row">
          <p>© {new Date().getFullYear()} {siteConfig.brand.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <button type="button" onClick={() => setLegalModal('privacy')} className="hover:text-[#91C63A]">
              Privacy Policy
            </button>
            <button type="button" onClick={() => setLegalModal('terms')} className="hover:text-[#91C63A]">
              Terms
            </button>
            <button type="button" onClick={() => setLegalModal('refund')} className="hover:text-[#91C63A]">
              Refund Policy
            </button>
          </div>
        </div>
      </div>

      {/* Legal Policy Modal */}
      {legalModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Legal Information"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0F2230]/80 p-4 backdrop-blur-sm"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-white/15 bg-[#1A3548] p-6 text-[#F1F1F1] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h4 className="font-heading text-lg font-bold text-[#91C63A]">
                {legalModal === 'privacy' && 'Privacy Policy'}
                {legalModal === 'terms' && 'Terms of Service'}
                {legalModal === 'refund' && 'Refund Policy'}
              </h4>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setLegalModal(null)}
                className="rounded-lg p-1.5 text-[#F1F1F1]/75 hover:bg-white/10 hover:text-[#F1F1F1]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#F1F1F1]/85">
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

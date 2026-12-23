'use client'

import { useState, type FormEvent } from 'react'
import Image from 'next/image'
import { ArrowRight, CheckCircle2, FileSearch, Mail, MessageCircle, Send } from 'lucide-react'
import { Effect } from '@animate-ui/react/primitives/effects/effect'
import { Magnetic } from '@animate-ui/react/primitives/effects/magnetic'
import { Shine } from '@animate-ui/react/primitives/effects/shine'
import { IndustrySectionHeader } from '@/components/ui/IndustryStylePrimitives'
import { siteConfig } from '@/content/site'

export default function ContactSection() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    website: '',
    city: '',
    serviceType: siteConfig.contact.serviceTypes[0] as string,
    budgetRange: siteConfig.contact.budgetRanges[1] as string,
    message: '',
    companyFax: '', // honeypot
  })
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setErrorMsg('')

    if (!formState.name.trim() || !formState.email.trim() || !formState.city.trim()) {
      setStatus('error')
      setErrorMsg('Please fill in your name, email address, and city.')
      return
    }

    setStatus('submitting')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formState),
      })
      const data = (await res.json()) as { ok?: boolean; error?: string }
      if (!res.ok || !data.ok) {
        throw new Error(data.error || 'Could not submit your request. Please try again.')
      }
      setStatus('success')
      setFormState({
        name: '',
        email: '',
        phone: '',
        website: '',
        city: '',
        serviceType: siteConfig.contact.serviceTypes[0],
        budgetRange: siteConfig.contact.budgetRanges[1],
        message: '',
        companyFax: '',
      })
    } catch (err) {
      setStatus('error')
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong.')
    }
  }

  return (
    <section id="contact" className="relative z-40 -mt-10 rounded-t-[40px] bg-[#F9F2E9] pb-28 pt-16 text-[#3E3A3C] shadow-[0_-18px_45px_rgba(5,7,15,0.08)] sm:rounded-t-[56px] sm:pb-36 sm:pt-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Effect inView inViewOnce fade slide={{ direction: 'up', offset: 16 }}>
          <IndustrySectionHeader
            eyebrowTitle={siteConfig.contact.eyebrow}
            headline={siteConfig.contact.title}
            subtitle={siteConfig.contact.subtitle}
          />
        </Effect>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Form Card */}
          <Effect inView inViewOnce fade slide={{ direction: 'up', offset: 18 }} className="lg:col-span-7">
            <div className="rounded-2xl border border-[#E6D9D2] bg-[#F9F2E9] p-6 shadow-sm sm:p-8">
              <h3 className="font-heading text-lg font-bold text-[#3E3A3C]">Send a Message</h3>

              {status === 'success' ? (
                <div className="py-10 text-center">
                  <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#3E3A3C] text-[#F9F2E9]">
                    <CheckCircle2 className="h-7 w-7" />
                  </span>
                  <h4 className="mt-5 font-heading text-xl font-bold text-[#3E3A3C]">
                    Request Received!
                  </h4>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#3E3A3C]/75">
                    Thank you for reaching out. Bachelor will review your website and local market signals and reply within 1 business day.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="mt-6 rounded-xl border border-[#E6D9D2] px-5 py-2.5 text-sm font-bold text-[#3E3A3C] hover:bg-[#3E3A3C] hover:text-[#3E3A3C]"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="companyFax">Leave this empty</label>
                    <input
                      id="companyFax"
                      name="companyFax"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formState.companyFax}
                      onChange={(e) => setFormState({ ...formState, companyFax: e.target.value })}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="block text-xs font-bold text-[#3E3A3C]/80">
                        Full Name *
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        placeholder="Your full name"
                        className="mt-1.5 w-full rounded-xl border border-[#E6D9D2] bg-[#F9F2E9]/50 px-3.5 py-2.5 text-sm text-[#3E3A3C] placeholder:text-[#3E3A3C]/40 focus:border-[#3E3A3C] focus:bg-[#F9F2E9]"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-xs font-bold text-[#3E3A3C]/80">
                        Email Address *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        placeholder="you@company.com"
                        className="mt-1.5 w-full rounded-xl border border-[#E6D9D2] bg-[#F9F2E9]/50 px-3.5 py-2.5 text-sm text-[#3E3A3C] placeholder:text-[#3E3A3C]/40 focus:border-[#3E3A3C] focus:bg-[#F9F2E9]"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-xs font-bold text-[#3E3A3C]/80">
                        Phone / WhatsApp
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formState.phone}
                        onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                        placeholder="+91 98xxx xxxxx"
                        className="mt-1.5 w-full rounded-xl border border-[#E6D9D2] bg-[#F9F2E9]/50 px-3.5 py-2.5 text-sm text-[#3E3A3C] placeholder:text-[#3E3A3C]/40 focus:border-[#3E3A3C] focus:bg-[#F9F2E9]"
                      />
                    </div>

                    <div>
                      <label htmlFor="website" className="block text-xs font-bold text-[#3E3A3C]/80">
                        Website URL
                      </label>
                      <input
                        id="website"
                        name="website"
                        type="url"
                        value={formState.website}
                        onChange={(e) => setFormState({ ...formState, website: e.target.value })}
                        placeholder="https://yourbusiness.com"
                        className="mt-1.5 w-full rounded-xl border border-[#E6D9D2] bg-[#F9F2E9]/50 px-3.5 py-2.5 text-sm text-[#3E3A3C] placeholder:text-[#3E3A3C]/40 focus:border-[#3E3A3C] focus:bg-[#F9F2E9]"
                      />
                    </div>

                    <div>
                      <label htmlFor="city" className="block text-xs font-bold text-[#3E3A3C]/80">
                        City / Target Market *
                      </label>
                      <input
                        id="city"
                        name="city"
                        type="text"
                        required
                        value={formState.city}
                        onChange={(e) => setFormState({ ...formState, city: e.target.value })}
                        placeholder="Ahmedabad / Austin / London"
                        className="mt-1.5 w-full rounded-xl border border-[#E6D9D2] bg-[#F9F2E9]/50 px-3.5 py-2.5 text-sm text-[#3E3A3C] placeholder:text-[#3E3A3C]/40 focus:border-[#3E3A3C] focus:bg-[#F9F2E9]"
                      />
                    </div>

                    <div>
                      <label htmlFor="serviceType" className="block text-xs font-bold text-[#3E3A3C]/80">
                        Project Type
                      </label>
                      <select
                        id="serviceType"
                        name="serviceType"
                        value={formState.serviceType}
                        onChange={(e) => setFormState({ ...formState, serviceType: e.target.value })}
                        className="mt-1.5 w-full rounded-xl border border-[#E6D9D2] bg-[#F9F2E9]/50 px-3.5 py-2.5 text-sm text-[#3E3A3C] focus:border-[#3E3A3C] focus:bg-[#F9F2E9]"
                      >
                        {siteConfig.contact.serviceTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="budgetRange" className="block text-xs font-bold text-[#3E3A3C]/80">
                        Budget Range
                      </label>
                      <select
                        id="budgetRange"
                        name="budgetRange"
                        value={formState.budgetRange}
                        onChange={(e) => setFormState({ ...formState, budgetRange: e.target.value })}
                        className="mt-1.5 w-full rounded-xl border border-[#E6D9D2] bg-[#F9F2E9]/50 px-3.5 py-2.5 text-sm text-[#3E3A3C] focus:border-[#3E3A3C] focus:bg-[#F9F2E9]"
                      >
                        {siteConfig.contact.budgetRanges.map((range) => (
                          <option key={range} value={range}>
                            {range}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-bold text-[#3E3A3C]/80">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="Tell me about your business, goals, or current website challenges..."
                      className="mt-1.5 w-full rounded-xl border border-[#E6D9D2] bg-[#F9F2E9]/50 px-3.5 py-2.5 text-sm text-[#3E3A3C] placeholder:text-[#3E3A3C]/40 focus:border-[#3E3A3C] focus:bg-[#F9F2E9]"
                    />
                  </div>

                  {status === 'error' && (
                    <p role="alert" className="rounded-xl border border-[#E6D9D2] bg-[#F9F2E9] px-4 py-2.5 text-sm font-medium text-[#3E3A3C]">
                      {errorMsg}
                    </p>
                  )}

                  <Magnetic strength={0.14} className="w-full">
                    <Shine enableOnHover className="w-full">
                      <button
                        type="submit"
                        disabled={status === 'submitting'}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#ec4899] px-6 py-3.5 text-sm font-black text-[#F9F2E9] shadow-[0_10px_24px_rgba(236,72,153,0.28)] transition-all hover:-translate-y-0.5 hover:bg-[#fb7185] disabled:opacity-60"
                      >
                        <Send className="h-4 w-4" />
                        <span>{status === 'submitting' ? 'Sending...' : siteConfig.contact.ctaLabel}</span>
                      </button>
                    </Shine>
                  </Magnetic>
                </form>
              )}
            </div>
          </Effect>

          {/* Right Column: Animated Fox Mascot + Contact Cards */}
          <Effect inView inViewOnce fade slide={{ direction: 'up', offset: 18 }} delay={0.1} className="flex flex-col gap-6 lg:col-span-5">
            <div className="flex flex-col gap-6">
              {/* Animated 3D Fox Mascot Holding Phone (blended transparently onto #F9F2E9) */}
              <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-3xl border border-[#E6D9D2] bg-[#F9F2E9] px-4 pt-5 pb-2 shadow-[0_10px_30px_rgba(9,9,11,0.06)]">
                <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#3E3A3C] bg-[#22d3ee] px-3.5 py-1 text-[11px] font-black uppercase tracking-wider text-[#3E3A3C] shadow-[0_3px_0_#3E3A3C]">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-[#3E3A3C]" />
                  Online · Replies within 24h
                </span>
                <div className="relative mt-1 h-[240px] w-full max-w-[300px] mix-blend-multiply sm:h-[260px]">
                  <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    aria-label="Animated 3D fox mascot holding a smartphone"
                    src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260713_234424_b1332b69-2e69-4302-8dbc-40f86846afbd.mp4"
                    className="pointer-events-none h-full w-full object-contain brightness-[1.03] contrast-[1.04]"
                  />
                </div>
              </div>

              <div className="rounded-3xl border border-[#E6D9D2] bg-[#F9F2E9] p-6 shadow-[0_10px_30px_rgba(9,9,11,0.06)] sm:p-7">
                <div className="flex items-center gap-3.5">
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-[#3E3A3C] bg-[#3E3A3C]">
                    <Image
                      src="/images/founder.jpg"
                      alt="Bachelor"
                      fill
                      sizes="48px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <h3 className="font-heading text-base font-bold text-[#3E3A3C]">Bachelor Info Tech</h3>
                    <p className="text-xs font-medium text-[#3E3A3C]/70">Web Development &amp; AI Automation Agency · India &amp; Global</p>
                  </div>
                </div>
                <p className="mt-3 text-sm text-[#3E3A3C]/75">
                  Share your project requirements via email, WhatsApp, or this form and our team will reply within 24 hours.
                </p>
                <div className="mt-3 space-y-2">
                  <a
                    href={`mailto:${siteConfig.brand.email}`}
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#3E3A3C] hover:underline"
                  >
                    <Mail className="h-4 w-4 text-[#3E3A3C]" />
                    <span>{siteConfig.brand.email}</span>
                  </a>
                  <div className="flex flex-wrap gap-2 pt-1">
                    <a
                      href={siteConfig.brand.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg border border-[#E6D9D2] px-3 py-1.5 text-xs font-semibold text-[#3E3A3C] hover:border-[#3E3A3C] hover:text-[#3E3A3C]"
                    >
                      LinkedIn
                    </a>
                    <a
                      href={siteConfig.brand.social.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg border border-[#E6D9D2] px-3 py-1.5 text-xs font-semibold text-[#3E3A3C] hover:border-[#3E3A3C] hover:text-[#3E3A3C]"
                    >
                      GitHub
                    </a>
                  </div>
                </div>
                <Shine enableOnHover className="mt-5 w-full">
                  <a
                    href={siteConfig.brand.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#a3e635] px-5 py-3 text-sm font-extrabold text-[#1F1D1E] shadow-sm transition-transform hover:-translate-y-0.5"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Chat on WhatsApp</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </Shine>
              </div>

              <div className="rounded-2xl border border-[#E6D9D2] bg-[#F9F2E9] p-6 shadow-sm sm:p-7">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FED41A] text-[#1F1D1E]">
                    <FileSearch className="h-5 w-5" />
                  </span>
                  <h3 className="font-heading text-base font-bold text-[#3E3A3C]">Project Estimate &amp; Discovery</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#3E3A3C]/75">
                  Pricing {siteConfig.brand.pricingNote}. Book a quick discovery call to discuss scope, timeline, and stack.
                </p>
                <a
                  href={siteConfig.brand.calendlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#E6D9D2] bg-[#F9F2E9] px-5 py-3 text-sm font-bold text-[#3E3A3C] transition-colors hover:bg-[#3E3A3C] hover:text-[#F9F2E9]"
                >
                  <span>Book Strategy Audit</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </Effect>
        </div>
      </div>
    </section>
  )
}

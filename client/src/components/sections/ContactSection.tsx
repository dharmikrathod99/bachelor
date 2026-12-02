'use client'

import { useState, type FormEvent } from 'react'
import Image from 'next/image'
import { ArrowRight, CheckCircle2, FileSearch, Mail, MessageCircle, Send } from 'lucide-react'
import { Effect } from '@animate-ui/react/primitives/effects/effect'
import { Magnetic } from '@animate-ui/react/primitives/effects/magnetic'
import { Shine } from '@animate-ui/react/primitives/effects/shine'
import { siteConfig } from '@/content/site'

export default function ContactSection() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    website: '',
    city: '',
    serviceType: siteConfig.contact.serviceTypes[0] as string,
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
        message: '',
        companyFax: '',
      })
    } catch (err) {
      setStatus('error')
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong.')
    }
  }

  return (
    <section id="contact" className="relative z-10 -mt-8 rounded-t-[36px] bg-[#F1F1F1] pb-28 pt-16 text-[#1A3548] sm:rounded-t-[48px] sm:pb-36 sm:pt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Effect inView inViewOnce fade slide={{ direction: 'up', offset: 16 }}>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[#1A3548] sm:text-4xl">
              {siteConfig.contact.title}
            </h2>
            <p className="mt-3 text-sm text-[#1A3548]/75 sm:text-base">
              {siteConfig.contact.subtitle}
            </p>
          </div>
        </Effect>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Form Card */}
          <Effect inView inViewOnce fade slide={{ direction: 'up', offset: 18 }} className="lg:col-span-7">
            <div className="rounded-2xl border border-[#1A3548]/12 bg-white p-6 shadow-sm sm:p-8">
              <h3 className="font-heading text-lg font-bold text-[#1A3548]">Send a Message</h3>

              {status === 'success' ? (
                <div className="py-10 text-center">
                  <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#91C63A] text-[#0F2230]">
                    <CheckCircle2 className="h-7 w-7" />
                  </span>
                  <h4 className="mt-5 font-heading text-xl font-bold text-[#1A3548]">
                    Request Received!
                  </h4>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#1A3548]/75">
                    Thank you for reaching out. Ranu Patel will review your website and local market signals and reply within 1 business day.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="mt-6 rounded-xl border border-[#1A3548]/20 px-5 py-2.5 text-sm font-bold text-[#1A3548] hover:bg-[#1A3548] hover:text-[#F1F1F1]"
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
                      <label htmlFor="name" className="block text-xs font-bold text-[#1A3548]/80">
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
                        className="mt-1.5 w-full rounded-xl border border-[#1A3548]/15 bg-[#F1F1F1]/50 px-3.5 py-2.5 text-sm text-[#1A3548] placeholder:text-[#1A3548]/40 focus:border-[#91C63A] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-xs font-bold text-[#1A3548]/80">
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
                        className="mt-1.5 w-full rounded-xl border border-[#1A3548]/15 bg-[#F1F1F1]/50 px-3.5 py-2.5 text-sm text-[#1A3548] placeholder:text-[#1A3548]/40 focus:border-[#91C63A] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-xs font-bold text-[#1A3548]/80">
                        Phone / WhatsApp
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formState.phone}
                        onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                        placeholder="+91 98xxx xxxxx"
                        className="mt-1.5 w-full rounded-xl border border-[#1A3548]/15 bg-[#F1F1F1]/50 px-3.5 py-2.5 text-sm text-[#1A3548] placeholder:text-[#1A3548]/40 focus:border-[#91C63A] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label htmlFor="website" className="block text-xs font-bold text-[#1A3548]/80">
                        Website URL
                      </label>
                      <input
                        id="website"
                        name="website"
                        type="url"
                        value={formState.website}
                        onChange={(e) => setFormState({ ...formState, website: e.target.value })}
                        placeholder="https://yourbusiness.com"
                        className="mt-1.5 w-full rounded-xl border border-[#1A3548]/15 bg-[#F1F1F1]/50 px-3.5 py-2.5 text-sm text-[#1A3548] placeholder:text-[#1A3548]/40 focus:border-[#91C63A] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label htmlFor="city" className="block text-xs font-bold text-[#1A3548]/80">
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
                        className="mt-1.5 w-full rounded-xl border border-[#1A3548]/15 bg-[#F1F1F1]/50 px-3.5 py-2.5 text-sm text-[#1A3548] placeholder:text-[#1A3548]/40 focus:border-[#91C63A] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label htmlFor="serviceType" className="block text-xs font-bold text-[#1A3548]/80">
                        Service Type
                      </label>
                      <select
                        id="serviceType"
                        name="serviceType"
                        value={formState.serviceType}
                        onChange={(e) => setFormState({ ...formState, serviceType: e.target.value })}
                        className="mt-1.5 w-full rounded-xl border border-[#1A3548]/15 bg-[#F1F1F1]/50 px-3.5 py-2.5 text-sm text-[#1A3548] focus:border-[#91C63A] focus:bg-white"
                      >
                        {siteConfig.contact.serviceTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-bold text-[#1A3548]/80">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="Tell me about your business, goals, or current website challenges..."
                      className="mt-1.5 w-full rounded-xl border border-[#1A3548]/15 bg-[#F1F1F1]/50 px-3.5 py-2.5 text-sm text-[#1A3548] placeholder:text-[#1A3548]/40 focus:border-[#91C63A] focus:bg-white"
                    />
                  </div>

                  {status === 'error' && (
                    <p role="alert" className="rounded-xl border border-[#1A3548]/20 bg-[#F1F1F1] px-4 py-2.5 text-sm font-medium text-[#1A3548]">
                      {errorMsg}
                    </p>
                  )}

                  <Magnetic strength={0.14} className="w-full">
                    <Shine enableOnHover className="w-full">
                      <button
                        type="submit"
                        disabled={status === 'submitting'}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#91C63A] px-6 py-3.5 text-sm font-extrabold text-[#0F2230] transition-transform hover:-translate-y-0.5 disabled:opacity-60"
                      >
                        <Send className="h-4 w-4" />
                        <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                      </button>
                    </Shine>
                  </Magnetic>
                </form>
              )}
            </div>
          </Effect>

          {/* Right 2 Stacked Cards */}
          <Effect inView inViewOnce fade slide={{ direction: 'up', offset: 18 }} delay={0.1} className="flex flex-col gap-6 lg:col-span-5">
            <div className="flex flex-col gap-6">
              <div className="rounded-3xl border border-[#1A3548]/12 bg-white p-6 shadow-[0_10px_30px_rgba(15,34,48,0.06)] sm:p-7">
                <div className="flex items-center gap-3.5">
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-[#91C63A] bg-[#1A3548]">
                    <Image
                      src="/images/founder.png"
                      alt="Ranu Patel"
                      fill
                      sizes="48px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <h3 className="font-heading text-base font-bold text-[#1A3548]">Direct Contact with Ranu</h3>
                    <p className="text-xs font-medium text-[#1A3548]/70">You&apos;ll hear directly from me—never a sales script.</p>
                  </div>
                </div>
                <p className="mt-3 text-sm text-[#1A3548]/75">
                  Prefer a quick chat? Reach out directly via WhatsApp or email.
                </p>
                <a
                  href={`mailto:${siteConfig.brand.email}`}
                  className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-[#1A3548] hover:underline"
                >
                  <Mail className="h-4 w-4 text-[#1A3548]" />
                  <span>{siteConfig.brand.email}</span>
                </a>
                <Shine enableOnHover className="mt-5 w-full">
                  <a
                    href={siteConfig.brand.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#91C63A] px-5 py-3 text-sm font-extrabold text-[#0F2230]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Chat on WhatsApp</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </Shine>
              </div>

              <div className="rounded-2xl border border-[#1A3548]/12 bg-white p-6 shadow-sm sm:p-7">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#91C63A]/20 text-[#1A3548]">
                    <FileSearch className="h-5 w-5" />
                  </span>
                  <h3 className="font-heading text-base font-bold text-[#1A3548]">Free Website Report</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#1A3548]/75">
                  Get a personalised review of your Google Business Profile, website speed, and top 3 local competitors—at zero cost.
                </p>
                <a
                  href={siteConfig.brand.calendlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#1A3548]/25 bg-white px-5 py-3 text-sm font-bold text-[#1A3548] transition-colors hover:bg-[#1A3548] hover:text-[#F1F1F1]"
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

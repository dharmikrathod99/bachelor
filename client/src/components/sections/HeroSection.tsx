'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import dynamic from 'next/dynamic'
import Image from 'next/image'
import Link from 'next/link'
import { Loader2, Send, X, ArrowRight } from 'lucide-react'
import { Effect } from '@animate-ui/react/primitives/effects/effect'
import { Magnetic } from '@animate-ui/react/primitives/effects/magnetic'
import { Shine } from '@animate-ui/react/primitives/effects/shine'
import VaporType from '@/components/reactbits/VaporType'
import { siteConfig } from '@/content/site'

const CrystalizedBall = dynamic(
  () => import('@/components/reactbits/CrystalizedBall'),
  { ssr: false }
)

interface ChatMessage {
  role: 'user' | 'assistant'
  text: string
}

export default function HeroSection() {
  const [cityQuery, setCityQuery] = useState('')
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [showEnquiryForm, setShowEnquiryForm] = useState(false)
  const [enquiryName, setEnquiryName] = useState('')
  const [enquiryEmail, setEnquiryEmail] = useState('')
  const [enquiryCity, setEnquiryCity] = useState('')
  const [enquirySending, setEnquirySending] = useState(false)
  const [enquiryStatus, setEnquiryStatus] = useState<string | null>(null)
  const chatScrollRef = useRef<HTMLDivElement>(null)
  const sessionIdRef = useRef<string>(`chat_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`)
  const messagesRef = useRef<ChatMessage[]>([])
  messagesRef.current = messages

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight
    }
  }, [messages, loading])

  const syncChatSummary = (msgs: ChatMessage[], status: 'active' | 'completed') => {
    if (msgs.length === 0) return
    fetch('/api/chat/complete', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sessionId: sessionIdRef.current,
        messages: msgs,
        status,
      }),
    }).catch(() => {})
  }

  useEffect(() => {
    const onPageHide = () => {
      if (messagesRef.current.length === 0) return
      const payload = JSON.stringify({
        sessionId: sessionIdRef.current,
        messages: messagesRef.current,
        status: 'completed',
      })
      navigator.sendBeacon?.(
        '/api/chat/complete',
        new Blob([payload], { type: 'application/json' })
      )
    }
    window.addEventListener('pagehide', onPageHide)
    return () => window.removeEventListener('pagehide', onPageHide)
  }, [])

  const handleAskAI = async (e?: FormEvent) => {
    e?.preventDefault()
    const trimmed = cityQuery.trim()
    if (!trimmed || loading) return

    const nextUserMsg: ChatMessage = { role: 'user', text: trimmed }
    const nextMessages = [...messages, nextUserMsg]
    setMessages(nextMessages)
    setCityQuery('')
    setErrorMsg(null)
    setLoading(true)

    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 26000)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: messages,
        }),
        signal: controller.signal,
      })
      const data = (await res.json()) as { reply?: string; error?: string }
      if (!res.ok || !data.reply) {
        setErrorMsg(data.error || 'Could not get a response. Please try again.')
      } else {
        const updatedMsgs: ChatMessage[] = [
          ...nextMessages,
          { role: 'assistant', text: data.reply },
        ]
        setMessages(updatedMsgs)
        syncChatSummary(updatedMsgs, 'active')
      }
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        setErrorMsg('Response took too long. Please try again.')
      } else {
        setErrorMsg('Network error. Please try again.')
      }
    } finally {
      clearTimeout(timeout)
      setLoading(false)
    }
  }

  const handleQuickEnquiry = async () => {
    if (!enquiryName.trim() || !enquiryEmail.trim() || !enquiryCity.trim() || enquirySending) {
      setEnquiryStatus('Please enter your name, email, and city.')
      return
    }
    setEnquirySending(true)
    setEnquiryStatus(null)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: enquiryName.trim(),
          email: enquiryEmail.trim(),
          city: enquiryCity.trim(),
          serviceType: 'AI Chatbot Enquiry',
          message: messages.map((m) => `${m.role}: ${m.text}`).join('\n'),
        }),
      })
      const data = (await res.json()) as { ok?: boolean; error?: string }
      if (!res.ok || !data.ok) {
        setEnquiryStatus(data.error || 'Could not submit enquiry.')
        return
      }
      const savedName = enquiryName.trim()
      const savedEmail = enquiryEmail.trim()
      const savedCity = enquiryCity.trim()
      setShowEnquiryForm(false)
      setEnquiryName('')
      setEnquiryEmail('')
      setEnquiryCity('')
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: `Thank you, ${savedName}! Your enquiry for ${savedCity} has been sent. Bachelor's team will reach out to ${savedEmail} shortly with your personalised audit.`,
        },
      ])
    } catch {
      setEnquiryStatus('Network error. Please try again.')
    } finally {
      setEnquirySending(false)
    }
  }

  return (
    <section
      className="relative flex min-h-[680px] flex-col items-center justify-center overflow-hidden pb-20 pt-24 sm:min-h-[730px] sm:pb-24 sm:pt-28"
      style={{
        backgroundColor: '#F9F2E9',
        backgroundImage:
          'radial-gradient(rgba(62, 58, 60, 0.08) 1.25px, transparent 1.25px)',
        backgroundSize: '26px 26px',
      }}
    >
      {/* Back Layer: Torn-paper cutout hole on left side with Animated Code Logo emerging from inside */}
      {/* Left Side: Animated 3D Fox Character (blended transparently onto #F9F2E9) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[0.5%] top-[53%] z-[5] hidden -translate-y-1/2 mix-blend-multiply lg:block xl:left-[calc(15%-190px)]"
      >
        <div className="relative h-[410px] w-[310px] xl:h-[470px] xl:w-[360px]">
          <video
            autoPlay
            loop
            muted
            playsInline
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260713_234424_b1332b69-2e69-4302-8dbc-40f86846afbd.mp4"
            className="h-full w-full object-contain brightness-[1.03] contrast-[1.04]"
          />
        </div>
      </div>

      {/* Circular cream disc matching the orb interior so it cleanly cuts/masks the tucked SVG */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 z-[1] h-[82%] aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F9F2E9]"
      />

      {/* CrystalizedBall WebGL Background (renders glowing rim over the cut edge) */}
      <div className="pointer-events-none absolute inset-0 z-[2] opacity-100">
        <CrystalizedBall
          preset="eclipse"
          theme="light"
          color="#06B6D4"
          size={0.84}
          crackle={0.9}
          fill={0.55}
          interactive
          hoverStrength={0.7}
          strands={6}
          flares={0.8}
          glow={1.15}
          sparks={0.7}
          particleCount={12000}
          motion="rise"
          particleShape="square"
          depth={0.6}
          sway={0.5}
          twinkle={0.5}
          haze={0.65}
          dustSpeed={1}
          speed={1}
          intro
          paused={false}
        />
      </div>

      {/* Light center scrim so text stays sharp while the outer orb ring stays vivid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[3]"
        style={{
          background:
            'radial-gradient(ellipse 46% 42% at 50% 48%, rgba(249, 242, 233, 0.55) 0%, transparent 72%)',
        }}
      />

      {/* Left & Right Die-Cut Floating Graphic Stickers (desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-5 top-24 z-[4] hidden xl:flex flex-col gap-5"
      >
        <div className="-rotate-6 rounded-xl border-[2.5px] border-[#3E3A3C] bg-[#FED41A] px-3.5 py-2 shadow-[0_5px_0_#3E3A3C]">
          <span className="font-mono text-sm font-black text-[#3E3A3C]">&lt;/&gt; CLEAN CODE</span>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-5 top-22 z-[4] hidden xl:flex items-center gap-2.5"
      >
        <div className="rotate-3 rounded-xl border-[2.5px] border-[#3E3A3C] bg-[#fb7185] px-3.5 py-1.5 shadow-[0_5px_0_#3E3A3C]">
          <span className="font-mono text-xs font-black text-[#F9F2E9]">{'{ API: "FAST" }'}</span>
        </div>
        <div className="-rotate-3 rounded-xl border-[2.5px] border-[#3E3A3C] bg-[#22d3ee] px-3.5 py-1.5 shadow-[0_5px_0_#3E3A3C]">
          <span className="font-heading text-[11px] font-black uppercase tracking-wider text-[#3E3A3C]">
            🚀 Idea → Launch
          </span>
        </div>
      </div>

      {/* Right Side Empty Space: Vapor Type Rotating Industries + Torn-Paper Cut Code Logo underneath */}
      <div className="pointer-events-auto absolute right-[2%] top-[54%] z-[6] hidden w-[250px] -translate-y-1/2 flex-col items-center text-center xl:right-[3.5%] xl:flex xl:w-[275px]">
        <p className="font-heading text-[11px] font-black uppercase tracking-[0.18em] text-[#716D71]">
          Website &amp; Automation for
        </p>
        <div className="my-1.5 flex h-[72px] w-full items-center justify-center">
          <VaporType
            words={['E-commerce', 'SaaS Dashboard', 'Real Estate', 'Booking App', 'Business Website']}
            intervalMs={2800}
            className="font-heading text-2xl font-black leading-[1.08] tracking-tight xl:text-[31px]"
          />
        </div>
        <Link
          href="#services"
          className="inline-flex -rotate-1 items-center gap-1.5 rounded-xl border-[2.5px] border-[#3E3A3C] bg-[#22d3ee] px-4 py-2 text-xs font-black text-[#3E3A3C] shadow-[0_4px_0_#3E3A3C] transition-all hover:-translate-y-0.5 hover:bg-[#FED41A]"
        >
          <span>Explore Services</span>
          <ArrowRight className="h-3.5 w-3.5 text-[#3E3A3C]" />
        </Link>

        {/* Torn-paper cutout hole with Animated Code Logo under Explore Services */}
        <div aria-hidden="true" className="pointer-events-none relative mt-5 h-[180px] w-[180px] xl:h-[205px] xl:w-[205px]">
          <svg
            viewBox="0 0 400 400"
            className="h-full w-full drop-shadow-[0_10px_20px_rgba(62,58,60,0.2)]"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="cavity-depth-right" cx="50%" cy="48%" r="55%">
                <stop offset="0%" stopColor="#2B2538" />
                <stop offset="70%" stopColor="#1A1624" />
                <stop offset="100%" stopColor="#0E0C14" />
              </radialGradient>
            </defs>
            <path
              d="M90,58 L120,40 L148,54 L176,34 L204,48 L234,32 L262,50 L290,38 L314,60 L342,78 L350,108 L370,136 L356,168 L372,200 L354,232 L362,264 L338,292 L324,324 L292,336 L264,356 L232,344 L200,362 L168,346 L138,356 L110,334 L82,324 L64,294 L42,268 L56,236 L34,202 L50,170 L40,138 L62,110 L64,78 Z"
              fill="#FFFFFF"
              stroke="#E6D9D2"
              strokeWidth="2"
            />
            <path
              d="M98,68 L122,52 L146,64 L172,46 L198,58 L226,44 L252,60 L278,48 L302,68 L328,84 L336,112 L354,136 L342,166 L356,196 L340,226 L348,256 L326,282 L314,312 L286,324 L260,342 L230,332 L202,348 L172,334 L144,344 L118,324 L92,316 L76,288 L56,264 L68,234 L48,204 L62,174 L52,144 L72,118 L74,88 Z"
              fill="url(#cavity-depth-right)"
            />
          </svg>
          <div
            className="absolute inset-0 overflow-hidden"
            style={{
              clipPath:
                'polygon(0% 0%, 100% 0%, 100% 62%, 86% 74%, 76% 84%, 52% 88%, 28% 82%, 14% 70%, 0% 56%)',
            }}
          >
            <Image
              src="/images/code_logo_animated.svg"
              alt=""
              width={400}
              height={400}
              className="h-full w-full -rotate-6 scale-[0.94] drop-shadow-[0_12px_16px_rgba(0,0,0,0.45)]"
            />
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-4xl px-4 text-center sm:px-6">
        {/* Single Page H1 with Fatty High-Graphic Sticker Words */}
        <h1 className="font-heading mx-auto max-w-3xl text-3xl font-black tracking-tight text-[#3E3A3C] sm:text-4xl lg:text-[46px] lg:leading-[1.15]">
          Full-Stack Developer for{' '}
          <span className="mt-1.5 inline-flex flex-wrap items-center justify-center gap-2.5 align-middle">
            <span className="inline-flex -rotate-2 items-center gap-1.5 rounded-xl border-[2.5px] border-[#3E3A3C] bg-[#22d3ee] px-3.5 py-0.5 text-2xl font-black text-[#3E3A3C] shadow-[0_5px_0_#3E3A3C] sm:text-4xl lg:text-[41px]">
              <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0 sm:h-7 sm:w-7" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <circle cx="12" cy="12" r="2.2" fill="currentColor" />
                <ellipse cx="12" cy="12" rx="10" ry="4" />
                <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
                <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
              </svg>
              React
            </span>
            <span className="inline-flex rotate-2 items-center gap-1.5 rounded-xl border-[2.5px] border-[#3E3A3C] bg-[#ec4899] px-3.5 py-0.5 text-2xl font-black text-[#F9F2E9] shadow-[0_5px_0_#3E3A3C] sm:text-4xl lg:text-[41px]">
              <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0 sm:h-7 sm:w-7" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                <path d="M5 18V6l14 12V6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Next.js
            </span>
            <span className="text-[#3E3A3C]">&amp;</span>
            <span className="inline-flex -rotate-1 items-center gap-1.5 rounded-xl border-[2.5px] border-[#3E3A3C] bg-[#a3e635] px-3.5 py-0.5 text-2xl font-black text-[#3E3A3C] shadow-[0_5px_0_#3E3A3C] sm:text-4xl lg:text-[41px]">
              <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0 sm:h-7 sm:w-7" fill="none" stroke="currentColor" strokeWidth="2.3" aria-hidden="true">
                <path d="M12 2l8.5 5v10L12 22l-8.5-5V7L12 2z" strokeLinejoin="round" />
                <path d="M9.5 14.5V9.5l5 5V9.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Node.js
            </span>
          </span>{' '}
          <span className="mt-1.5 inline-block">Web Apps</span>
        </h1>

        {/* Subtext */}
        <p className="mx-auto mt-4 max-w-xl text-sm font-bold leading-relaxed text-[#716D71] sm:text-base">
          {siteConfig.hero.subtext}
        </p>

        {/* Primary & Secondary CTAs */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <Link
            href={siteConfig.hero.primaryCta.href}
            className="inline-flex h-10 items-center gap-2 rounded-full border-[2.5px] border-[#3E3A3C] bg-[#ec4899] px-6 text-xs font-black text-[#F9F2E9] shadow-[0_4px_0_#3E3A3C] transition-all hover:-translate-y-0.5 hover:bg-[#fb7185] sm:text-sm"
          >
            <span>{siteConfig.hero.primaryCta.label}</span>
          </Link>
          <Link
            href={siteConfig.hero.secondaryCta.href}
            className="inline-flex h-10 items-center gap-2 rounded-full border-[2.5px] border-[#3E3A3C] bg-[#FED41A] px-6 text-xs font-black text-[#3E3A3C] shadow-[0_4px_0_#3E3A3C] transition-all hover:-translate-y-0.5 hover:bg-[#22d3ee] sm:text-sm"
          >
            <span>{siteConfig.hero.secondaryCta.label}</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#3E3A3C]" />
          </Link>
        </div>

        {/* Centered Floating White AI Chatbot / Audit Card */}
        <Effect fade slide={{ direction: 'up', offset: 18 }} delay={0.3}>
          <form
            onSubmit={handleAskAI}
            autoComplete="off"
            className="mx-auto mt-6 max-w-2xl rounded-[24px] border border-[#E6D9D2] bg-white/95 p-3 text-left shadow-[0_18px_48px_rgba(62,58,60,0.12)] backdrop-blur-md transition-shadow focus-within:border-[#3E3A3C]/40 focus-within:ring-2 focus-within:ring-[#3E3A3C]/10 sm:p-3.5"
          >
            {/* Expandable Gemini AI Chat History */}
            {(messages.length > 0 || loading || errorMsg || showEnquiryForm) && (
              <div className="mb-4 border-b border-[#111111]/10 pb-3.5">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="font-apple inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#111111]/60">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#2F6BFF]" />
                    Bachelor AI Growth Consultant
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setShowEnquiryForm((prev) => !prev)
                        setEnquiryStatus(null)
                      }}
                      className="inline-flex items-center gap-1 rounded-full bg-[#2F6BFF]/12 px-2.5 py-0.5 text-[11px] font-semibold text-[#2F6BFF] transition-colors hover:bg-[#2F6BFF]/20"
                    >
                      {showEnquiryForm ? 'Close Form' : 'Quick Enquiry'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        syncChatSummary(messages, 'completed')
                        sessionIdRef.current = `chat_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`
                        setMessages([])
                        setErrorMsg(null)
                        setShowEnquiryForm(false)
                      }}
                      className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium text-[#111111]/55 transition-colors hover:bg-[#111111]/5 hover:text-[#09090B]"
                    >
                      <X className="h-3 w-3" />
                      Clear
                    </button>
                  </div>
                </div>

                {showEnquiryForm && (
                  <div className="mb-3 rounded-2xl border border-[#111111]/12 bg-[#F5F5F7] p-3">
                    <p className="text-[11px] font-semibold text-[#09090B]">
                      Request a Free Strategy Audit &amp; Callback
                    </p>
                    <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                      <input
                        type="text"
                        value={enquiryName}
                        onChange={(e) => setEnquiryName(e.target.value)}
                        placeholder="Your Name"
                        className="rounded-xl border border-[#111111]/15 bg-white px-3 py-1.5 text-xs text-[#09090B] outline-none focus:border-[#2F6BFF]"
                      />
                      <input
                        type="email"
                        value={enquiryEmail}
                        onChange={(e) => setEnquiryEmail(e.target.value)}
                        placeholder="Email Address"
                        className="rounded-xl border border-[#111111]/15 bg-white px-3 py-1.5 text-xs text-[#09090B] outline-none focus:border-[#2F6BFF]"
                      />
                      <input
                        type="text"
                        value={enquiryCity}
                        onChange={(e) => setEnquiryCity(e.target.value)}
                        placeholder="City & Business"
                        className="rounded-xl border border-[#111111]/15 bg-white px-3 py-1.5 text-xs text-[#09090B] outline-none focus:border-[#2F6BFF]"
                      />
                    </div>
                    {enquiryStatus && (
                      <p className="mt-1.5 text-[11px] text-red-600">{enquiryStatus}</p>
                    )}
                    <div className="mt-2 flex justify-end">
                      <button
                        type="button"
                        onClick={handleQuickEnquiry}
                        disabled={enquirySending}
                        className="rounded-full bg-[#09090B] px-4 py-1.5 text-[11px] font-bold text-white transition-colors hover:bg-[#2F6BFF] hover:text-white disabled:opacity-60"
                      >
                        {enquirySending ? 'Sending...' : 'Send Enquiry'}
                      </button>
                    </div>
                  </div>
                )}

                <div
                  ref={chatScrollRef}
                  className="max-h-[210px] space-y-2.5 overflow-y-auto pr-1"
                >
                  {messages.map((msg, idx) => (
                    <div
                      key={idx}
                      className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2 text-xs leading-relaxed sm:text-[13px] ${
                          msg.role === 'user'
                            ? 'bg-[#09090B] text-white'
                            : 'border border-[#111111]/10 bg-[#F4F7F9] text-[#09090B]'
                        }`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  ))}

                  {loading && (
                    <div className="flex justify-start">
                      <div className="inline-flex items-center gap-2 rounded-2xl border border-[#111111]/10 bg-[#F4F7F9] px-3.5 py-2 text-xs text-[#111111]/70">
                        <Loader2 className="h-3.5 w-3.5 animate-spin text-[#2F6BFF]" />
                        <span>Thinking...</span>
                      </div>
                    </div>
                  )}

                  {errorMsg && (
                    <p className="rounded-xl bg-red-50 px-3 py-2 text-xs text-red-700">
                      {errorMsg}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Clean Chatbot Input + Send Button */}
            <div className="flex items-center gap-3">
              <label htmlFor="hero-city-input" className="sr-only">
                Ask any question about React, Next.js, Node.js, MongoDB, or your project
              </label>
              <input
                id="hero-city-input"
                type="text"
                name="dr-ai-chat-input"
                autoComplete="off"
                value={cityQuery}
                onChange={(e) => setCityQuery(e.target.value)}
                placeholder="Ask about React, Next.js, Node.js, MongoDB, or your project..."
                className="min-w-0 flex-1 bg-transparent py-1.5 text-sm font-medium text-[#09090B] placeholder:text-[#111111]/45 outline-none focus:outline-none focus-visible:outline-none"
              />

              <Magnetic strength={0.18}>
                <Shine enableOnHover className="rounded-full">
                  <button
                    type="submit"
                    disabled={loading || !cityQuery.trim()}
                    aria-label="Send message"
                    className="inline-flex h-9 shrink-0 items-center gap-2 rounded-full bg-[#ec4899] px-5 text-xs font-extrabold text-white shadow-[0_8px_20px_rgba(236,72,153,0.28)] transition-all hover:-translate-y-0.5 hover:bg-[#fb7185] disabled:cursor-not-allowed"
                  >
                    <span>{loading ? 'Sending...' : 'Send'}</span>
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </Shine>
              </Magnetic>
            </div>
          </form>
        </Effect>

        {/* Trust Line Below Card */}
        <Effect fade slide={{ direction: 'up', offset: 10 }} delay={0.45}>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            {siteConfig.hero.chips.map((chip, idx) => {
              const solidPills = [
                { bg: '#22d3ee', text: '#3E3A3C' },
                { bg: '#ec4899', text: '#F9F2E9' },
                { bg: '#a3e635', text: '#3E3A3C' },
                { bg: '#FED41A', text: '#3E3A3C' },
                { bg: '#fb7185', text: '#F9F2E9' },
              ]
              const st = solidPills[idx % solidPills.length]
              return (
                <span
                  key={chip}
                  className="inline-flex items-center gap-2 rounded-full border-2 border-[#3E3A3C] px-3.5 py-1 text-[11px] font-black shadow-[0_3px_0_#3E3A3C]"
                  style={{ backgroundColor: st.bg, color: st.text }}
                >
                  {chip}
                </span>
              )
            })}
          </div>
        </Effect>
      </div>
    </section>
  )
}

'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Loader2, Send, X } from 'lucide-react'
import { useReducedMotion } from 'motion/react'
import { Effect } from '@animate-ui/react/primitives/effects/effect'
import { Magnetic } from '@animate-ui/react/primitives/effects/magnetic'
import { Shine } from '@animate-ui/react/primitives/effects/shine'
import TechText from '@/components/reactbits/TechText'
import StrokeText from '@/components/reactbits/StrokeText'
import LiquidSandFog from '@/components/reactbits/LiquidSandFog'
import { siteConfig } from '@/content/site'

const rotatingStrokeLines = [
  'Four services. One goal: more enquiries for your business.',
  'See how a Google search becomes a customer call.',
  'Real businesses. Real growth in calls and bookings.',
  'A simple 4-step path from first visit to steady leads.',
  '16+ years of building websites that bring business.',
  'Ready to turn your website into a lead engine?',
] as const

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
  const [lineIndex, setLineIndex] = useState(0)
  const [idleTechLine, setIdleTechLine] = useState<0 | 1>(0)
  const [hoveredTechLine, setHoveredTechLine] = useState<0 | 1 | null>(null)
  const prefersReducedMotion = useReducedMotion()

  const activeTechLine = hoveredTechLine ?? idleTechLine

  useEffect(() => {
    if (prefersReducedMotion) return undefined
    const timer = setInterval(() => {
      setLineIndex((prev) => (prev + 1) % rotatingStrokeLines.length)
    }, 4400)
    return () => clearInterval(timer)
  }, [prefersReducedMotion])

  useEffect(() => {
    if (prefersReducedMotion || hoveredTechLine !== null) return undefined
    const timer = setInterval(() => {
      setIdleTechLine((prev) => (prev === 0 ? 1 : 0))
    }, 7000)
    return () => clearInterval(timer)
  }, [prefersReducedMotion, hoveredTechLine])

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
          text: `Thank you, ${savedName}! Your enquiry for ${savedCity} has been sent. Ranu Patel's team will reach out to ${savedEmail} shortly with your personalised audit.`,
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
      className="relative flex min-h-[700px] flex-col items-center justify-center overflow-hidden pb-28 pt-32 sm:min-h-[760px] sm:pb-36 sm:pt-40"
      style={{
        background: `
          radial-gradient(ellipse 65% 42% at 50% 66%, rgba(145, 198, 58, 0.11), transparent 72%),
          radial-gradient(ellipse 95% 60% at 50% 48%, color-mix(in srgb, #1A3548 22%, transparent), transparent 78%),
          linear-gradient(180deg, #FFFFFF 0%, #FFFFFF 16%, color-mix(in srgb, #1A3548 16%, #FFFFFF) 38%, color-mix(in srgb, #1A3548 54%, #FFFFFF) 58%, #1A3548 78%, #0F2230 100%)
        `,
      }}
    >
      {/* Glowing Liquid Fog + Cursor Sand/Air Turbulence Background */}
      <LiquidSandFog />

      <div className="relative z-10 mx-auto w-full max-w-4xl px-4 text-center sm:px-6">
        {/* Centered Headline (TechText — Text Unchanged) */}
        <h1 className="sr-only">{siteConfig.hero.h1}</h1>
        <div className="font-heading mx-auto max-w-3xl space-y-0.5">
          <div
            className="h-[64px] w-full sm:h-[78px]"
            onMouseEnter={() => setHoveredTechLine(0)}
            onMouseLeave={() => setHoveredTechLine(null)}
          >
            <TechText
              text="Your website should"
              align="center"
              fontWeight={700}
              fontSize={56}
              color="#0F2230"
              accentColor="#91C63A"
              reveal={activeTechLine === 0 ? 'letter' : 'off'}
              selection={activeTechLine === 0}
              sweep={activeTechLine === 0}
              labels={false}
              dashLength={4}
              dashGap={2}
              specks={6}
              intro="none"
              introDuration={2}
              clickKick
              guides={false}
            />
          </div>
          <div
            className="h-[64px] w-full sm:h-[78px]"
            onMouseEnter={() => setHoveredTechLine(1)}
            onMouseLeave={() => setHoveredTechLine(null)}
          >
            <TechText
              text="work as hard as you do."
              align="center"
              fontWeight={700}
              fontSize={56}
              color="#0F2230"
              accentColor="#91C63A"
              reveal={activeTechLine === 1 ? 'letter' : 'off'}
              selection={activeTechLine === 1}
              sweep={activeTechLine === 1}
              labels={false}
              dashLength={4}
              dashGap={2}
              specks={6}
              intro="none"
              introDuration={2}
              clickKick
              guides={false}
            />
          </div>
        </div>

        {/* Centered Rotating StrokeText (Clean Professional Navy Typography) */}
        <div className="mx-auto mt-3 flex min-h-[40px] max-w-2xl items-center justify-center">
          <StrokeText
            key={lineIndex}
            text={rotatingStrokeLines[lineIndex]}
            strokeColor="#1A3548"
            fillColor="#0F2230"
            strokeStyle="solid"
            strokeWidth={0.65}
            drawDuration={1.15}
            fillDelay={0.12}
            stagger={0.02}
            ease="power2.out"
            trigger="mount"
            fillMode="wipe"
            wipeFrom="left"
            fontSize={21}
            fontWeight={500}
            letterSpacing={-0.2}
            hoverRedraw={true}
          />
        </div>

        {/* Centered Floating White AI Chatbot / Audit Card */}
        <Effect fade slide={{ direction: 'up', offset: 18 }} delay={0.3}>
          <form
            onSubmit={handleAskAI}
            autoComplete="off"
            className="mx-auto mt-8 max-w-3xl rounded-[28px] border border-[#1A3548]/12 bg-white p-5 text-left shadow-[0_28px_70px_rgba(15,34,48,0.28)] transition-shadow focus-within:border-[#1A3548]/30 focus-within:ring-2 focus-within:ring-[#1A3548]/15 sm:p-6"
          >
            {/* Expandable Gemini AI Chat History */}
            {(messages.length > 0 || loading || errorMsg || showEnquiryForm) && (
              <div className="mb-4 border-b border-[#1A3548]/10 pb-3.5">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="font-apple inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#1A3548]/60">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#91C63A]" />
                    RP AI Growth Consultant
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setShowEnquiryForm((prev) => !prev)
                        setEnquiryStatus(null)
                      }}
                      className="inline-flex items-center gap-1 rounded-full bg-[#91C63A]/20 px-2.5 py-0.5 text-[11px] font-semibold text-[#0F2230] transition-colors hover:bg-[#91C63A]/35"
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
                      className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium text-[#1A3548]/55 transition-colors hover:bg-[#1A3548]/5 hover:text-[#0F2230]"
                    >
                      <X className="h-3 w-3" />
                      Clear
                    </button>
                  </div>
                </div>

                {showEnquiryForm && (
                  <div className="mb-3 rounded-2xl border border-[#1A3548]/12 bg-[#F7F9FA] p-3">
                    <p className="text-[11px] font-semibold text-[#0F2230]">
                      Request a Free Strategy Audit &amp; Callback
                    </p>
                    <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                      <input
                        type="text"
                        value={enquiryName}
                        onChange={(e) => setEnquiryName(e.target.value)}
                        placeholder="Your Name"
                        className="rounded-xl border border-[#1A3548]/15 bg-white px-3 py-1.5 text-xs text-[#0F2230] outline-none focus:border-[#91C63A]"
                      />
                      <input
                        type="email"
                        value={enquiryEmail}
                        onChange={(e) => setEnquiryEmail(e.target.value)}
                        placeholder="Email Address"
                        className="rounded-xl border border-[#1A3548]/15 bg-white px-3 py-1.5 text-xs text-[#0F2230] outline-none focus:border-[#91C63A]"
                      />
                      <input
                        type="text"
                        value={enquiryCity}
                        onChange={(e) => setEnquiryCity(e.target.value)}
                        placeholder="City & Business"
                        className="rounded-xl border border-[#1A3548]/15 bg-white px-3 py-1.5 text-xs text-[#0F2230] outline-none focus:border-[#91C63A]"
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
                        className="rounded-full bg-[#0F2230] px-4 py-1.5 text-[11px] font-bold text-white transition-colors hover:bg-[#91C63A] hover:text-[#0F2230] disabled:opacity-60"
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
                            ? 'bg-[#0F2230] text-white'
                            : 'border border-[#1A3548]/10 bg-[#F4F7F9] text-[#0F2230]'
                        }`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  ))}

                  {loading && (
                    <div className="flex justify-start">
                      <div className="inline-flex items-center gap-2 rounded-2xl border border-[#1A3548]/10 bg-[#F4F7F9] px-3.5 py-2 text-xs text-[#1A3548]/70">
                        <Loader2 className="h-3.5 w-3.5 animate-spin text-[#91C63A]" />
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
                Ask any question about SEO, Google Business Profile, or websites
              </label>
              <input
                id="hero-city-input"
                type="text"
                name="rp-ai-chat-input"
                autoComplete="off"
                value={cityQuery}
                onChange={(e) => setCityQuery(e.target.value)}
                placeholder="Ask anything about SEO, GBP, websites, or your business..."
                className="min-w-0 flex-1 bg-transparent py-2 text-base font-medium text-[#0F2230] placeholder:text-[#1A3548]/45 outline-none focus:outline-none focus-visible:outline-none"
              />

              <Magnetic strength={0.18}>
                <Shine enableOnHover>
                  <button
                    type="submit"
                    disabled={loading || !cityQuery.trim()}
                    aria-label="Send message"
                    className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-[#91C63A] px-6 text-xs font-extrabold text-[#0F2230] shadow-[0_8px_22px_rgba(145,198,58,0.35)] transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 sm:text-sm"
                  >
                    <span>{loading ? 'Sending...' : 'Send'}</span>
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </Shine>
              </Magnetic>
            </div>
          </form>
        </Effect>

        {/* Credential Line Below Card */}
        <Effect fade slide={{ direction: 'up', offset: 10 }} delay={0.45}>
          <p className="mt-7 text-xs font-medium text-[#F1F1F1]/80 sm:text-sm">
            {siteConfig.hero.chips.join(' • ')}
          </p>
        </Effect>
      </div>
    </section>
  )
}

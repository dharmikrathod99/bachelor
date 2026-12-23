'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { MessageCircle, X } from 'lucide-react'

export default function DigitalGrowthStudioClient() {
  const [chatOpen, setChatOpen] = useState(false)
  const [iframeHeight, setIframeHeight] = useState<number>(6250)
  const iframeRef = useRef<HTMLIFrameElement>(null)

  useEffect(() => {
    const iframe = iframeRef.current
    if (!iframe) return

    let observer: ResizeObserver | null = null
    let intervalId: ReturnType<typeof setInterval> | null = null

    const cleanAndMeasure = () => {
      try {
        const doc = iframe.contentDocument
        if (!doc) return

        // Hide the mockup's duplicate green header & top strip since those items are moved above
        const header = doc.querySelector('header')
        if (header) {
          header.style.display = 'none'
          const prev = header.previousElementSibling as HTMLElement | null
          if (prev && prev.textContent?.includes('WhatsApp-first Digital Growth Studio')) {
            prev.style.display = 'none'
          }
        }

        // Hide the mockup's duplicate green footer (main website Footer is shown below)
        const footer = doc.querySelector('footer')
        if (footer) {
          footer.style.display = 'none'
        }

        // Hide the mockup's broken inner floating chat button (our working Digital Dukaan Desk button replaces it)
        const innerChatBtn = doc.querySelector('a[aria-label="Open Digital Dukaan chat"]') as HTMLElement | null
        if (innerChatBtn) {
          innerChatBtn.style.display = 'none'
        }

        // Replace broken /_blob/ character image paths with local public /studio/*.jpg assets
        const blobToLocal: Record<string, string> = {
          b3a850228d405aaa6365651490e2cb2d: '/studio/pizza-bhai.jpg',
          '7f647daa81908f1e6516b12b4f3a5d57': '/studio/burger-boss.jpg',
          '1f21807ee1a510da27c3808beef336f0': '/studio/chai-chacha.jpg',
          '1dd4557b110a7024907fa8975250e5fe': '/studio/cola-queen.jpg',
          '0ae433ae71f018f8f5e058d36368d3af': '/studio/coffee-ceo.jpg',
          '3778807eb5d3e575772b8a42a396dbda': '/studio/shopping-seth.jpg',
          '200a03dca917c24d58a8c4e84b5df77e': '/studio/trophy-tau.jpg',
          cb0c62788f0fc07b8d1afe53bd60a38b: '/studio/notebook-nani.jpg',
        }
        doc.querySelectorAll('img').forEach((img) => {
          const src = img.getAttribute('src') || ''
          for (const [hash, localPath] of Object.entries(blobToLocal)) {
            if (src.includes(hash)) {
              img.setAttribute('src', localPath)
              break
            }
          }
        })

        const nextHeight = Math.max(
          doc.body?.scrollHeight || 0,
          doc.documentElement?.scrollHeight || 0
        )
        if (nextHeight > 600) {
          setIframeHeight(nextHeight)
        }
      } catch {
        // Ignore transient access errors while unpacking
      }
    }

    const onLoad = () => {
      cleanAndMeasure()
      try {
        const doc = iframe.contentDocument
        if (doc?.documentElement && typeof ResizeObserver !== 'undefined') {
          observer?.disconnect()
          observer = new ResizeObserver(cleanAndMeasure)
          observer.observe(doc.documentElement)
          if (doc.body) observer.observe(doc.body)
        }
      } catch {
        // Fallback polling below handles height updates
      }
    }

    iframe.addEventListener('load', onLoad)
    intervalId = setInterval(cleanAndMeasure, 500)
    const stopPolling = setTimeout(() => {
      if (intervalId) clearInterval(intervalId)
    }, 15000)

    return () => {
      iframe.removeEventListener('load', onLoad)
      observer?.disconnect()
      if (intervalId) clearInterval(intervalId)
      clearTimeout(stopPolling)
    }
  }, [])

  return (
    <main className="relative w-full bg-[#0E3226] pt-16">
      {/* Minimal Studio Strip (left-side text only, matching original mockup top bar) */}
      <div className="border-b border-[#D5A65A]/30 bg-[#0E3226] text-[#E9D3A6]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-xs sm:px-6 lg:px-8">
          <span>Ahmedabad · Pan-India · WhatsApp-first Digital Growth Studio</span>
          <span>हिंदी · English · ગુજરાતી</span>
        </div>
      </div>

      {/* Exact 1:1 Digital Dukaan – Homepage Desktop Mockup (without duplicate inner navbar) */}
      <iframe
        ref={iframeRef}
        src="/studio/homepage-desktop.html"
        title="Bachelor Digital Growth Studio – Homepage"
        scrolling="no"
        style={{ height: `${iframeHeight}px` }}
        className="block min-h-[calc(100dvh-120px)] w-full border-0 bg-[#0E3226]"
      />

      {/* Digital Dukaan Desk – Character Chatbot Popup */}
      <AnimatePresence>
        {chatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-20 right-5 z-50 h-[min(780px,calc(100dvh-104px))] w-[min(420px,calc(100vw-40px))] overflow-hidden rounded-2xl border border-[#111111]/15 bg-white shadow-[0_24px_70px_rgba(9,9,11,0.28)]"
          >
            <iframe
              src="/studio/dukaan-desk-chatbot.html"
              title="Digital Dukaan Desk – Character Chatbot"
              className="h-full w-full border-0 bg-white"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Chatbot Launcher */}
      <button
        type="button"
        onClick={() => setChatOpen((prev) => !prev)}
        aria-label={chatOpen ? 'Close Digital Dukaan Desk chatbot' : 'Open Digital Dukaan Desk chatbot'}
        aria-expanded={chatOpen}
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-[#09090B] px-5 py-3 text-xs font-extrabold text-white shadow-[0_14px_34px_rgba(9,9,11,0.28)] transition-all hover:-translate-y-0.5 hover:bg-[#2F6BFF] hover:text-white"
      >
        {chatOpen ? (
          <>
            <X className="h-4 w-4" />
            <span>Close Desk</span>
          </>
        ) : (
          <>
            <MessageCircle className="h-4 w-4 text-[#2F6BFF]" />
            <span>Digital Dukaan Desk</span>
          </>
        )}
      </button>
    </main>
  )
}

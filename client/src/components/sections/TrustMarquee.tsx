import { BadgeCheck } from 'lucide-react'
import { siteConfig } from '@/content/site'

export default function TrustMarquee() {
  return (
    <section
      aria-label="Tools and Certifications"
      className="relative z-20 -mt-12 rounded-t-[40px] bg-white pb-16 pt-12 shadow-[0_-20px_50px_rgba(15,34,48,0.14)] sm:rounded-t-[56px] sm:pb-20 sm:pt-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-bold uppercase tracking-[0.16em] text-[#1A3548]/65">
          Trusted Tools &amp; Platforms Used Across Client Campaigns
        </p>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {siteConfig.trustStrip.map((item) => (
            <div
              key={item}
              className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-[#1A3548]/10 bg-[#F1F1F1]/70 px-3 py-4 text-center transition-colors hover:border-[#91C63A]"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#91C63A]/20 text-[#1A3548]">
                <BadgeCheck className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-xs font-bold text-[#1A3548]">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

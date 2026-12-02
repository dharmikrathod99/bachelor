import { CheckCircle2 } from 'lucide-react'
import { siteConfig } from '@/content/site'

export default function ResearchExpertiseSection() {
  return (
    <section className="relative z-10 -mt-8 rounded-t-[36px] bg-[#F1F1F1] pb-24 pt-16 sm:rounded-t-[48px] sm:pb-28 sm:pt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[#1A3548] sm:text-3xl">
            {siteConfig.researchFocus.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#1A3548]/75 sm:text-base">
            {siteConfig.researchFocus.description}
          </p>
        </div>

        <div className="mt-12 text-center">
          <h3 className="font-heading text-xl font-extrabold text-[#1A3548] sm:text-2xl">
            {siteConfig.researchFocus.expertiseTitle}
          </h3>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {siteConfig.about.expertiseTags.map((tag) => (
              <div
                key={tag}
                className="inline-flex items-center gap-2 rounded-xl border border-[#1A3548]/12 bg-white px-4 py-2.5 text-xs font-bold text-[#1A3548] shadow-sm sm:text-sm"
              >
                <CheckCircle2 className="h-4 w-4 text-[#91C63A]" aria-hidden="true" />
                <span>{tag}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

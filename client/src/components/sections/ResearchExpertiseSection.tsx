import { CheckCircle2 } from 'lucide-react'
import {
  CornerBracketCard,
  IndustrySectionHeader,
} from '@/components/ui/IndustryStylePrimitives'
import { siteConfig } from '@/content/site'

export default function ResearchExpertiseSection() {
  return (
    <section className="relative z-40 -mt-10 rounded-t-[40px] bg-white pb-24 pt-16 text-[#09090B] shadow-[0_-18px_45px_rgba(5,7,15,0.08)] sm:rounded-t-[56px] sm:pb-28 sm:pt-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <IndustrySectionHeader
          eyebrowTitle="Research & Expertise"
          headline={siteConfig.researchFocus.title}
          subtitle={siteConfig.researchFocus.description}
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.about.expertiseTags.map((tag) => (
            <CornerBracketCard key={tag} className="flex items-center gap-3 py-5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#09090B] text-[#2F6BFF]">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="font-apple text-sm font-bold tracking-[-0.01em] text-[#111827]">
                {tag}
              </span>
            </CornerBracketCard>
          ))}
        </div>
      </div>
    </section>
  )
}

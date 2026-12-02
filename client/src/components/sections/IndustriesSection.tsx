import { siteConfig } from '@/content/site'

export default function IndustriesSection() {
  return (
    <section id="industries" className="relative z-10 -mt-8 rounded-t-[36px] bg-white pb-24 pt-16 sm:rounded-t-[48px] sm:pb-28 sm:pt-20">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[#1A3548] sm:text-3xl">
          Who I Work Best With
        </h2>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {siteConfig.industries.map((industry) => (
            <span
              key={industry}
              className="rounded-xl border border-[#1A3548]/12 bg-[#F1F1F1]/60 px-4 py-2.5 text-xs font-bold text-[#1A3548] shadow-sm transition-colors hover:border-[#91C63A] sm:text-sm"
            >
              {industry}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

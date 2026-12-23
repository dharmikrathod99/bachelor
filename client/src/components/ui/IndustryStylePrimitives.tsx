import type { ReactNode } from 'react'

export function IndustrySectionHeader({
  eyebrowTitle,
  headline,
  subtitle,
  dark = false,
}: {
  eyebrowTitle: string
  headline: string
  subtitle?: string
  dark?: boolean
}) {
  return (
    <>
      <div className={`border-b pb-5 text-center ${dark ? 'border-white/10' : 'border-[#111111]/10'}`}>
        <h2
          className={`font-apple text-2xl font-semibold tracking-[-0.03em] sm:text-3xl ${
            dark ? 'text-white' : 'text-[#09090B]'
          }`}
        >
          {eyebrowTitle}
        </h2>
      </div>

      <div className="mt-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
        <h3
          className={`font-apple max-w-xl text-3xl font-bold leading-[1.15] tracking-[-0.03em] sm:text-4xl ${
            dark ? 'text-white' : 'text-[#111827]'
          }`}
        >
          {headline}
        </h3>
        {subtitle && (
          <p
            className={`max-w-md text-sm leading-relaxed sm:text-[15px] ${
              dark ? 'text-white/65' : 'text-[#4B5563]'
            }`}
          >
            {subtitle}
          </p>
        )}
      </div>
    </>
  )
}

export function CornerBracketCard({
  children,
  className = '',
  dark = false,
}: {
  children: ReactNode
  className?: string
  dark?: boolean
}) {
  const bracketColor = dark ? 'border-[#2F6BFF]' : 'border-[#111827]'

  return (
    <div
      className={`group relative border px-7 py-7 transition-colors duration-300 ${
        dark
          ? 'border-white/12 bg-white/[0.04] hover:border-white/25'
          : 'border-[#E5E7EB] bg-white hover:border-[#D1D5DB]'
      } ${className}`}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -left-[1px] -top-[1px] h-3.5 w-3.5 border-l-2 border-t-2 opacity-0 transition-all duration-300 ease-out group-hover:opacity-100 ${bracketColor}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -right-[1px] -top-[1px] h-3.5 w-3.5 border-r-2 border-t-2 opacity-0 transition-all duration-300 ease-out group-hover:opacity-100 ${bracketColor}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-[1px] -left-[1px] h-3.5 w-3.5 border-b-2 border-l-2 opacity-0 transition-all duration-300 ease-out group-hover:opacity-100 ${bracketColor}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-[1px] -right-[1px] h-3.5 w-3.5 border-b-2 border-r-2 opacity-0 transition-all duration-300 ease-out group-hover:opacity-100 ${bracketColor}`}
      />
      {children}
    </div>
  )
}

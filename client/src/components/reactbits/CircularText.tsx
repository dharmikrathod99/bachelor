'use client'

interface CircularTextProps {
  text: string
  className?: string
}

export default function CircularText({ text, className = '' }: CircularTextProps) {
  const letters = Array.from(text)

  return (
    <div
      className={`relative inline-flex h-28 w-28 items-center justify-center rounded-full select-none ${className}`}
      aria-label={text}
    >
      <div className="absolute inset-0 animate-[spin_18s_linear_infinite] motion-reduce:animate-none">
        {letters.map((letter, i) => {
          const deg = (360 / letters.length) * i
          return (
            <span
              key={i}
              style={{
                transform: `rotate(${deg}deg)`,
                transformOrigin: '0 56px',
              }}
              className="absolute left-1/2 top-0 text-[10px] font-bold uppercase tracking-widest text-[#91C63A]"
            >
              {letter}
            </span>
          )
        })}
      </div>
      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#91C63A]/40 bg-[#1A3548] text-xs font-extrabold text-[#F1F1F1]">
        RP
      </div>
    </div>
  )
}

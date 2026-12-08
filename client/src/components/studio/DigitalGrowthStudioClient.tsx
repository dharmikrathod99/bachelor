'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import type { AvatarLibrary } from '@bible-strong/avatar-core'
import { Avatar, type AvatarHandle } from '@bible-strong/avatar-react'
import freddyLibraryJson from '@/content/freddy-library.json'
import {
  leftStudioAvatars,
  rightStudioAvatars,
  type StudioAvatarConfig,
} from '@/content/studio-avatars'
import { siteConfig } from '@/content/site'

const freddyLibrary = freddyLibraryJson as unknown as AvatarLibrary

function StudioAvatarRailItem({
  item,
  isSelected,
  onSelect,
  align,
}: {
  item: StudioAvatarConfig
  isSelected: boolean
  onSelect: () => void
  align: 'left' | 'right'
}) {
  const avatarRef = useRef<AvatarHandle>(null)

  return (
    <button
      type="button"
      onClick={() => {
        avatarRef.current?.poke('bounce')
        onSelect()
      }}
      onMouseEnter={() => avatarRef.current?.poke('nod')}
      aria-pressed={isSelected}
      className={`group flex w-full items-center gap-3 rounded-2xl border p-2.5 text-left transition-all duration-300 ${
        align === 'right' ? 'lg:flex-row-reverse lg:text-right' : ''
      } ${
        isSelected
          ? 'border-[#91C63A] bg-white shadow-[0_14px_34px_rgba(15,34,48,0.12)] ring-2 ring-[#91C63A]/30'
          : 'border-[#1A3548]/10 bg-white/75 hover:border-[#1A3548]/25 hover:bg-white hover:shadow-md'
      }`}
    >
      {/* Live Bible Strong Avatar */}
      <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-visible">
        <Avatar
          ref={avatarRef}
          character={item.character}
          library={freddyLibrary}
          state={isSelected ? item.defaultState : 'idle'}
          face={isSelected ? item.defaultFace : undefined}
          size={56}
          followPointer={isSelected}
          settleAfterMs={isSelected ? 0 : 2800}
          ariaLabel={`${item.name} avatar`}
        />
      </div>

      {/* Character Name & Role */}
      <div className="min-w-0 flex-1">
        <p className="font-apple truncate text-sm font-bold tracking-[-0.02em] text-[#0F2230]">
          {item.name}
        </p>
        <p className="truncate text-[11px] font-medium text-[#1A3548]/65">
          {item.role}
        </p>
      </div>
    </button>
  )
}

export default function DigitalGrowthStudioClient() {
  const [mounted, setMounted] = useState(false)
  const [mode, setMode] = useState<'hi' | 'en'>('hi')
  const [selected, setSelected] = useState<StudioAvatarConfig>(leftStudioAvatars[0])

  useEffect(() => {
    setMounted(true)
  }, [])

  const activeImage = mode === 'en' ? selected.englishImage : selected.image
  const activeTagline = mode === 'en' ? selected.englishTagline : selected.tagline

  return (
    <main
      className="relative flex min-h-dvh w-full flex-col justify-between overflow-x-hidden pt-20 pb-5 lg:h-dvh lg:overflow-hidden lg:pb-6"
      style={{
        background: `
          radial-gradient(ellipse 60% 45% at 50% 48%, rgba(145, 198, 58, 0.10), transparent 72%),
          linear-gradient(180deg, #F7F9FA 0%, #EEF3F6 100%)
        `,
      }}
    >
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 sm:px-6 lg:px-8">
        {/* Compact Top Studio Title + Hindi / English Mode Switch */}
        <div className="mb-4 flex flex-col items-center justify-between gap-3 sm:flex-row lg:mb-5">
          <div className="text-center sm:text-left">
            <h1 className="font-apple text-2xl font-semibold tracking-[-0.03em] text-[#0F2230] sm:text-3xl">
              Digital Growth Studio
            </h1>
            <p className="mt-0.5 text-xs text-[#1A3548]/65 sm:text-sm">
              Choose your growth expert to explore what we can build for your business.
            </p>
          </div>

          <div
            role="group"
            aria-label="Language mode"
            className="font-apple inline-flex items-center rounded-full border border-[#1A3548]/12 bg-white/85 p-1 shadow-sm backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => setMode('hi')}
              aria-pressed={mode === 'hi'}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                mode === 'hi'
                  ? 'bg-[#0F2230] text-white shadow-sm'
                  : 'text-[#1A3548]/70 hover:text-[#0F2230]'
              }`}
            >
              Hindi
            </button>
            <button
              type="button"
              onClick={() => setMode('en')}
              aria-pressed={mode === 'en'}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                mode === 'en'
                  ? 'bg-[#91C63A] text-[#0F2230] shadow-sm'
                  : 'text-[#1A3548]/70 hover:text-[#0F2230]'
              }`}
            >
              English
            </button>
          </div>
        </div>

        {/* 3-Column Single-Screen Layout: 4 Left Avatars | Center Preview | 4 Right Avatars */}
        <div className="grid grid-cols-1 items-center gap-4 lg:grid-cols-12 lg:gap-6">
          {/* Left Vertical Column (4 Bible Strong Avatars) */}
          <div className="grid grid-cols-2 gap-2.5 lg:col-span-3 lg:grid-cols-1 lg:gap-3">
            {mounted &&
              leftStudioAvatars.map((item) => (
                <StudioAvatarRailItem
                  key={item.id}
                  item={item}
                  isSelected={selected.id === item.id}
                  onSelect={() => setSelected(item)}
                  align="left"
                />
              ))}
          </div>

          {/* Center Character Showcase */}
          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${selected.id}-${mode}`}
                initial={{ opacity: 0, scale: 0.97, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97, y: -6 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden rounded-[26px] border border-[#1A3548]/12 bg-white p-3.5 shadow-[0_24px_60px_rgba(15,34,48,0.12)] sm:p-4"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px] bg-[#0F2230]">
                  <img
                    src={activeImage}
                    alt={`${selected.name} — ${selected.role}`}
                    onError={(e) => {
                      if (e.currentTarget.src !== window.location.origin + selected.image) {
                        e.currentTarget.src = selected.image
                      }
                    }}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 px-1">
                  <div className="flex items-center gap-3">
                    {mounted && (
                      <div className="hidden shrink-0 sm:block">
                        <Avatar
                          character={selected.character}
                          library={freddyLibrary}
                          state={selected.defaultState}
                          face={selected.defaultFace}
                          size={48}
                          followPointer
                          ariaLabel={selected.name}
                        />
                      </div>
                    )}
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="font-apple text-lg font-bold tracking-[-0.02em] text-[#0F2230] sm:text-xl">
                          {selected.name}
                        </h2>
                        <span className="rounded-full bg-[#91C63A]/20 px-2.5 py-0.5 text-[11px] font-bold text-[#0F2230]">
                          {selected.role}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-[#1A3548]/70">
                        “{activeTagline}”
                      </p>
                    </div>
                  </div>

                  <a
                    href={siteConfig.brand.calendlyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#0F2230] px-4 text-xs font-bold text-white transition-colors hover:bg-[#91C63A] hover:text-[#0F2230]"
                  >
                    <span>Work with {selected.name}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Vertical Column (4 Bible Strong Avatars) */}
          <div className="grid grid-cols-2 gap-2.5 lg:col-span-3 lg:grid-cols-1 lg:gap-3">
            {mounted &&
              rightStudioAvatars.map((item) => (
                <StudioAvatarRailItem
                  key={item.id}
                  item={item}
                  isSelected={selected.id === item.id}
                  onSelect={() => setSelected(item)}
                  align="right"
                />
              ))}
          </div>
        </div>
      </div>
    </main>
  )
}

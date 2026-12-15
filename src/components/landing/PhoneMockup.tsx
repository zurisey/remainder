'use client'

import React, { useEffect, useState } from 'react'

type YearTab = 'All' | '2025' | '2026'

interface PreviewSlide {
  year: YearTab
  label: string
  imageSrc: string
  dateLabel: string
  author: string
  caption: string
  progressPct: number
}

const PREVIEW_SLIDES: PreviewSlide[] = [
  {
    year: 'All',
    label: 'Semua',
    imageSrc: '/images/phoneimgsemua.webp',
    dateLabel: '02/10/2025',
    author: 'Seblak Bandung Teh Susi',
    caption: 'Kenangan pertama di Circle Kita. Awal mula semua foto random kita...',
    progressPct: 33,
  },
  {
    year: '2025',
    label: '2025',
    imageSrc: '/images/phoneimg2025.webp',
    dateLabel: '08/21/2025',
    author: 'lufi',
    caption: 'Kemenangan kita di sipaling duo antar rombel, semoga tahun depan bisa lebih baik lagi...',
    progressPct: 66,
  },
  {
    year: '2026',
    label: '2026',
    imageSrc: '/images/phoneimg2026.webp',
    dateLabel: '12/14/2026',
    author: 'zurisey',
    caption: 'im the developer of this app, and this is the last kenangan we have in 2026. hope you enjoy it!',
    progressPct: 100,
  },
]

const AUTO_SCROLL_INTERVAL_MS = 2800

/**
 * Mockup iPhone interaktif di Hero Section dengan animasi auto-scroll vertikal setiap 2.8 detik
 * untuk gambar phoneimgsemua.webp, phoneimg2025.webp, dan phoneimg2026.webp.
 */
export default function PhoneMockup() {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PREVIEW_SLIDES.length)
    }, AUTO_SCROLL_INTERVAL_MS)

    return () => clearInterval(timer)
  }, [activeIndex])

  const activeSlide = PREVIEW_SLIDES[activeIndex]

  return (
    <div className="relative flex items-center justify-center select-none">
      {/* Subtle sage glow behind phone */}
      <div className="absolute -bottom-6 -left-8 w-52 h-52 rounded-full bg-[#8AB8A8]/25 blur-3xl pointer-events-none" />

      {/* Outer Phone Shell (#0D1117 Midnight Navy) — scaled with viewport height on desktop */}
      <div className="relative w-[248px] sm:w-[270px] lg:w-auto lg:h-[min(74vh,530px)] lg:aspect-[9/18.5] rounded-[40px] bg-[#0D1117] p-[9px] shadow-phone-frame ring-1 ring-[#18202C]/40">
        {/* Side hardware accent buttons */}
        <div className="hidden sm:block absolute -left-[3px] top-24 w-[3px] h-8 bg-[#18202C] rounded-l" />
        <div className="hidden sm:block absolute -left-[3px] top-36 w-[3px] h-11 bg-[#18202C] rounded-l" />
        <div className="hidden sm:block absolute -right-[3px] top-32 w-[3px] h-12 bg-[#18202C] rounded-r" />

        {/* Screen Canvas (#0D1117 base) */}
        <div className="relative w-full h-full aspect-[9/18.5] lg:aspect-auto rounded-[32px] overflow-hidden bg-[#0D1117] flex flex-col justify-between">
          {/* Vertical Auto-Scrolling Slide Track */}
          <div
            className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ transform: `translateY(-${activeIndex * 100}%)` }}
          >
            {PREVIEW_SLIDES.map((slide) => (
              <div key={slide.year} className="relative w-full h-full shrink-0">
                <img
                  src={slide.imageSrc}
                  alt={`Kenangan Circle Kita (${slide.label})`}
                  className="w-full h-full object-cover object-center"
                />
              </div>
            ))}
          </div>

          {/* Top Dark Scrim */}
          <div className="relative z-10 pt-2.5 px-3.5 bg-gradient-to-b from-[#0D1117]/80 via-[#0D1117]/35 to-transparent pb-4">
            {/* iOS Status Bar + Dynamic Island */}
            <div className="flex items-center justify-between text-[9px] font-semibold text-white mb-2.5">
              <span className="pl-1">9:41</span>
              <div className="w-[64px] h-[17px] bg-[#0D1117] rounded-full border border-white/10" />
              <div className="flex items-center gap-1 pr-1">
                <svg width="10" height="8" viewBox="0 0 12 10" fill="currentColor">
                  <rect x="0" y="6" width="2" height="4" rx="0.5" />
                  <rect x="3" y="4" width="2" height="6" rx="0.5" />
                  <rect x="6" y="2" width="2" height="8" rx="0.5" />
                  <rect x="9" y="0" width="2" height="10" rx="0.5" />
                </svg>
                <div className="w-3.5 h-2 border border-white/80 rounded-[2px] p-[1px] flex items-center">
                  <div className="w-full h-full bg-white rounded-[1px]" />
                </div>
              </div>
            </div>

            {/* Single-bar Glassmorphism Room & Filter Navbar */}
            <div className="flex items-center justify-between gap-1.5 px-2.5 py-1.5 rounded-full bg-[#18202C]/70 backdrop-blur-xl border border-white/15 shadow-lg">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="text-[10.5px] font-extrabold text-[#F3F6FA] tracking-tight truncate">
                  Circle Kita
                </span>
                <div className="flex items-center gap-0.5">
                  {PREVIEW_SLIDES.map((slide, idx) => {
                    const active = idx === activeIndex
                    return (
                      <button
                        key={slide.year}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        className={`px-1.5 py-0.5 rounded-full text-[8.5px] transition ${
                          active
                            ? 'bg-[#8AB8A8] text-[#0D1117] font-bold shadow-sm'
                            : 'text-[#F3F6FA]/80 font-medium hover:text-[#F3F6FA]'
                        }`}
                      >
                        {slide.label}
                      </button>
                    )
                  })}
                </div>
              </div>

              <span className="text-[#F3F6FA] text-xs font-bold px-0.5 shrink-0">⋮</span>
            </div>
          </div>

          {/* Bottom Scrim + Metadata + Floating + Button */}
          <div className="relative z-10 px-3.5 pb-2.5 pt-10 bg-gradient-to-t from-[#0D1117]/95 via-[#0D1117]/70 to-transparent">
            <div className="flex items-end justify-between gap-2 mb-2.5">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 mb-1">
                  <div className="w-4 h-4 rounded-full bg-[#8AB8A8] text-[#0D1117] text-[8px] font-bold flex items-center justify-center shrink-0">
                    {activeSlide.author.charAt(0)}
                  </div>
                  <span className="text-[9.5px] text-[#94A3B8] font-medium truncate">
                    {activeSlide.dateLabel} ·{' '}
                    <span className="text-[#F3F6FA] font-bold">{activeSlide.author}</span>
                  </span>
                </div>
                <p className="text-[10px] text-[#F3F6FA]/95 leading-snug line-clamp-2">
                  {activeSlide.caption}
                </p>
              </div>

              <div
                className="w-9 h-9 rounded-full bg-[#8AB8A8] text-[#0D1117] flex items-center justify-center shadow-lg font-bold text-lg shrink-0"
                title="Kirim Kenangan"
              >
                +
              </div>
            </div>

            {/* Progress Bar (#8AB8A8) */}
            <div className="w-full h-1 rounded-full bg-[#18202C] overflow-hidden mb-2">
              <div
                className="h-full bg-[#8AB8A8] rounded-full transition-all duration-500"
                style={{ width: `${activeSlide.progressPct}%` }}
              />
            </div>

            {/* iOS Home Indicator */}
            <div className="w-20 h-1 rounded-full bg-white/80 mx-auto" />
          </div>
        </div>
      </div>
    </div>
  )
}

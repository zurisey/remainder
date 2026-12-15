'use client'

import React from 'react'
import BrandLogo from '@/components/ui/BrandLogo'
import type { InfoModalTopic } from '@/types'

interface NavbarProps {
  onOpenInfo: (topic: Exclude<InfoModalTopic, null>) => void
}

const NAV_LINKS: Array<{ label: string; topic: Exclude<InfoModalTopic, null> }> = [
  { label: 'Contact', topic: 'contact' },
  { label: 'About', topic: 'about' },
  { label: 'FAQ', topic: 'faq' },
]

/**
 * Floating pill navigation bar pada bagian atas halaman utama.
 */
export default function Navbar({ onOpenInfo }: NavbarProps) {
  return (
    <header className="w-full px-4 sm:px-6 pt-3 sm:pt-4 relative z-20 shrink-0">
      <nav
        aria-label="Navigasi utama"
        className="w-full max-w-[1440px] mx-auto bg-white/95 backdrop-blur-md border border-[#18202C]/10 rounded-full px-5 sm:px-8 py-2.5 shadow-nav-pill flex items-center justify-between"
      >
        <BrandLogo />

        <div className="flex items-center gap-5 sm:gap-8">
          {NAV_LINKS.map((item) => (
            <button
              key={item.topic}
              type="button"
              onClick={() => onOpenInfo(item.topic)}
              className="text-xs sm:text-sm font-medium text-[#0D1117]/80 hover:text-[#0D1117] transition-colors"
            >
              {item.label}
            </button>
          ))}
        </div>
      </nav>
    </header>
  )
}

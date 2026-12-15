'use client'

import React, { useState } from 'react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import PhoneMockup from './PhoneMockup'
import EntryCard from './EntryCard'
import InfoModal from './InfoModal'
import type { InfoModalTopic, Room } from '@/types'

interface HeroSectionProps {
  onLoginSuccess: (role: 'admin' | 'member', room?: Room, adminCodeUsed?: string) => void
}

/**
 * Halaman utama (Hero Section) dengan latar Ice White (#F3F6FA), grid halus,
 * pas 100vh tanpa scroll pada desktop, mockup mobile di kiri, dan kartu masuk di kanan.
 */
export default function HeroSection({ onLoginSuccess }: HeroSectionProps) {
  const [infoTopic, setInfoTopic] = useState<InfoModalTopic>(null)

  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden bg-hero-grid text-[#0D1117] flex flex-col justify-between relative">
      {/* Soft atmospheric Muted Sage glows */}
      <div className="absolute -bottom-32 -left-32 w-[420px] h-[420px] rounded-full bg-[#8AB8A8]/25 blur-[110px] pointer-events-none" />
      <div className="absolute -top-28 -right-28 w-[360px] h-[360px] rounded-full bg-[#8AB8A8]/15 blur-[110px] pointer-events-none" />

      <Navbar onOpenInfo={setInfoTopic} />

      <main className="flex-1 min-h-0 flex items-center justify-center px-6 py-4 lg:py-2 relative z-10">
        <div className="w-full max-w-5xl flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16">
          <div className="shrink-0">
            <PhoneMockup />
          </div>

          <div className="w-full flex justify-center lg:justify-start max-w-[410px]">
            <EntryCard onLoginSuccess={onLoginSuccess} />
          </div>
        </div>
      </main>

      <Footer />

      <InfoModal topic={infoTopic} onClose={() => setInfoTopic(null)} />
    </div>
  )
}

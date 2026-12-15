'use client'

import React from 'react'

interface FeedHeaderProps {
  roomName: string
  years: number[]
  selectedYear: number | 'All'
  menuOpen: boolean
  onSelectYear: (year: number | 'All') => void
  onToggleMenu: () => void
  onOpenHistory: () => void
  onLogout: () => void
}

/**
 * Navigation bar glassmorphism satu baris: Nama Room, filter tahun (Semua, 2026, ...), dan menu (⋮).
 */
export default function FeedHeader({
  roomName,
  years,
  selectedYear,
  menuOpen,
  onSelectYear,
  onToggleMenu,
  onOpenHistory,
  onLogout,
}: FeedHeaderProps) {
  return (
    <header className="absolute top-0 inset-x-0 z-30 px-4 sm:px-6 pt-4 pointer-events-none">
      <nav
        aria-label="Navigasi room kenangan"
        className="w-full pointer-events-auto rounded-full px-5 sm:px-7 py-3 bg-[#18202C]/60 backdrop-blur-xl border border-white/15 shadow-[0_8px_32px_rgba(13,17,23,0.35)] flex items-center justify-between gap-4 relative"
      >
        {/* Left: Nama Room & Filter Tahun */}
        <div className="flex items-center gap-3 sm:gap-5 min-w-0 flex-1">
          <h2 className="text-sm sm:text-base font-extrabold text-[#F3F6FA] tracking-tight truncate max-w-[135px] sm:max-w-[220px] shrink-0">
            {roomName}
          </h2>

          <div className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto scrollbar-none py-0.5">
            <button
              type="button"
              onClick={() => onSelectYear('All')}
              className={`px-2.5 sm:px-3 py-1 rounded-full text-xs sm:text-[13px] whitespace-nowrap transition ${
                selectedYear === 'All'
                  ? 'bg-[#8AB8A8] text-[#0D1117] font-bold shadow-sm'
                  : 'text-[#94A3B8] font-medium hover:text-[#F3F6FA] hover:bg-white/10'
              }`}
            >
              Semua
            </button>
            {years.map((y) => (
              <button
                key={y}
                type="button"
                onClick={() => onSelectYear(y)}
                className={`px-2.5 sm:px-3 py-1 rounded-full text-xs sm:text-[13px] whitespace-nowrap transition ${
                  selectedYear === y
                    ? 'bg-[#8AB8A8] text-[#0D1117] font-bold shadow-sm'
                    : 'text-[#94A3B8] font-medium hover:text-[#F3F6FA] hover:bg-white/10'
                }`}
              >
                {y}
              </button>
            ))}
          </div>
        </div>

        {/* Right: Burger Menu */}
        <div className="relative shrink-0">
          <button
            type="button"
            onClick={onToggleMenu}
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#F3F6FA] text-lg font-bold hover:bg-white/10 transition"
            title="Menu"
            aria-label="Menu room"
          >
            ⋮
          </button>

          {menuOpen && (
            <div className="absolute right-0 top-11 w-44 bg-[#18202C]/90 backdrop-blur-xl border border-white/15 rounded-[16px] shadow-2xl py-2 z-50 flex flex-col animate-fadeIn">
              <button
                type="button"
                onClick={onOpenHistory}
                className="w-full text-left px-4 py-2.5 text-xs font-semibold text-[#F3F6FA] hover:bg-white/10 transition"
              >
                Riwayat Unggahan
              </button>
              <div className="h-[1px] bg-white/10 my-1" />
              <button
                type="button"
                onClick={onLogout}
                className="w-full text-left px-4 py-2.5 text-xs font-semibold text-[#F87171] hover:bg-[#F87171]/15 transition"
              >
                Keluar Room
              </button>
            </div>
          )}
        </div>
      </nav>
    </header>
  )
}

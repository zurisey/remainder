'use client'

import React from 'react'

interface CaptionOverlayProps {
  caption: string
  uploaderName: string
  createdAt: string
  onClose: () => void
}

/**
 * Mode Fokus Caption Diperluas (FR-05): meredupkan latar 65% dan membuka teks penuh dalam wadah kaca #18202C.
 */
export default function CaptionOverlay({
  caption,
  uploaderName,
  createdAt,
  onClose,
}: CaptionOverlayProps) {
  return (
    <div
      onClick={onClose}
      className="absolute inset-0 bg-[#0D1117]/65 backdrop-blur-[6px] z-40 flex flex-col justify-end p-6 transition-opacity animate-fadeIn"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-h-[75vh] glass-sheet border border-white/15 rounded-[24px] p-6 text-[#F3F6FA] shadow-2xl overflow-y-auto flex flex-col"
      >
        <div className="flex justify-between items-center mb-4 border-b border-white/10 pb-3">
          <div>
            <h3 className="font-semibold text-sm text-[#8AB8A8]">{uploaderName}</h3>
            <p className="text-[11px] text-[#94A3B8]">
              {new Date(createdAt).toLocaleString('id-ID')}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup caption"
            className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-[#94A3B8] hover:text-white hover:bg-white/20 transition"
          >
            ✕
          </button>
        </div>
        <div className="text-sm text-[#F3F6FA]/90 leading-relaxed whitespace-pre-wrap">
          {caption || '(Tidak ada caption)'}
        </div>
        <div className="mt-6 text-center">
          <span className="text-[11px] text-[#94A3B8]">Ketuk di luar area ini untuk menutup</span>
        </div>
      </div>
    </div>
  )
}

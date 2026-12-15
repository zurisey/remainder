'use client'

import React from 'react'
import { CONTACT_INSTAGRAM, NAV_INFO_CONTENT } from '@/constants/app'
import type { InfoModalTopic } from '@/types'

interface InfoModalProps {
  topic: InfoModalTopic
  onClose: () => void
}

/**
 * Modal informasi untuk tautan Contact (DM Instagram @zurykami_), About, dan FAQ di navbar.
 */
export default function InfoModal({ topic, onClose }: InfoModalProps) {
  if (!topic) return null

  const content = NAV_INFO_CONTENT[topic]

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#0D1117]/40 backdrop-blur-sm flex items-center justify-center p-5 animate-fadeIn"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-white border border-[#18202C]/12 rounded-[24px] p-6 sm:p-7 shadow-soft-card text-[#0D1117]"
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#18202C]/10">
          <div>
            <h3 className="text-lg font-bold text-[#0D1117]">{content.title}</h3>
            <p className="text-xs text-[#94A3B8] mt-1">{content.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup dialog"
            className="w-8 h-8 rounded-full bg-[#F3F6FA] text-[#94A3B8] hover:text-[#0D1117] flex items-center justify-center transition text-sm font-semibold"
          >
            ✕
          </button>
        </div>

        <div className="space-y-4 mt-5">
          {content.items.map((item) => (
            <div key={item.heading} className="bg-[#F3F6FA] rounded-[16px] p-4 border border-[#18202C]/8">
              <h4 className="text-xs font-bold text-[#0D1117] mb-1">{item.heading}</h4>
              <p className="text-xs text-[#0D1117]/75 leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>

        {topic === 'contact' ? (
          <div className="mt-5 flex flex-col gap-2.5">
            <a
              href={CONTACT_INSTAGRAM.URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 rounded-[12px] bg-[#8AB8A8] hover:bg-[#76A695] text-[#0D1117] font-semibold text-xs transition flex items-center justify-center gap-2 shadow-sm"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
              <span>DM Instagram {CONTACT_INSTAGRAM.HANDLE}</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              className="w-full py-2.5 rounded-[12px] bg-[#F3F6FA] text-[#94A3B8] hover:text-[#0D1117] font-semibold text-xs transition"
            >
              Tutup
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={onClose}
            className="w-full mt-5 py-2.5 rounded-[12px] bg-[#8AB8A8] hover:bg-[#76A695] text-[#0D1117] font-semibold text-xs transition"
          >
            Mengerti
          </button>
        )}
      </div>
    </div>
  )
}

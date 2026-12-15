'use client'

import React from 'react'

interface ConfirmDialogProps {
  open: boolean
  title: string
  description: string
  confirmLabel?: string
  cancelLabel?: string
  loading?: boolean
  variant?: 'dark' | 'light'
  onConfirm: () => void
  onCancel: () => void
}

/**
 * Dialog konfirmasi destruktif menggunakan aksen Rose Coral (#F87171) untuk aksi hapus.
 */
export default function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = 'Ya, Hapus',
  cancelLabel = 'Batal',
  loading = false,
  variant = 'dark',
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  if (!open) return null

  const isLight = variant === 'light'

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-5 bg-[#0D1117]/70 backdrop-blur-sm animate-fadeIn"
      onClick={onCancel}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-sm rounded-[24px] p-6 shadow-2xl border ${
          isLight
            ? 'bg-white text-[#0D1117] border-[#18202C]/15'
            : 'bg-[#18202C] text-[#F3F6FA] border-white/15'
        }`}
      >
        <div className="flex items-start gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-[#F87171]/15 border border-[#F87171]/40 flex items-center justify-center shrink-0 text-[#F87171]">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div>
            <h4 className="text-base font-bold leading-snug">{title}</h4>
            <p className="text-xs text-[#94A3B8] mt-1 leading-relaxed">{description}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className={`flex-1 py-2.5 px-4 rounded-[12px] text-xs font-semibold transition border ${
              isLight
                ? 'bg-[#F3F6FA] text-[#94A3B8] border-[#18202C]/15 hover:text-[#0D1117]'
                : 'bg-white/5 text-[#94A3B8] border-white/10 hover:text-white hover:bg-white/10'
            }`}
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className="flex-1 py-2.5 px-4 rounded-[12px] text-xs font-semibold bg-[#F87171] text-[#0D1117] hover:bg-[#f55b5b] transition disabled:opacity-50 shadow-sm"
          >
            {loading ? 'Menghapus...' : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}

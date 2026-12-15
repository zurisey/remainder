'use client'

import React from 'react'
import type { Room } from '@/types'

interface RoomFormModalProps {
  open: boolean
  editingRoom: Room | null
  roomName: string
  accessCode: string
  submitting: boolean
  onChangeRoomName: (value: string) => void
  onChangeAccessCode: (value: string) => void
  onGenerateCode: () => void
  onClose: () => void
  onSubmit: (e: React.FormEvent) => void
}

/**
 * Modal Buat / Sunting Room pada Admin Panel.
 */
export default function RoomFormModal({
  open,
  editingRoom,
  roomName,
  accessCode,
  submitting,
  onChangeRoomName,
  onChangeAccessCode,
  onGenerateCode,
  onClose,
  onSubmit,
}: RoomFormModalProps) {
  if (!open) return null

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-[#0D1117]/50 backdrop-blur-[6px] z-50 flex items-center justify-center p-6 animate-fadeIn"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-white border border-[#18202C]/12 rounded-[24px] p-6 sm:p-7 shadow-soft-card text-[#0D1117]"
      >
        <div className="flex justify-between items-center mb-5 pb-3 border-b border-[#18202C]/10">
          <h3 className="font-bold text-lg text-[#0D1117]">
            {editingRoom ? 'Sunting Room' : 'Tambah Room Baru'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal room"
            className="w-8 h-8 rounded-full bg-[#F3F6FA] text-[#94A3B8] hover:text-[#0D1117] flex items-center justify-center transition"
          >
            ✕
          </button>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#0D1117] mb-1.5">
              Nama Room
            </label>
            <input
              type="text"
              value={roomName}
              onChange={(e) => onChangeRoomName(e.target.value)}
              placeholder="Contoh: Trip Bandung 2026"
              className="w-full bg-[#F3F6FA] border border-[#18202C]/12 rounded-[12px] p-3 text-sm text-[#0D1117] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#8AB8A8]"
              required
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-xs font-semibold text-[#0D1117]">
                Kode Akses Room
              </label>
              <button
                type="button"
                onClick={onGenerateCode}
                className="text-[11px] font-semibold text-[#8AB8A8] hover:underline"
              >
                Generate Acak
              </button>
            </div>
            <input
              type="text"
              value={accessCode}
              onChange={(e) => onChangeAccessCode(e.target.value)}
              placeholder="Contoh: BANDUNG-26"
              className="w-full bg-[#F3F6FA] border border-[#18202C]/12 rounded-[12px] p-3 text-sm text-[#0D1117] placeholder:text-[#94A3B8] font-mono focus:outline-none focus:border-[#8AB8A8]"
              required
            />
          </div>

          <div className="flex space-x-3 pt-3">
            <button
              type="button"
              onClick={onClose}
              disabled={submitting}
              className="flex-1 bg-[#F3F6FA] text-[#94A3B8] border border-[#18202C]/10 py-3 rounded-[12px] text-xs font-semibold hover:text-[#0D1117] transition"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 bg-[#8AB8A8] text-[#0D1117] py-3 rounded-[12px] text-xs font-semibold hover:bg-[#76A695] transition disabled:opacity-50"
            >
              {submitting ? 'Menyimpan...' : 'Simpan Room'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

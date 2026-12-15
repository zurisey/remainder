'use client'

import React, { useState } from 'react'
import { MEDIA_LIMITS } from '@/constants/app'
import { deleteMyMemory, updateMyMemory } from '@/lib/supabase/rpc'
import ConfirmDialog from '@/components/ui/ConfirmDialog'
import type { Memory } from '@/types'

interface HistorySheetProps {
  deviceId: string
  memories: Memory[]
  onClose: () => void
  onRefresh: () => void
}

/**
 * Bottom Sheet History Pribadi (FR-07) untuk menyunting caption atau menghapus unggahan milik device_id.
 */
export default function HistorySheet({
  deviceId,
  memories,
  onClose,
  onRefresh,
}: HistorySheetProps) {
  const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null)
  const [editCaption, setEditCaption] = useState('')
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false)
  const [loading, setLoading] = useState(false)

  const myMemories = memories.filter((m) => m.device_id === deviceId)

  const handleOpenEdit = (mem: Memory) => {
    setSelectedMemory(mem)
    setEditCaption(mem.caption || '')
  }

  const handleSaveEdit = async () => {
    if (!selectedMemory) return
    setLoading(true)
    try {
      await updateMyMemory(selectedMemory.id, deviceId, editCaption)
      setSelectedMemory(null)
      onRefresh()
    } catch (err) {
      console.error(err)
      alert('Gagal memperbarui caption.')
    } finally {
      setLoading(false)
    }
  }

  const handleConfirmDelete = async () => {
    if (!selectedMemory) return
    setLoading(true)
    try {
      await deleteMyMemory(selectedMemory.id, deviceId)
      setConfirmDeleteOpen(false)
      setSelectedMemory(null)
      onRefresh()
    } catch (err) {
      console.error(err)
      alert('Gagal menghapus unggahan.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      onClick={onClose}
      className="absolute inset-0 bg-[#0D1117]/70 backdrop-blur-[6px] z-50 flex flex-col justify-end animate-fadeIn"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full h-[80vh] glass-sheet border-t border-white/15 rounded-t-[28px] p-6 text-[#F3F6FA] flex flex-col shadow-2xl overflow-hidden"
      >
        <div className="w-10 h-1 rounded-full bg-[#94A3B8]/40 mx-auto mb-4 shrink-0" />

        <div className="flex justify-between items-center mb-4 pb-3 border-b border-white/10">
          <div>
            <h2 className="text-lg font-bold text-[#F3F6FA]">Riwayat Unggahan Anda</h2>
            <p className="text-xs text-[#94A3B8]">
              Kelola atau perbarui caption foto dan video Anda.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup riwayat"
            className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-[#94A3B8] hover:text-white hover:bg-white/20 transition"
          >
            ✕
          </button>
        </div>

        {myMemories.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center text-[#94A3B8]">
            <p className="text-sm font-medium">Belum ada unggahan dari perangkat ini.</p>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto grid grid-cols-3 gap-3 pb-6">
            {myMemories.map((mem) => (
              <button
                key={mem.id}
                type="button"
                onClick={() => handleOpenEdit(mem)}
                className="relative aspect-square bg-[#0D1117] rounded-[12px] overflow-hidden cursor-pointer border border-white/10 hover:border-[#8AB8A8] transition group text-left"
              >
                {mem.media_type === 'video' ? (
                  <video src={mem.media_url} className="w-full h-full object-cover" muted />
                ) : (
                  <img
                    src={mem.thumbnail_url || mem.media_url}
                    alt="Memory"
                    className="w-full h-full object-cover"
                  />
                )}
                {mem.media_type === 'video' && (
                  <div className="absolute bottom-1 right-1 bg-[#18202C]/85 text-[10px] px-1.5 py-0.5 rounded text-[#F3F6FA] font-mono">
                    {mem.duration_sec}s
                  </div>
                )}
                <div className="absolute inset-0 bg-[#0D1117]/50 opacity-0 group-hover:opacity-100 transition flex items-center justify-center text-xs font-semibold text-[#F3F6FA]">
                  Sunting
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Modal Sunting / Hapus Item Terpilih */}
        {selectedMemory && (
          <div className="absolute inset-0 bg-[#0D1117]/80 backdrop-blur-md p-6 flex flex-col justify-center z-50">
            <div className="bg-[#18202C] border border-white/15 rounded-[20px] p-6 space-y-4 shadow-2xl">
              <h3 className="font-bold text-sm text-[#8AB8A8]">Sunting Unggahan</h3>
              <div>
                <label className="block text-xs text-[#94A3B8] mb-1.5">Caption</label>
                <textarea
                  value={editCaption}
                  onChange={(e) => setEditCaption(e.target.value)}
                  rows={3}
                  placeholder="Tulis caption untuk kenangan ini..."
                  className="w-full bg-[#0D1117]/80 border border-white/15 rounded-[12px] p-3 text-sm text-[#F3F6FA] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#8AB8A8]"
                  maxLength={MEDIA_LIMITS.MAX_CAPTION_LENGTH}
                />
              </div>

              <div className="flex space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => setConfirmDeleteOpen(true)}
                  disabled={loading}
                  className="flex-1 bg-[#F87171]/15 text-[#F87171] border border-[#F87171]/40 py-2.5 rounded-[12px] font-semibold text-xs hover:bg-[#F87171]/25 transition"
                >
                  Hapus Unggahan
                </button>
                <button
                  type="button"
                  onClick={handleSaveEdit}
                  disabled={loading}
                  className="flex-1 bg-[#94A3B8]/25 text-[#F3F6FA] border border-[#94A3B8]/35 py-2.5 rounded-[12px] font-semibold text-xs hover:bg-[#8AB8A8] hover:text-[#0D1117] hover:border-[#8AB8A8] transition"
                >
                  Simpan
                </button>
              </div>

              <button
                type="button"
                onClick={() => setSelectedMemory(null)}
                className="w-full py-2.5 rounded-[12px] border border-[#94A3B8]/35 bg-white/5 text-center text-xs font-semibold text-[#94A3B8] hover:text-[#F3F6FA] hover:border-[#94A3B8]/70 hover:bg-white/10 transition"
              >
                Batal
              </button>
            </div>
          </div>
        )}
      </div>

      <ConfirmDialog
        open={confirmDeleteOpen}
        title="Hapus Kenangan Ini?"
        description="Unggahan ini akan dihapus secara permanen dari linimasa room dan penyimpanan."
        confirmLabel="Hapus Memori"
        loading={loading}
        variant="dark"
        onConfirm={handleConfirmDelete}
        onCancel={() => setConfirmDeleteOpen(false)}
      />
    </div>
  )
}

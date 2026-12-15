'use client'

import React from 'react'
import ConfirmDialog from '@/components/ui/ConfirmDialog'
import type { Room } from '@/types'

interface DeleteRoomModalProps {
  room: Room | null
  loading: boolean
  onConfirm: () => void
  onCancel: () => void
}

/**
 * Dialog konfirmasi penghapusan room dengan peringatan Rose Coral (#F87171).
 */
export default function DeleteRoomModal({
  room,
  loading,
  onConfirm,
  onCancel,
}: DeleteRoomModalProps) {
  return (
    <ConfirmDialog
      open={Boolean(room)}
      title={`Hapus Room "${room?.name || ''}"?`}
      description="PERINGATAN: Menghapus room akan menghapus seluruh foto, video, dan file di Storage secara permanen."
      confirmLabel="Hapus Room"
      loading={loading}
      variant="light"
      onConfirm={onConfirm}
      onCancel={onCancel}
    />
  )
}

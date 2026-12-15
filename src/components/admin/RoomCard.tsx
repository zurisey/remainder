'use client'

import React from 'react'
import type { Room } from '@/types'

interface RoomCardProps {
  room: Room
  onEdit: (room: Room) => void
  onDelete: (room: Room) => void
}

/**
 * Kartu ringkasan room pada Admin Panel.
 */
export default function RoomCard({ room, onEdit, onDelete }: RoomCardProps) {
  return (
    <div className="bg-white border border-[#18202C]/10 p-5 rounded-[20px] shadow-soft-card flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
      <div>
        <h3 className="font-bold text-base text-[#0D1117]">{room.name}</h3>
        <div className="flex flex-wrap items-center gap-2 mt-1.5">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold bg-[#F3F6FA] text-[#0D1117] border border-[#18202C]/12">
            {room.access_code}
          </span>
          <span className="text-[11px] text-[#94A3B8]">
            Dibuat {new Date(room.created_at).toLocaleDateString('id-ID')}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2 self-end sm:self-center">
        <button
          type="button"
          onClick={() => onEdit(room)}
          className="bg-[#F3F6FA] text-[#0D1117] border border-[#18202C]/12 text-xs font-semibold px-3.5 py-2 rounded-[10px] hover:border-[#8AB8A8] transition"
        >
          Edit
        </button>
        <button
          type="button"
          onClick={() => onDelete(room)}
          className="bg-[#F87171]/12 text-[#F87171] border border-[#F87171]/35 text-xs font-semibold px-3.5 py-2 rounded-[10px] hover:bg-[#F87171]/25 transition"
        >
          Hapus
        </button>
      </div>
    </div>
  )
}

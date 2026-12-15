'use client'

import React, { useCallback, useEffect, useState } from 'react'
import { DEFAULT_CODES } from '@/constants/app'
import { adminDeleteRoom, adminUpsertRoom, fetchAllRooms } from '@/lib/supabase/rpc'
import BrandLogo from '@/components/ui/BrandLogo'
import Footer from '@/components/layout/Footer'
import type { Room } from '@/types'
import DeleteRoomModal from './DeleteRoomModal'
import RoomCard from './RoomCard'
import RoomFormModal from './RoomFormModal'

interface AdminPanelProps {
  adminCode?: string
  onLogout: () => void
}

/**
 * Admin Panel untuk mengelola room kenangan di atas kanvas Ice White (#F3F6FA).
 */
export default function AdminPanel({
  adminCode = DEFAULT_CODES.ADMIN_FALLBACK,
  onLogout,
}: AdminPanelProps) {
  const [rooms, setRooms] = useState<Room[]>([])
  const [loading, setLoading] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingRoom, setEditingRoom] = useState<Room | null>(null)
  const [roomToDelete, setRoomToDelete] = useState<Room | null>(null)
  const [roomName, setRoomName] = useState('')
  const [accessCode, setAccessCode] = useState('')

  const loadRooms = useCallback(async () => {
    setLoading(true)
    try {
      const data = await fetchAllRooms()
      setRooms(data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadRooms()
  }, [loadRooms])

  const handleGenerateCode = () => {
    const code = 'ROOM-' + Math.random().toString(36).substring(2, 8).toUpperCase()
    setAccessCode(code)
  }

  const handleOpenCreate = () => {
    setEditingRoom(null)
    setRoomName('')
    setAccessCode('')
    setModalOpen(true)
  }

  const handleOpenEdit = (room: Room) => {
    setEditingRoom(room)
    setRoomName(room.name)
    setAccessCode(room.access_code)
    setModalOpen(true)
  }

  const handleSaveRoom = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!roomName.trim() || !accessCode.trim()) {
      alert('Nama room dan kode akses wajib diisi.')
      return
    }

    setSubmitting(true)
    try {
      await adminUpsertRoom(
        adminCode,
        editingRoom ? editingRoom.id : null,
        roomName.trim(),
        accessCode.trim().toUpperCase()
      )
      setModalOpen(false)
      setEditingRoom(null)
      setRoomName('')
      setAccessCode('')
      loadRooms()
    } catch (err: unknown) {
      console.error(err)
      const message = err instanceof Error ? err.message : 'Gagal menyimpan room.'
      alert(message)
    } finally {
      setSubmitting(false)
    }
  }

  const handleConfirmDeleteRoom = async () => {
    if (!roomToDelete) return
    setSubmitting(true)
    try {
      await adminDeleteRoom(adminCode, roomToDelete.id)
      setRoomToDelete(null)
      loadRooms()
    } catch (err: unknown) {
      console.error(err)
      const message = err instanceof Error ? err.message : 'Gagal menghapus room.'
      alert(message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-hero-grid text-[#0D1117] flex flex-col justify-between">
      <div className="max-w-4xl mx-auto w-full px-6 pt-6 pb-12 flex-1 flex flex-col">
        {/* Top Admin Header */}
        <div className="bg-white/95 backdrop-blur-md border border-[#18202C]/10 rounded-[24px] px-6 py-4 mb-8 shadow-nav-pill flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
          <div className="flex items-center gap-3">
            <BrandLogo showText={false} />
            <div>
              <h1 className="text-lg sm:text-xl font-bold text-[#0D1117]">
                Admin Panel — Kelola Room
              </h1>
              <p className="text-xs text-[#94A3B8]">
                Buat atau kelola room kenangan untuk lingkar pertemanan.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleOpenCreate}
              className="bg-[#8AB8A8] text-[#0D1117] font-semibold px-4 py-2.5 rounded-full text-xs hover:bg-[#76A695] transition shadow-sm"
            >
              + Tambah Room Baru
            </button>
            <button
              type="button"
              onClick={onLogout}
              className="bg-[#F3F6FA] text-[#94A3B8] border border-[#18202C]/10 px-4 py-2.5 rounded-full text-xs font-semibold hover:text-[#0D1117] transition"
            >
              Keluar
            </button>
          </div>
        </div>

        {/* Room List */}
        {loading ? (
          <div className="text-center text-[#94A3B8] py-16 text-sm animate-pulse">
            Memuat daftar room...
          </div>
        ) : rooms.length === 0 ? (
          <div className="bg-white border border-[#18202C]/10 rounded-[24px] p-12 text-center shadow-soft-card">
            <p className="text-sm font-semibold text-[#0D1117] mb-1">Belum ada room terdaftar</p>
            <p className="text-xs text-[#94A3B8]">
              Klik tombol &ldquo;+ Tambah Room Baru&rdquo; untuk membuat room pertama.
            </p>
          </div>
        ) : (
          <div className="grid gap-4">
            {rooms.map((room) => (
              <RoomCard
                key={room.id}
                room={room}
                onEdit={handleOpenEdit}
                onDelete={setRoomToDelete}
              />
            ))}
          </div>
        )}
      </div>

      <Footer />

      <RoomFormModal
        open={modalOpen}
        editingRoom={editingRoom}
        roomName={roomName}
        accessCode={accessCode}
        submitting={submitting}
        onChangeRoomName={setRoomName}
        onChangeAccessCode={setAccessCode}
        onGenerateCode={handleGenerateCode}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSaveRoom}
      />

      <DeleteRoomModal
        room={roomToDelete}
        loading={submitting}
        onConfirm={handleConfirmDeleteRoom}
        onCancel={() => setRoomToDelete(null)}
      />
    </div>
  )
}

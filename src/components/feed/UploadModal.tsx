'use client'

import React, { useState } from 'react'
import { MEDIA_LIMITS, STORAGE_BUCKETS } from '@/constants/app'
import {
  compressImage,
  validateAndPrepareVideo,
  type CompressedMediaResult,
} from '@/lib/mediaCompressor'
import { supabase } from '@/lib/supabase/client'
import type { MediaType } from '@/types'
import CameraCapture from './CameraCapture'

interface UploadModalProps {
  roomId: string
  uploaderName: string
  deviceId: string
  nextSequenceNumber: number
  onClose: () => void
  onUploadSuccess: (newMemoryId: string) => void
}

/**
 * Modal Unggah & Kamera Langsung (+) dengan kompresi WebP dan validasi video 20 detik.
 */
export default function UploadModal({
  roomId,
  uploaderName,
  deviceId,
  nextSequenceNumber,
  onClose,
  onUploadSuccess,
}: UploadModalProps) {
  const [cameraOpen, setCameraOpen] = useState(false)
  const [file, setFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState('')
  const [mediaType, setMediaType] = useState<MediaType>('image')
  const [durationSec, setDurationSec] = useState<number | null>(null)
  const [caption, setCaption] = useState('')
  const [loading, setLoading] = useState(false)
  const [statusText, setStatusText] = useState('')

  const applyPreparedMedia = (res: CompressedMediaResult) => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl)
    }
    setFile(res.file)
    setPreviewUrl(res.previewUrl)
    setMediaType(res.mediaType)
    setDurationSec(res.durationSec ?? null)
    setCameraOpen(false)
  }

  const handleResetMedia = () => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl)
    }
    setFile(null)
    setPreviewUrl('')
    setDurationSec(null)
  }

  const handleClose = () => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl)
    }
    onClose()
  }

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0]
    if (!selected) return

    try {
      setLoading(true)
      setStatusText('Menyiapkan & mengompresi media...')
      if (selected.type.startsWith('video/')) {
        const res = await validateAndPrepareVideo(selected)
        applyPreparedMedia(res)
      } else {
        const res = await compressImage(selected)
        applyPreparedMedia(res)
      }
    } catch (err: unknown) {
      console.error(err)
      const message = err instanceof Error ? err.message : 'Gagal memproses file media.'
      alert(message)
    } finally {
      setLoading(false)
      setStatusText('')
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!file) {
      alert('Pilih atau ambil foto/video terlebih dahulu.')
      return
    }

    setLoading(true)
    try {
      const memoryId = crypto.randomUUID()
      const year = new Date().getFullYear()
      const fileExt =
        mediaType === 'video' ? (file.type.includes('webm') ? 'webm' : 'mp4') : 'webp'
      const storagePath = `${roomId}/${year}/${memoryId}.${fileExt}`

      setStatusText('Mengunggah ke Supabase Storage...')
      const { error: storageError } = await supabase.storage
        .from(STORAGE_BUCKETS.MEMORIES)
        .upload(storagePath, file, {
          cacheControl: '3600',
          contentType: file.type || undefined,
          upsert: false,
        })

      if (storageError) throw storageError

      const { data: publicUrlData } = supabase.storage
        .from(STORAGE_BUCKETS.MEMORIES)
        .getPublicUrl(storagePath)
      const mediaUrl = publicUrlData.publicUrl

      setStatusText('Menyimpan data memori...')
      const { data: insertData, error: dbError } = await supabase
        .from('memories')
        .insert({
          id: memoryId,
          room_id: roomId,
          uploader_name: uploaderName,
          device_id: deviceId,
          media_type: mediaType,
          storage_path: storagePath,
          media_url: mediaUrl,
          thumbnail_url: mediaType === 'image' ? mediaUrl : null,
          duration_sec: durationSec,
          caption: caption.trim(),
        })
        .select()
        .single()

      if (dbError) throw dbError

      onUploadSuccess(insertData.id)
    } catch (err: unknown) {
      console.error(err)
      const message = err instanceof Error ? err.message : 'Gagal mengunggah kenangan.'
      alert(message)
      setLoading(false)
    }
  }

  return (
    <div
      onClick={handleClose}
      className="absolute inset-0 bg-[#0D1117]/80 backdrop-blur-[8px] z-50 flex items-center justify-center p-4 sm:p-6 animate-fadeIn"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg glass-sheet border border-white/15 rounded-[24px] p-5 sm:p-6 text-[#F3F6FA] shadow-2xl overflow-y-auto max-h-[92vh]"
      >
        <div className="flex justify-between items-center mb-5 pb-3 border-b border-white/10">
          <div>
            <h2 className="text-lg font-bold text-[#8AB8A8]">
              {cameraOpen ? 'Kamera Langsung' : 'Kirim Kenangan Baru'}
            </h2>
            <p className="text-[11px] text-[#94A3B8]">
              Akan tersimpan sebagai Memory #{nextSequenceNumber}
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Tutup modal unggah"
            className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-[#94A3B8] hover:text-white hover:bg-white/20 transition"
          >
            ✕
          </button>
        </div>

        {cameraOpen ? (
          <CameraCapture
            onConfirm={applyPreparedMedia}
            onCancel={() => setCameraOpen(false)}
          />
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            {!previewUrl ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Opsi 1: Ambil Foto / Video Langsung */}
                <button
                  type="button"
                  onClick={() => setCameraOpen(true)}
                  className="flex flex-col items-center justify-center border-2 border-dashed border-[#8AB8A8]/50 rounded-[20px] p-6 cursor-pointer hover:border-[#8AB8A8] hover:bg-[#8AB8A8]/10 transition bg-[#0D1117]/40 text-center"
                >
                  <div className="w-10 h-10 rounded-full bg-[#8AB8A8]/20 text-[#8AB8A8] flex items-center justify-center mb-2.5">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                      <circle cx="12" cy="13" r="4" />
                    </svg>
                  </div>
                  <span className="text-sm font-semibold text-[#F3F6FA] mb-1">
                    Buka Kamera
                  </span>
                  <span className="text-[11px] text-[#94A3B8]">
                    Foto atau Video langsung
                  </span>
                </button>

                {/* Opsi 2: Unggah dari Galeri */}
                <label className="flex flex-col items-center justify-center border-2 border-dashed border-[#94A3B8]/35 rounded-[20px] p-6 cursor-pointer hover:border-[#8AB8A8] transition bg-[#0D1117]/40 text-center">
                  <div className="w-10 h-10 rounded-full bg-white/10 text-[#F3F6FA] flex items-center justify-center mb-2.5">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" strokeLinecap="round" />
                      <polyline points="17 8 12 3 7 8" strokeLinecap="round" strokeLinejoin="round" />
                      <line x1="12" y1="3" x2="12" y2="15" strokeLinecap="round" />
                    </svg>
                  </div>
                  <span className="text-sm font-semibold text-[#F3F6FA] mb-1">
                    Unggah Media
                  </span>
                  <span className="text-[11px] text-[#94A3B8]">
                    Galeri • Video maks. {MEDIA_LIMITS.VIDEO_MAX_DURATION_SEC}s
                  </span>
                  <input type="file" accept="image/*,video/*" onChange={handleFileChange} className="hidden" />
                </label>
              </div>
            ) : (
              <div className="relative aspect-video rounded-[16px] overflow-hidden bg-[#0D1117] border border-white/10">
                {mediaType === 'video' ? (
                  <video src={previewUrl} className="w-full h-full object-contain" controls />
                ) : (
                  <img src={previewUrl} alt="Preview" className="w-full h-full object-contain" />
                )}
                <button
                  type="button"
                  onClick={handleResetMedia}
                  className="absolute top-2 right-2 bg-[#18202C]/90 px-3 py-1 rounded-full text-xs text-[#F3F6FA] border border-white/15 hover:border-[#8AB8A8] transition"
                >
                  Ganti Media
                </button>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#94A3B8] mb-2">
                Caption (Maks. {MEDIA_LIMITS.MAX_CAPTION_LENGTH} Karakter)
              </label>
              <textarea
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="Tulis cerita di balik kenangan ini..."
                rows={3}
                maxLength={MEDIA_LIMITS.MAX_CAPTION_LENGTH}
                className="w-full bg-[#0D1117]/75 border border-white/15 rounded-[14px] p-3 text-sm text-[#F3F6FA] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#8AB8A8]"
              />
            </div>

            {loading && (
              <div className="text-center text-xs text-[#8AB8A8] font-medium animate-pulse">
                {statusText}
              </div>
            )}

            <button
              type="submit"
              disabled={loading || !file}
              className="w-full bg-[#8AB8A8] text-[#0D1117] font-semibold py-3.5 rounded-[9999px] hover:bg-[#76A695] transition shadow-lg disabled:opacity-50"
            >
              {loading ? 'Mengunggah...' : 'Kirim Kenangan'}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}

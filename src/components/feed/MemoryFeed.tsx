'use client'

import React, { useEffect, useRef, useState } from 'react'
import { useMemories } from '@/hooks/useMemories'
import type { Memory, Room } from '@/types'
import CaptionOverlay from './CaptionOverlay'
import FeedHeader from './FeedHeader'
import HistorySheet from './HistorySheet'
import MemoryItem from './MemoryItem'
import UploadModal from './UploadModal'

interface MemoryFeedProps {
  room: Room
  deviceId: string
  uploaderName: string
  onLogout: () => void
}

/**
 * Linimasa utama full-bleed vertikal (1 -> N) dengan viewport video guard & filter tahun.
 */
export default function MemoryFeed({
  room,
  deviceId,
  uploaderName,
  onLogout,
}: MemoryFeedProps) {
  const {
    memories,
    years,
    selectedYear,
    setSelectedYear,
    loading,
    activeIndex,
    setActiveIndex,
    refreshMemories,
  } = useMemories(room.id)

  const [activeCaption, setActiveCaption] = useState<Memory | null>(null)
  const [historyOpen, setHistoryOpen] = useState(false)
  const [uploadOpen, setUploadOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [mutedStates, setMutedStates] = useState<Record<string, boolean>>({})
  const [feedbackStates, setFeedbackStates] = useState<Record<string, string | null>>({})

  const videoRefs = useRef<Record<number, HTMLVideoElement | null>>({})

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const indexStr = entry.target.getAttribute('data-index')
            if (indexStr !== null) {
              setActiveIndex(parseInt(indexStr, 10))
            }
          }
        })
      },
      { threshold: 0.6 }
    )

    const elements = document.querySelectorAll('.memory-item')
    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [memories, setActiveIndex])

  useEffect(() => {
    Object.entries(videoRefs.current).forEach(([key, vid]) => {
      if (!vid) return
      const idx = parseInt(key, 10)
      if (idx === activeIndex) {
        vid.play().catch(() => {})
      } else {
        vid.pause()
        vid.currentTime = 0
      }
    })
  }, [activeIndex])

  const handleUploadSuccess = (newId: string) => {
    setUploadOpen(false)
    refreshMemories(newId)
  }

  const handleCenterTap = (mem: Memory) => {
    if (mem.media_type !== 'video') return
    const currentMuted = mutedStates[mem.id] ?? true
    const newMuted = !currentMuted

    setMutedStates((prev) => ({
      ...prev,
      [mem.id]: newMuted,
    }))

    const feedbackText = newMuted ? 'Muted' : 'Unmuted'
    setFeedbackStates((prev) => ({ ...prev, [mem.id]: feedbackText }))

    setTimeout(() => {
      setFeedbackStates((prev) => ({ ...prev, [mem.id]: null }))
    }, 1200)
  }

  return (
    <div className="relative w-full h-screen bg-[#0D1117] overflow-hidden flex flex-col">
      <FeedHeader
        roomName={room.name}
        years={years}
        selectedYear={selectedYear}
        menuOpen={menuOpen}
        onSelectYear={setSelectedYear}
        onToggleMenu={() => setMenuOpen((prev) => !prev)}
        onOpenHistory={() => {
          setMenuOpen(false)
          setHistoryOpen(true)
        }}
        onLogout={() => {
          setMenuOpen(false)
          onLogout()
        }}
      />

      {/* Main Full-Bleed Vertical Snap Container */}
      <div className="flex-1 overflow-y-scroll snap-y snap-mandatory scrollbar-none relative">
        {loading && memories.length === 0 ? (
          <div className="w-full h-full flex items-center justify-center text-[#94A3B8] text-sm animate-pulse">
            Memuat arsip kenangan...
          </div>
        ) : memories.length === 0 ? (
          <div className="w-full h-full flex flex-col items-center justify-center text-center p-6 text-[#94A3B8]">
            <p className="text-base font-medium text-[#F3F6FA] mb-2">
              Belum ada memori di room ini.
            </p>
            <p className="text-xs text-[#94A3B8]">
              Jadilah yang pertama mengunggah kenangan!
            </p>
          </div>
        ) : (
          memories.map((mem, idx) => (
            <MemoryItem
              key={mem.id}
              memory={mem}
              index={idx}
              isMuted={mutedStates[mem.id] ?? true}
              feedbackText={feedbackStates[mem.id] ?? null}
              shouldLoadMedia={Math.abs(idx - activeIndex) <= 1}
              videoRef={(el) => {
                videoRefs.current[idx] = el
              }}
              onCenterTap={() => handleCenterTap(mem)}
              onExpandCaption={() => setActiveCaption(mem)}
            />
          ))
        )}
      </div>

      {/* Floating Upload Button (+) */}
      <button
        type="button"
        onClick={() => setUploadOpen(true)}
        className="absolute bottom-7 right-6 w-14 h-14 bg-[#8AB8A8] hover:bg-[#76A695] text-[#0D1117] rounded-full flex items-center justify-center shadow-2xl hover:scale-105 transition z-40 text-2xl font-bold"
        title="Kirim Kenangan Baru"
        aria-label="Kirim Kenangan Baru"
      >
        +
      </button>

      {activeCaption && (
        <CaptionOverlay
          caption={activeCaption.caption}
          uploaderName={activeCaption.uploader_name}
          createdAt={activeCaption.created_at}
          onClose={() => setActiveCaption(null)}
        />
      )}

      {historyOpen && (
        <HistorySheet
          deviceId={deviceId}
          memories={memories}
          onClose={() => setHistoryOpen(false)}
          onRefresh={() => refreshMemories()}
        />
      )}

      {uploadOpen && (
        <UploadModal
          roomId={room.id}
          uploaderName={uploaderName}
          deviceId={deviceId}
          nextSequenceNumber={memories.length + 1}
          onClose={() => setUploadOpen(false)}
          onUploadSuccess={handleUploadSuccess}
        />
      )}
    </div>
  )
}

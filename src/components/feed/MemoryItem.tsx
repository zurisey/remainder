'use client'

import React, { useState } from 'react'
import type { Memory } from '@/types'

interface MemoryItemProps {
  memory: Memory
  index: number
  isMuted: boolean
  feedbackText: string | null
  shouldLoadMedia: boolean
  videoRef: (el: HTMLVideoElement | null) => void
  onCenterTap: () => void
  onExpandCaption: () => void
}

/**
 * Satu slide penuh layar pada linimasa memori (foto atau video dengan progress bar).
 */
export default function MemoryItem({
  memory,
  index,
  isMuted,
  feedbackText,
  shouldLoadMedia,
  videoRef,
  onCenterTap,
  onExpandCaption,
}: MemoryItemProps) {
  const [progressPct, setProgressPct] = useState(memory.media_type === 'image' ? 100 : 0)

  const handleTimeUpdate = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    const vid = e.currentTarget
    if (vid.duration > 0) {
      setProgressPct(Math.min(100, (vid.currentTime / vid.duration) * 100))
    }
  }

  return (
    <div
      id={`memory-${index}`}
      data-index={index}
      onClick={onCenterTap}
      className="memory-item w-full h-screen snap-start relative flex items-center justify-center bg-[#0D1117] overflow-hidden cursor-pointer"
    >
      {memory.media_type === 'video' ? (
        <video
          ref={videoRef}
          src={shouldLoadMedia ? memory.media_url : undefined}
          onTimeUpdate={handleTimeUpdate}
          className="w-full h-full object-contain bg-[#0D1117] pointer-events-none"
          loop
          muted={isMuted}
          playsInline
        />
      ) : (
        <img
          src={memory.media_url}
          alt={`Kenangan oleh ${memory.uploader_name}`}
          className="w-full h-full object-contain bg-[#0D1117] pointer-events-none"
        />
      )}

      {/* Center Pulse Feedback Badge on Tap */}
      {feedbackText && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-30">
          <div className="glass-surface border border-white/20 text-[#F3F6FA] font-semibold px-5 py-2.5 rounded-full text-sm shadow-2xl animate-pulse">
            {feedbackText}
          </div>
        </div>
      )}

      {/* Gradient Scrim */}
      <div className="absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-[#0D1117]/95 via-[#0D1117]/50 to-transparent pointer-events-none" />

      {/* Bottom Metadata & Caption */}
      <div className="absolute bottom-7 inset-x-6 pr-20 z-20 flex flex-col space-y-2 pointer-events-auto">
        <div className="flex items-center space-x-2">
          <span className="text-sm font-extrabold text-[#F3F6FA] tracking-wide drop-shadow-sm">
            {memory.uploader_name}
          </span>
          <span className="text-[11px] text-[#94A3B8] font-medium">
            {new Date(memory.created_at).toLocaleDateString('id-ID', {
              day: 'numeric',
              month: 'short',
              year: 'numeric',
            })}
          </span>
        </div>

        <div className="text-sm text-[#F3F6FA] font-normal leading-relaxed line-clamp-2">
          {memory.caption}{' '}
          {memory.caption && memory.caption.length > 50 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                onExpandCaption()
              }}
              className="text-[#8AB8A8] font-semibold hover:underline ml-1 inline-block"
            >
              ...
            </button>
          )}
        </div>
      </div>

      {/* Bottom Progress Bar (#8AB8A8) */}
      <div className="absolute bottom-2 inset-x-6 h-1 rounded-full bg-[#18202C] overflow-hidden z-20 pointer-events-none">
        <div
          className="h-full bg-[#8AB8A8] rounded-full transition-all duration-150"
          style={{ width: `${progressPct}%` }}
        />
      </div>
    </div>
  )
}

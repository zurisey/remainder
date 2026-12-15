'use client'

import React, { useCallback, useEffect, useRef, useState } from 'react'
import { MEDIA_LIMITS } from '@/constants/app'
import { compressVideoFrame, type CompressedMediaResult } from '@/lib/mediaCompressor'
import type { MediaType } from '@/types'

interface CameraCaptureProps {
  onConfirm: (result: CompressedMediaResult) => void
  onCancel: () => void
}

type CaptureMode = 'photo' | 'video'

function getSupportedVideoMimeType(): string {
  if (typeof MediaRecorder === 'undefined') return 'video/webm'
  const candidates = [
    'video/mp4',
    'video/webm;codecs=vp9,opus',
    'video/webm;codecs=vp8,opus',
    'video/webm',
  ]
  return candidates.find((type) => MediaRecorder.isTypeSupported(type)) || 'video/webm'
}

/**
 * Antarmuka kamera langsung (Foto & Video) dengan kontrol Flash, Retake, Flip Kamera, dan Cancel.
 */
export default function CameraCapture({ onConfirm, onCancel }: CameraCaptureProps) {
  const [mode, setMode] = useState<CaptureMode>('photo')
  const [facingMode, setFacingMode] = useState<'environment' | 'user'>('environment')
  const [flashOn, setFlashOn] = useState(false)
  const [torchSupported, setTorchSupported] = useState(false)
  const [screenFlashPulse, setScreenFlashPulse] = useState(false)

  const [isRecording, setIsRecording] = useState(false)
  const [recordingSeconds, setRecordingSeconds] = useState(0)
  const [captured, setCaptured] = useState<CompressedMediaResult | null>(null)
  const [cameraError, setCameraError] = useState('')
  const [initializing, setInitializing] = useState(true)

  const videoRef = useRef<HTMLVideoElement | null>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const recorderRef = useRef<MediaRecorder | null>(null)
  const chunksRef = useRef<BlobPart[]>([])
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const recordStartRef = useRef<number>(0)

  const stopStream = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }
    if (recorderRef.current && recorderRef.current.state !== 'inactive') {
      recorderRef.current.stop()
    }
    recorderRef.current = null
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop())
      streamRef.current = null
    }
  }, [])

  const applyTorch = useCallback(async (stream: MediaStream, enabled: boolean) => {
    const videoTrack = stream.getVideoTracks()[0]
    if (!videoTrack) return false
    const capabilities = videoTrack.getCapabilities?.() as MediaTrackCapabilities & {
      torch?: boolean
    }
    if (capabilities && 'torch' in capabilities && capabilities.torch) {
      try {
        await videoTrack.applyConstraints({
          advanced: [{ torch: enabled } as MediaTrackConstraintSet],
        })
        return true
      } catch {
        return false
      }
    }
    return false
  }, [])

  const startCamera = useCallback(async () => {
    stopStream()
    setCameraError('')
    setInitializing(true)

    if (!navigator.mediaDevices?.getUserMedia) {
      setCameraError('Browser tidak mendukung akses kamera langsung.')
      setInitializing(false)
      return
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: facingMode },
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: mode === 'video',
      })

      streamRef.current = stream
      if (videoRef.current) {
        videoRef.current.srcObject = stream
      }

      const videoTrack = stream.getVideoTracks()[0]
      const capabilities = videoTrack?.getCapabilities?.() as
        | (MediaTrackCapabilities & { torch?: boolean })
        | undefined
      const hasTorch = Boolean(capabilities?.torch)
      setTorchSupported(hasTorch)

      if (hasTorch && flashOn) {
        await applyTorch(stream, true)
      }
    } catch (err) {
      console.error(err)
      setCameraError('Tidak dapat mengakses kamera. Pastikan izin kamera & mikrofon diaktifkan.')
    } finally {
      setInitializing(false)
    }
  }, [facingMode, mode, flashOn, applyTorch, stopStream])

  useEffect(() => {
    if (!captured) {
      startCamera()
    }
    return () => {
      stopStream()
    }
  }, [captured, startCamera, stopStream])

  const handleToggleFlash = async () => {
    const next = !flashOn
    setFlashOn(next)
    if (streamRef.current && torchSupported) {
      await applyTorch(streamRef.current, next)
    }
  }

  const handleCapturePhoto = async () => {
    const videoEl = videoRef.current
    if (!videoEl || initializing) return

    if (flashOn && !torchSupported) {
      setScreenFlashPulse(true)
      await new Promise((r) => setTimeout(r, 120))
    }

    try {
      const result = await compressVideoFrame(videoEl, facingMode === 'user')
      setScreenFlashPulse(false)
      stopStream()
      setCaptured(result)
    } catch (err) {
      console.error(err)
      setScreenFlashPulse(false)
      alert('Gagal mengambil foto dari kamera.')
    }
  }

  const handleStopRecording = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }
    if (recorderRef.current && recorderRef.current.state === 'recording') {
      recorderRef.current.stop()
    }
    setIsRecording(false)
  }, [])

  const handleStartRecording = () => {
    if (!streamRef.current || isRecording) return

    try {
      const mimeType = getSupportedVideoMimeType()
      const recorder = new MediaRecorder(streamRef.current, { mimeType })
      chunksRef.current = []
      recordStartRef.current = Date.now()
      setRecordingSeconds(0)

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data)
        }
      }

      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: mimeType })
        const ext = mimeType.includes('mp4') ? 'mp4' : 'webm'
        const file = new File([blob], `video_${Date.now()}.${ext}`, {
          type: mimeType,
          lastModified: Date.now(),
        })
        const elapsed = Math.max(
          1,
          Math.min(
            MEDIA_LIMITS.VIDEO_MAX_DURATION_SEC,
            Math.round((Date.now() - recordStartRef.current) / 1000)
          )
        )
        const previewUrl = URL.createObjectURL(file)
        stopStream()
        setCaptured({
          file,
          previewUrl,
          mediaType: 'video' as MediaType,
          durationSec: elapsed,
        })
      }

      recorderRef.current = recorder
      recorder.start(250)
      setIsRecording(true)

      timerRef.current = setInterval(() => {
        const secs = Math.floor((Date.now() - recordStartRef.current) / 1000)
        setRecordingSeconds(secs)
        if (secs >= MEDIA_LIMITS.VIDEO_MAX_DURATION_SEC) {
          handleStopRecording()
        }
      }, 250)
    } catch (err) {
      console.error(err)
      alert('Gagal memulai perekaman video.')
    }
  }

  const handleRetake = () => {
    if (captured?.previewUrl) {
      URL.revokeObjectURL(captured.previewUrl)
    }
    setCaptured(null)
    setRecordingSeconds(0)
  }

  const handleCancel = () => {
    if (captured?.previewUrl) {
      URL.revokeObjectURL(captured.previewUrl)
    }
    stopStream()
    onCancel()
  }

  const progressPct = Math.min(
    100,
    (recordingSeconds / MEDIA_LIMITS.VIDEO_MAX_DURATION_SEC) * 100
  )

  return (
    <div className="space-y-4">
      {/* Camera / Preview Viewport */}
      <div className="relative aspect-[3/4] max-h-[55vh] w-full rounded-[20px] overflow-hidden bg-[#0D1117] border border-white/15 flex items-center justify-center">
        {captured ? (
          captured.mediaType === 'video' ? (
            <video
              src={captured.previewUrl}
              className="w-full h-full object-contain bg-[#0D1117]"
              controls
              autoPlay
              loop
              playsInline
            />
          ) : (
            <img
              src={captured.previewUrl}
              alt="Hasil tangkapan kamera"
              className="w-full h-full object-contain bg-[#0D1117]"
            />
          )
        ) : cameraError ? (
          <div className="p-6 text-center space-y-3">
            <p className="text-xs text-[#F87171] font-medium leading-relaxed">{cameraError}</p>
            <button
              type="button"
              onClick={startCamera}
              className="px-4 py-2 rounded-full bg-[#18202C] border border-white/15 text-xs text-[#F3F6FA] hover:border-[#8AB8A8] transition"
            >
              Coba Lagi
            </button>
          </div>
        ) : (
          <>
            <video
              ref={videoRef}
              autoPlay
              muted
              playsInline
              className={`w-full h-full object-cover ${
                facingMode === 'user' ? 'scale-x-[-1]' : ''
              }`}
            />

            {initializing && (
              <div className="absolute inset-0 bg-[#0D1117]/70 flex items-center justify-center text-xs text-[#94A3B8]">
                Membuka kamera...
              </div>
            )}

            {/* Screen-flash visual pulse fallback */}
            {screenFlashPulse && (
              <div className="absolute inset-0 bg-white/95 z-30 pointer-events-none" />
            )}

            {/* Top Camera Overlay: Flash & Flip */}
            <div className="absolute top-3 inset-x-3 flex items-center justify-between z-20">
              <button
                type="button"
                onClick={handleToggleFlash}
                disabled={isRecording}
                title={torchSupported ? 'Toggle Flash' : 'Toggle Flash Layar'}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold backdrop-blur-md border transition ${
                  flashOn
                    ? 'bg-[#8AB8A8] text-[#0D1117] border-[#8AB8A8]'
                    : 'bg-[#18202C]/75 text-[#F3F6FA] border-white/15 hover:border-[#8AB8A8]/60'
                }`}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" strokeLinejoin="round" />
                </svg>
                <span>{flashOn ? 'Flash On' : 'Flash Off'}</span>
              </button>

              {isRecording ? (
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#18202C]/85 backdrop-blur-md border border-[#F87171]/40 text-xs font-mono text-[#F3F6FA]">
                  <span className="w-2 h-2 rounded-full bg-[#F87171] animate-pulse" />
                  <span>
                    00:{String(recordingSeconds).padStart(2, '0')} / 00:
                    {MEDIA_LIMITS.VIDEO_MAX_DURATION_SEC}
                  </span>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    setFacingMode((prev) => (prev === 'environment' ? 'user' : 'environment'))
                  }
                  title="Ganti kamera depan/belakang"
                  className="w-9 h-9 rounded-full bg-[#18202C]/75 backdrop-blur-md border border-white/15 flex items-center justify-center text-[#F3F6FA] hover:border-[#8AB8A8] transition"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                    <path d="M9 13a3 3 0 0 1 5.12-2.12M15 13a3 3 0 0 1-5.12 2.12" strokeLinecap="round" />
                  </svg>
                </button>
              )}
            </div>

            {/* Bottom Camera Controls: Mode Switch & Shutter */}
            <div className="absolute bottom-3 inset-x-3 flex flex-col items-center gap-3 z-20">
              {isRecording && (
                <div className="w-full h-1 rounded-full bg-[#18202C] overflow-hidden">
                  <div
                    className="h-full bg-[#8AB8A8] transition-all duration-200"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              )}

              {!isRecording && (
                <div className="inline-flex items-center p-1 rounded-full bg-[#18202C]/80 backdrop-blur-md border border-white/15">
                  <button
                    type="button"
                    onClick={() => setMode('photo')}
                    className={`px-3.5 py-1 rounded-full text-xs font-semibold transition ${
                      mode === 'photo'
                        ? 'bg-[#8AB8A8] text-[#0D1117]'
                        : 'text-[#94A3B8] hover:text-[#F3F6FA]'
                    }`}
                  >
                    Foto
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('video')}
                    className={`px-3.5 py-1 rounded-full text-xs font-semibold transition ${
                      mode === 'video'
                        ? 'bg-[#8AB8A8] text-[#0D1117]'
                        : 'text-[#94A3B8] hover:text-[#F3F6FA]'
                    }`}
                  >
                    Video
                  </button>
                </div>
              )}

              {/* Shutter Button */}
              {mode === 'photo' ? (
                <button
                  type="button"
                  onClick={handleCapturePhoto}
                  disabled={initializing}
                  aria-label="Ambil foto"
                  className="w-16 h-16 rounded-full border-4 border-[#F3F6FA] p-1 flex items-center justify-center hover:scale-105 transition disabled:opacity-50 shadow-xl"
                >
                  <span className="w-full h-full rounded-full bg-[#8AB8A8]" />
                </button>
              ) : isRecording ? (
                <button
                  type="button"
                  onClick={handleStopRecording}
                  aria-label="Hentikan rekaman video"
                  className="w-16 h-16 rounded-full border-4 border-[#F87171] p-3 flex items-center justify-center hover:scale-105 transition shadow-xl bg-[#18202C]/80"
                >
                  <span className="w-full h-full rounded-[6px] bg-[#F87171]" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleStartRecording}
                  disabled={initializing}
                  aria-label="Mulai rekam video"
                  className="w-16 h-16 rounded-full border-4 border-[#F3F6FA] p-1 flex items-center justify-center hover:scale-105 transition disabled:opacity-50 shadow-xl"
                >
                  <span className="w-full h-full rounded-full bg-[#F87171]" />
                </button>
              )}
            </div>
          </>
        )}
      </div>

      {/* Action Bar: Retake / Use Media / Cancel */}
      {captured ? (
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleCancel}
            className="px-4 py-2.5 rounded-[12px] border border-[#94A3B8]/35 bg-white/5 text-xs font-semibold text-[#94A3B8] hover:text-[#F3F6FA] hover:border-[#94A3B8]/70 transition"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleRetake}
            className="flex-1 py-2.5 rounded-[12px] border border-[#94A3B8]/35 bg-[#18202C] text-xs font-semibold text-[#F3F6FA] hover:border-[#8AB8A8] transition"
          >
            Retake
          </button>
          <button
            type="button"
            onClick={() => onConfirm(captured)}
            className="flex-1 py-2.5 rounded-[12px] bg-[#8AB8A8] hover:bg-[#76A695] text-[#0D1117] text-xs font-semibold transition shadow"
          >
            {captured.mediaType === 'video' ? 'Gunakan Video' : 'Gunakan Foto'}
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={handleCancel}
          className="w-full py-2.5 rounded-[12px] border border-[#94A3B8]/35 bg-white/5 text-xs font-semibold text-[#94A3B8] hover:text-[#F3F6FA] hover:border-[#94A3B8]/70 transition"
        >
          Cancel
        </button>
      )}
    </div>
  )
}

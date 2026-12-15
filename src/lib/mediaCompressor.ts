import { MEDIA_LIMITS } from '@/constants/app'
import type { MediaType } from '@/types'

export interface CompressedMediaResult {
  file: File
  previewUrl: string
  mediaType: MediaType
  durationSec?: number
}

/**
 * Helper bersama untuk merender elemen gambar/video ke WebP dengan batas dimensi 1080px.
 */
async function renderSourceToWebP(
  source: HTMLImageElement | HTMLVideoElement,
  naturalWidth: number,
  naturalHeight: number,
  outputBaseName: string,
  mirrorHorizontal = false
): Promise<CompressedMediaResult> {
  const canvas = document.createElement('canvas')
  let width = naturalWidth
  let height = naturalHeight

  const maxDim = MEDIA_LIMITS.IMAGE_MAX_DIM
  if (width > height) {
    if (width > maxDim) {
      height = Math.round((height * maxDim) / width)
      width = maxDim
    }
  } else if (height > maxDim) {
    width = Math.round((width * maxDim) / height)
    height = maxDim
  }

  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (!ctx) {
    throw new Error('Canvas context tidak tersedia')
  }

  if (mirrorHorizontal) {
    ctx.translate(width, 0)
    ctx.scale(-1, 1)
  }
  ctx.drawImage(source, 0, 0, width, height)

  const blob = await new Promise<Blob | null>((resolve) => {
    canvas.toBlob(resolve, 'image/webp', MEDIA_LIMITS.IMAGE_WEBP_QUALITY)
  })

  if (!blob) {
    throw new Error('Gagal mengompresi gambar')
  }

  const compressedFile = new File([blob], `${outputBaseName}.webp`, {
    type: 'image/webp',
    lastModified: Date.now(),
  })

  return {
    file: compressedFile,
    previewUrl: URL.createObjectURL(compressedFile),
    mediaType: 'image',
  }
}

/**
 * Mengompresi gambar di sisi klien ke format WebP dengan batas dimensi 1080px.
 */
export async function compressImage(file: File): Promise<CompressedMediaResult> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.readAsDataURL(file)
    reader.onload = (event) => {
      const img = new Image()
      img.src = event.target?.result as string
      img.onload = async () => {
        try {
          const baseName = file.name.replace(/\.[^/.]+$/, '') || 'memory'
          const result = await renderSourceToWebP(img, img.width, img.height, baseName)
          resolve(result)
        } catch (err) {
          reject(err)
        }
      }
      img.onerror = (error) => reject(error)
    }
    reader.onerror = (error) => reject(error)
  })
}

/**
 * Mengambil satu frame dari kamera (<video>) dan langsung mengompresinya ke format WebP.
 */
export async function compressVideoFrame(
  video: HTMLVideoElement,
  mirrorHorizontal = false
): Promise<CompressedMediaResult> {
  const width = video.videoWidth || 1080
  const height = video.videoHeight || 1920
  return renderSourceToWebP(video, width, height, `capture_${Date.now()}`, mirrorHorizontal)
}

/**
 * Memvalidasi ukuran serta durasi video (maks. 20 detik) di sisi klien sebelum upload.
 */
export async function validateAndPrepareVideo(file: File): Promise<CompressedMediaResult> {
  return new Promise((resolve, reject) => {
    if (file.size > MEDIA_LIMITS.VIDEO_MAX_BYTES) {
      reject(new Error('Ukuran file video terlalu besar (maksimal 15MB sebelum kompresi server/klien).'))
      return
    }

    const video = document.createElement('video')
    video.preload = 'metadata'
    video.src = URL.createObjectURL(file)

    video.onloadedmetadata = () => {
      window.URL.revokeObjectURL(video.src)
      const duration = Math.round(video.duration)

      if (duration > MEDIA_LIMITS.VIDEO_MAX_DURATION_SEC) {
        reject(
          new Error(
            `Durasi video ${duration} detik melebihi batas maksimal ${MEDIA_LIMITS.VIDEO_MAX_DURATION_SEC} detik (NFR-02).`
          )
        )
        return
      }

      resolve({
        file,
        previewUrl: URL.createObjectURL(file),
        mediaType: 'video',
        durationSec: duration,
      })
    }

    video.onerror = () => {
      reject(new Error('Gagal membaca metadata video.'))
    }
  })
}

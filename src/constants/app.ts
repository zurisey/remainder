export const APP_NAME = 'ReMainDer'
export const APP_TAGLINE = 'Platform Kenang-Kenangan Privat Lingkar Pertemanan'

export const CONTACT_INSTAGRAM = {
  HANDLE: '@zurykami_',
  URL: 'https://www.instagram.com/zurykami_/',
} as const

export const STORAGE_KEYS = {
  DEVICE_ID: 'circle_memory_device_id',
  NICKNAME: 'circle_memory_nickname',
} as const

export const DEFAULT_CODES = {
  ADMIN_FALLBACK: 'ADM-GENG26#',
  SAMPLE_ROOM: 'GENG-2026',
  SAMPLE_ROOM_NAME: 'Circle Kita',
} as const

export const MEDIA_LIMITS = {
  IMAGE_MAX_DIM: 1080,
  IMAGE_WEBP_QUALITY: 0.78,
  VIDEO_MAX_DURATION_SEC: 20,
  VIDEO_MAX_BYTES: 15 * 1024 * 1024,
  MAX_CAPTION_LENGTH: 500,
} as const

export const STORAGE_BUCKETS = {
  MEMORIES: 'memories-media',
} as const

export const NAV_INFO_CONTENT = {
  about: {
    title: 'Tentang ReMainDer',
    subtitle: 'Ruang arsip kenangan privat tanpa algoritma publik.',
    items: [
      {
        heading: 'Apa itu ReMainDer?',
        body: 'ReMainDer adalah kapsul waktu digital untuk lingkar pertemanan. Semua foto dan video tersusun kronologis dari kenangan awal hingga momen terbaru—tidak tenggelam di grup chat.',
      },
      {
        heading: 'Tanpa Registrasi Rumit',
        body: 'Cukup masukkan Kode Room dari admin dan Nama Panggilanmu. Identitas perangkat disimpan secara privat di browser untuk mengelola unggahan pribadimu.',
      },
    ],
  },
  faq: {
    title: 'Pertanyaan Umum (FAQ)',
    subtitle: 'Informasi singkat seputar penggunaan room & media.',
    items: [
      {
        heading: 'Bagaimana cara mendapatkan Kode Room?',
        body: 'Hubungi admin atau DM Instagram @zurykami_. Contoh kode demo bawaan adalah GENG-2026.',
      },
      {
        heading: 'Apa saja batasan media yang bisa diunggah?',
        body: 'Foto otomatis dikompresi ke format WebP maksimal 1080px agar hemat kuota, sedangkan video berdurasi maksimal 20 detik.',
      },
      {
        heading: 'Bisakah saya menghapus atau mengedit caption?',
        body: 'Ya! Buka menu titik tiga (⋮) di pojok kanan atas feed lalu pilih Riwayat Unggahan untuk menyunting caption atau menghapus media milikmu.',
      },
    ],
  },
  contact: {
    title: 'Hubungi Admin',
    subtitle: 'Butuh room baru atau kode akses khusus?',
    items: [
      {
        heading: 'Direct Message Instagram',
        body: 'Untuk permintaan pembuatan room baru, kendala akses, atau pertanyaan seputar ReMainDer, kamu bisa langsung mengirim DM ke Instagram @zurykami_.',
      },
    ],
  },
} as const

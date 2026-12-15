export type UserRole = 'none' | 'member' | 'admin'

export type MediaType = 'image' | 'video'

export interface Room {
  id: string
  name: string
  access_code: string
  is_active?: boolean
  created_at: string
  updated_at?: string
}

export interface Memory {
  id: string
  room_id: string
  uploader_name: string
  device_id: string
  media_type: MediaType
  storage_path: string
  media_url: string
  thumbnail_url: string | null
  duration_sec: number | null
  caption: string
  memory_year?: number
  created_at: string
  updated_at?: string
}

export interface EntryVerifyResult {
  role: 'admin' | 'member' | 'invalid'
  room?: Room
}

export type InfoModalTopic = 'contact' | 'about' | 'faq' | null

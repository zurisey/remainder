import { supabase } from './client'
import { STORAGE_BUCKETS } from '@/constants/app'
import type { EntryVerifyResult, Memory, Room } from '@/types'

/**
 * Verifikasi kode masuk (Kode Room anggota atau Kode Rahasia Admin).
 */
export async function verifyEntryCode(code: string): Promise<EntryVerifyResult> {
  const { data, error } = await supabase.rpc('verify_entry_code', { p_code: code })
  if (error) throw error
  return data as EntryVerifyResult
}

/**
 * Ambil daftar seluruh room (khusus tampilan Admin Panel).
 */
export async function fetchAllRooms(): Promise<Room[]> {
  const { data, error } = await supabase
    .from('rooms')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) throw error
  return (data as Room[]) || []
}

/**
 * Buat atau perbarui room melalui RPC admin_upsert_room.
 */
export async function adminUpsertRoom(
  adminCode: string,
  roomId: string | null,
  name: string,
  accessCode: string
) {
  const { data, error } = await supabase.rpc('admin_upsert_room', {
    p_admin_code: adminCode,
    p_room_id: roomId,
    p_name: name,
    p_access_code: accessCode,
  })
  if (error) throw error
  return data
}

/**
 * Hapus room beserta seluruh media terkait melalui RPC admin_delete_room.
 */
export async function adminDeleteRoom(adminCode: string, roomId: string) {
  const { data, error } = await supabase.rpc('admin_delete_room', {
    p_admin_code: adminCode,
    p_room_id: roomId,
  })
  if (error) throw error
  return data
}

/**
 * Ambil daftar memori kronologis dalam sebuah room (opsional filter tahun).
 */
export async function fetchRoomMemories(
  roomId: string,
  yearFilter: number | 'All' = 'All'
): Promise<Memory[]> {
  let query = supabase
    .from('memories')
    .select('*')
    .eq('room_id', roomId)
    .order('created_at', { ascending: true })

  if (yearFilter !== 'All') {
    query = query.eq('memory_year', yearFilter)
  }

  const { data, error } = await query
  if (error) throw error
  return (data as Memory[]) || []
}

/**
 * Perbarui caption memori milik device_id tertentu.
 */
export async function updateMyMemory(memoryId: string, deviceId: string, caption: string) {
  const { data, error } = await supabase.rpc('update_my_memory', {
    p_memory_id: memoryId,
    p_device_id: deviceId,
    p_caption: caption,
  })
  if (error) throw error
  return data
}

/**
 * Hapus memori milik device_id tertentu serta file fisik terkait di Supabase Storage.
 */
export async function deleteMyMemory(memoryId: string, deviceId: string) {
  const { data, error } = await supabase.rpc('delete_my_memory', {
    p_memory_id: memoryId,
    p_device_id: deviceId,
  })
  if (error) throw error

  const storagePath =
    typeof data === 'string'
      ? data
      : data && typeof data === 'object' && 'storage_path' in data
        ? String((data as { storage_path?: unknown }).storage_path || '')
        : ''

  if (storagePath) {
    await supabase.storage.from(STORAGE_BUCKETS.MEMORIES).remove([storagePath])
  }

  return data
}

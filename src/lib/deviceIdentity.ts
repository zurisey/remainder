import { STORAGE_KEYS } from '@/constants/app'

/**
 * Menghasilkan atau mengambil device_id persisten di localStorage untuk kepemilikan memori.
 */
export function getOrCreateDeviceId(): string {
  if (typeof window === 'undefined') return 'server-device-id'

  let deviceId = localStorage.getItem(STORAGE_KEYS.DEVICE_ID)

  if (!deviceId) {
    deviceId = 'dev_' + Math.random().toString(36).substring(2) + Date.now().toString(36)
    localStorage.setItem(STORAGE_KEYS.DEVICE_ID, deviceId)
  }

  return deviceId
}

export function getSavedNickname(): string {
  if (typeof window === 'undefined') return ''
  return localStorage.getItem(STORAGE_KEYS.NICKNAME) || ''
}

export function saveNickname(nickname: string): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(STORAGE_KEYS.NICKNAME, nickname.trim())
}

export function clearNickname(): void {
  if (typeof window === 'undefined') return
  localStorage.removeItem(STORAGE_KEYS.NICKNAME)
}

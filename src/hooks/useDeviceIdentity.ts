'use client'

import { useEffect, useState } from 'react'
import {
  clearNickname,
  getOrCreateDeviceId,
  getSavedNickname,
  saveNickname,
} from '@/lib/deviceIdentity'

/**
 * Mengelola device_id dan nama panggilan pengguna di browser localStorage.
 */
export function useDeviceIdentity() {
  const [deviceId, setDeviceId] = useState('')
  const [uploaderName, setUploaderName] = useState('')

  useEffect(() => {
    setDeviceId(getOrCreateDeviceId())
    setUploaderName(getSavedNickname())
  }, [])

  const updateNickname = (nickname: string) => {
    saveNickname(nickname)
    setUploaderName(nickname.trim() || 'Teman')
  }

  const resetNickname = () => {
    clearNickname()
    setUploaderName('')
  }

  return {
    deviceId,
    uploaderName,
    updateNickname,
    resetNickname,
  }
}

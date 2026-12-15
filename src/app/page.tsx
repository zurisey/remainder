'use client'

import React, { useState } from 'react'
import AdminPanel from '@/components/admin/AdminPanel'
import MemoryFeed from '@/components/feed/MemoryFeed'
import HeroSection from '@/components/landing/HeroSection'
import { useDeviceIdentity } from '@/hooks/useDeviceIdentity'
import { getSavedNickname } from '@/lib/deviceIdentity'
import type { Room, UserRole } from '@/types'

export default function Home() {
  const [role, setRole] = useState<UserRole>('none')
  const [room, setRoom] = useState<Room | null>(null)
  const [adminCode, setAdminCode] = useState<string | undefined>(undefined)

  const { deviceId, uploaderName, updateNickname, resetNickname } = useDeviceIdentity()

  const handleLoginSuccess = (
    loginRole: 'admin' | 'member',
    selectedRoom?: Room,
    adminCodeUsed?: string
  ) => {
    setRole(loginRole)
    if (selectedRoom) {
      setRoom(selectedRoom)
    }
    if (adminCodeUsed) {
      setAdminCode(adminCodeUsed)
    }
    if (loginRole === 'member') {
      const saved = getSavedNickname() || 'Teman'
      updateNickname(saved)
    }
  }

  const handleLogout = () => {
    setRole('none')
    setRoom(null)
    setAdminCode(undefined)
    resetNickname()
  }

  if (role === 'admin') {
    return <AdminPanel adminCode={adminCode} onLogout={handleLogout} />
  }

  if (role === 'member' && room) {
    return (
      <MemoryFeed
        room={room}
        deviceId={deviceId}
        uploaderName={uploaderName}
        onLogout={handleLogout}
      />
    )
  }

  return <HeroSection onLoginSuccess={handleLoginSuccess} />
}

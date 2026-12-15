'use client'

import React, { useState } from 'react'
import { DEFAULT_CODES } from '@/constants/app'
import { getOrCreateDeviceId, saveNickname } from '@/lib/deviceIdentity'
import { verifyEntryCode } from '@/lib/supabase/rpc'
import type { Room } from '@/types'

interface EntryCardProps {
  onLoginSuccess: (role: 'admin' | 'member', room?: Room, adminCodeUsed?: string) => void
}

/**
 * Kartu Dual-Code Gate (Masuk ke Room Kenangan) pada Hero Section.
 */
export default function EntryCard({ onLoginSuccess }: EntryCardProps) {
  const [code, setCode] = useState('')
  const [nickname, setNickname] = useState('')
  const [showPresetMenu, setShowPresetMenu] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg('')

    const trimmedCode = code.trim()
    if (!trimmedCode) {
      setErrorMsg('Masukkan kode room atau kode admin terlebih dahulu.')
      return
    }

    setLoading(true)
    try {
      getOrCreateDeviceId()
      const result = await verifyEntryCode(trimmedCode)

      if (!result || result.role === 'invalid') {
        setErrorMsg('Kode yang Anda masukkan salah atau room tidak aktif.')
        return
      }

      if (result.role === 'admin') {
        onLoginSuccess('admin', undefined, trimmedCode)
      } else if (result.role === 'member') {
        if (!nickname.trim()) {
          setErrorMsg('Masukkan nama panggilan Anda untuk masuk ke room.')
          return
        }
        saveNickname(nickname)
        onLoginSuccess('member', result.room)
      }
    } catch (err) {
      console.error(err)
      setErrorMsg('Terjadi kesalahan koneksi saat verifikasi kode.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-full max-w-[410px] bg-white border border-[#18202C]/10 rounded-[24px] p-6 sm:p-7 shadow-soft-card relative">
      <h1 className="text-xl sm:text-[22px] font-bold text-[#0D1117] tracking-tight mb-1.5">
        Masuk ke Room Kenangan
      </h1>

      <p className="text-xs sm:text-[13px] text-[#94A3B8] leading-relaxed mb-5">
        Setiap momen punya cerita, masuklah untuk merajut kembali kenangan manis bersama mereka.
      </p>

      <form onSubmit={handleSubmit} className="space-y-3.5">
        {/* Kode Room / Admin */}
        <div className="relative">
          <label htmlFor="entry-code" className="block text-xs font-semibold text-[#0D1117] mb-1.5">
            Kode Room
          </label>
          <div className="flex items-center gap-2.5 bg-[#F3F6FA] border border-[#18202C]/12 rounded-[12px] px-3.5 py-2.5 focus-within:border-[#8AB8A8] focus-within:ring-2 focus-within:ring-[#8AB8A8]/25 transition">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#94A3B8"
              strokeWidth="2"
              className="shrink-0"
              aria-hidden="true"
            >
              <circle cx="7.5" cy="15.5" r="4.5" />
              <path d="M21 2l-9.6 9.6M15.5 7.5l3 3" strokeLinecap="round" />
            </svg>
            <input
              id="entry-code"
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder={`${DEFAULT_CODES.SAMPLE_ROOM} atau Kode Admin`}
              className="w-full bg-transparent text-sm font-medium text-[#0D1117] placeholder:text-[#94A3B8] focus:outline-none"
              required
            />
            <button
              type="button"
              onClick={() => setShowPresetMenu((prev) => !prev)}
              aria-label="Pilih contoh kode room"
              title="Isi contoh kode room"
              className="text-[#94A3B8] hover:text-[#0D1117] transition p-0.5"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          {showPresetMenu && (
            <div className="absolute right-0 mt-1.5 w-full bg-white border border-[#18202C]/12 rounded-[12px] shadow-lg py-1.5 z-20 animate-fadeIn">
              <button
                type="button"
                onClick={() => {
                  setCode(DEFAULT_CODES.SAMPLE_ROOM)
                  setShowPresetMenu(false)
                }}
                className="w-full text-left px-3.5 py-2 text-xs hover:bg-[#F3F6FA] flex items-center justify-between text-[#0D1117]"
              >
                <span className="font-semibold">{DEFAULT_CODES.SAMPLE_ROOM}</span>
                <span className="text-[#94A3B8]">{DEFAULT_CODES.SAMPLE_ROOM_NAME}</span>
              </button>
            </div>
          )}
        </div>

        {/* Nama Panggilan */}
        <div>
          <label htmlFor="entry-nickname" className="block text-xs font-semibold text-[#0D1117] mb-1.5">
            Nama Panggilan
          </label>
          <div className="flex items-center gap-2.5 bg-[#F3F6FA] border border-[#18202C]/12 rounded-[12px] px-3.5 py-2.5 focus-within:border-[#8AB8A8] focus-within:ring-2 focus-within:ring-[#8AB8A8]/25 transition">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#94A3B8"
              strokeWidth="2"
              className="shrink-0"
              aria-hidden="true"
            >
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" strokeLinecap="round" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            <input
              id="entry-nickname"
              type="text"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              placeholder="Raka"
              className="w-full bg-transparent text-sm font-medium text-[#0D1117] placeholder:text-[#94A3B8] focus:outline-none"
            />
          </div>
        </div>

        {errorMsg && (
          <div className="bg-[#F87171]/12 border border-[#F87171]/40 text-[#b91c1c] text-xs px-3.5 py-2.5 rounded-[12px] font-medium">
            {errorMsg}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[#8AB8A8] hover:bg-[#76A695] text-[#0D1117] font-semibold py-3 rounded-[12px] transition shadow-sm disabled:opacity-50 text-sm flex items-center justify-center gap-2"
        >
          <span>{loading ? 'Memverifikasi...' : 'Masuk'}</span>
          {!loading && <span aria-hidden="true">→</span>}
        </button>
      </form>

      <p className="text-[11px] text-[#94A3B8] text-center mt-4">
        Hubungi admin untuk kode room khusus buat kamu
      </p>
    </div>
  )
}

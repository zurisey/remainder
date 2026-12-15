import React from 'react'
import { APP_NAME } from '@/constants/app'

/**
 * Footer halaman utama menggunakan warna teks sekunder Muted Slate (#94A3B8).
 */
export default function Footer() {
  return (
    <footer className="w-full py-3 px-4 text-center relative z-10 shrink-0">
      <p className="text-xs text-[#94A3B8] font-medium">
        © {new Date().getFullYear()} {APP_NAME}. All rights reserved.
      </p>
    </footer>
  )
}

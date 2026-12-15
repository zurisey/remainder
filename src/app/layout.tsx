import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'ReMainDer — Ruang Kenangan Privat',
  description: 'Platform Kenang-Kenangan Privat Lingkar Pertemanan',
  icons: {
    icon: '/icons/favicon-new.jpeg',
    shortcut: '/icons/favicon-new.jpeg',
    apple: '/icons/favicon-new.jpeg',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id">
      <body
        className={`${inter.className} bg-[#F3F6FA] text-[#0D1117] antialiased selection:bg-[#8AB8A8] selection:text-[#0D1117]`}
      >
        {children}
      </body>
    </html>
  )
}

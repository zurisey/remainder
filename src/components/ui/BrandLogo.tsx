import React from 'react'
import { APP_NAME } from '@/constants/app'

interface BrandLogoProps {
  className?: string
  showText?: boolean
}

/**
 * Logo ReMainDer menggunakan aset favicon-new.jpeg terbaru.
 */
export default function BrandLogo({ className = '', showText = true }: BrandLogoProps) {
  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden border border-[#18202C]/10 bg-[#F3F6FA] shrink-0 flex items-center justify-center">
        <img
          src="/icons/favicon-new.jpeg"
          alt={`${APP_NAME} Logo`}
          className="w-full h-full object-cover scale-[1.45]"
        />
      </div>
      {showText && (
        <span className="text-[18px] sm:text-[19px] font-bold tracking-tight text-[#0D1117]">
          {APP_NAME}
        </span>
      )}
    </div>
  )
}

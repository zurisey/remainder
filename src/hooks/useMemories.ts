'use client'

import { useCallback, useEffect, useState } from 'react'
import { fetchRoomMemories } from '@/lib/supabase/rpc'
import type { Memory } from '@/types'

/**
 * Mengelola daftar memori room, filter tahun dinamis, serta indeks memori aktif.
 */
export function useMemories(roomId: string) {
  const [memories, setMemories] = useState<Memory[]>([])
  const [years, setYears] = useState<number[]>([])
  const [selectedYear, setSelectedYear] = useState<number | 'All'>('All')
  const [loading, setLoading] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)

  const scrollToMemory = useCallback((index: number, behavior: ScrollBehavior = 'smooth') => {
    setActiveIndex(index)
    requestAnimationFrame(() => {
      document.getElementById(`memory-${index}`)?.scrollIntoView({ behavior })
    })
  }, [])

  const loadMemories = useCallback(
    async (yearFilter: number | 'All' = selectedYear, jumpToMemoryId?: string) => {
      setLoading(true)
      try {
        const list = await fetchRoomMemories(roomId, yearFilter)
        setMemories(list)

        if (yearFilter === 'All') {
          const uniqueYears = Array.from(
            new Set(list.map((m) => m.memory_year).filter((y): y is number => Boolean(y)))
          ).sort((a, b) => a - b)
          setYears(uniqueYears)
        }

        if (jumpToMemoryId) {
          const targetIdx = list.findIndex((m) => m.id === jumpToMemoryId)
          if (targetIdx !== -1) {
            scrollToMemory(targetIdx, 'smooth')
          }
        } else if (list.length > 0) {
          scrollToMemory(0, 'auto')
        } else {
          setActiveIndex(0)
        }
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    },
    [roomId, selectedYear, scrollToMemory]
  )

  useEffect(() => {
    loadMemories(selectedYear)
  }, [selectedYear, roomId, loadMemories])

  return {
    memories,
    years,
    selectedYear,
    setSelectedYear,
    loading,
    activeIndex,
    setActiveIndex,
    scrollToMemory,
    refreshMemories: (jumpToMemoryId?: string) => loadMemories(selectedYear, jumpToMemoryId),
  }
}

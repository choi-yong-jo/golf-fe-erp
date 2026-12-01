import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { useQuery } from '@tanstack/react-query'
import { api } from '@/api/client'
import type { Schema } from '@/api/types'
import { useAuth } from './AuthContext'

type GolfCourse = Schema<'CourseGolfCourseResponse'>
const KEY = 'golf-erp.golfCourseId'

interface GolfCourseState {
  golfCourses: GolfCourse[]
  /** 헤더에서 고른 현재 골프장. 목록 필터·등록 폼의 기본값으로 쓴다 */
  golfCourseId: number | undefined
  golfCourse: GolfCourse | undefined
  setGolfCourseId: (id: number) => void
  isLoading: boolean
}

const Ctx = createContext<GolfCourseState | null>(null)

export function GolfCourseProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth()
  const [golfCourseId, setId] = useState<number | undefined>(() => {
    const v = Number(localStorage.getItem(KEY))
    return v > 0 ? v : undefined
  })
  const { data = [], isLoading } = useQuery({
    queryKey: ['/api/golf-courses', 'context'],
    queryFn: () => api.get<GolfCourse[]>('/api/golf-courses'),
    enabled: !!user,
    staleTime: 5 * 60_000,
  })

  useEffect(() => {
    if (!data.length) return
    if (!golfCourseId || !data.some((g) => g.id === golfCourseId)) {
      const first = data.find((g) => g.active) ?? data[0]
      setId(first.id)
    }
  }, [data, golfCourseId])

  const value = useMemo<GolfCourseState>(
    () => ({
      golfCourses: data,
      golfCourseId,
      golfCourse: data.find((g) => g.id === golfCourseId),
      setGolfCourseId: (id) => {
        localStorage.setItem(KEY, String(id))
        setId(id)
      },
      isLoading,
    }),
    [data, golfCourseId, isLoading],
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useGolfCourse() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('GolfCourseProvider 밖에서 useGolfCourse 를 쓸 수 없습니다')
  return ctx
}

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { api, setUnauthorizedHandler, tokenStore } from '@/api/client'
import type { Schema } from '@/api/types'

type Me = Schema<'SystemMe'>

interface AuthState {
  user: Me | null
  loading: boolean
  login: (username: string, password: string) => Promise<void>
  logout: () => void
  /** 모듈 권한(예: 'ROUND') 확인. write=true 면 *_WRITE 필요 */
  can: (module: string, write?: boolean) => boolean
}

const AuthContext = createContext<AuthState | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<Me | null>(null)
  const [loading, setLoading] = useState(() => !!tokenStore.access)
  const qc = useQueryClient()

  const logout = useCallback(() => {
    tokenStore.clear()
    setUser(null)
    qc.clear()
  }, [qc])

  useEffect(() => {
    setUnauthorizedHandler(() => setUser(null))
    if (!tokenStore.access) return
    api
      .get<Me>('/api/auth/me')
      .then(setUser)
      .catch(() => tokenStore.clear())
      .finally(() => setLoading(false))
  }, [])

  const login = useCallback(async (username: string, password: string) => {
    const t = await api.post<Schema<'SystemTokenResponse'>>('/api/auth/login', { username, password })
    tokenStore.set(t)
    setUser(t.user ?? (await api.get<Me>('/api/auth/me')))
  }, [])

  const can = useCallback(
    (module: string, write = false) => {
      if (!user) return false
      if (user.admin || user.role === 'ADMIN') return true
      const p = new Set(user.permissions ?? [])
      return p.has(`${module}_WRITE`) || (!write && p.has(`${module}_READ`))
    },
    [user],
  )

  const value = useMemo(() => ({ user, loading, login, logout, can }), [user, loading, login, logout, can])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('AuthProvider 밖에서 useAuth 를 쓸 수 없습니다')
  return ctx
}

import axios, { AxiosError, type AxiosRequestConfig } from 'axios'
import type { ApiError } from './types'
import type { Schema } from './types'

const ACCESS = 'golf-erp.accessToken'
const REFRESH = 'golf-erp.refreshToken'

export const tokenStore = {
  get access() {
    return localStorage.getItem(ACCESS)
  },
  get refresh() {
    return localStorage.getItem(REFRESH)
  },
  set(t: Schema<'SystemTokenResponse'>) {
    if (t.accessToken) localStorage.setItem(ACCESS, t.accessToken)
    if (t.refreshToken) localStorage.setItem(REFRESH, t.refreshToken)
  },
  clear() {
    localStorage.removeItem(ACCESS)
    localStorage.removeItem(REFRESH)
  },
}

export const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '',
  timeout: 30000,
  paramsSerializer: { indexes: null },
})

http.interceptors.request.use((config) => {
  const token = tokenStore.access
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

/** 인증이 완전히 끊겼을 때(재발급 실패) 호출된다. AuthProvider 가 등록한다. */
let onUnauthorized: () => void = () => {}
export function setUnauthorizedHandler(fn: () => void) {
  onUnauthorized = fn
}

let refreshing: Promise<string | null> | null = null

async function refreshAccessToken(): Promise<string | null> {
  const refreshToken = tokenStore.refresh
  if (!refreshToken) return null
  try {
    const { data } = await axios.post<Schema<'SystemTokenResponse'>>(
      `${http.defaults.baseURL}/api/auth/refresh`,
      { refreshToken },
    )
    tokenStore.set(data)
    return data.accessToken ?? null
  } catch {
    return null
  }
}

http.interceptors.response.use(
  (res) => res,
  async (error: AxiosError) => {
    const original = error.config as (AxiosRequestConfig & { _retry?: boolean }) | undefined
    const url = original?.url ?? ''
    if (error.response?.status === 401 && original && !original._retry && !url.includes('/api/auth/')) {
      original._retry = true
      refreshing ??= refreshAccessToken().finally(() => {
        refreshing = null
      })
      const token = await refreshing
      if (token) {
        original.headers = { ...original.headers, Authorization: `Bearer ${token}` }
        return http(original)
      }
      tokenStore.clear()
      onUnauthorized()
    }
    return Promise.reject(error)
  },
)

/** 서버 오류 응답에서 사용자에게 보여 줄 문구를 꺼낸다 */
export function errorMessage(err: unknown): string {
  if (axios.isAxiosError(err)) {
    const data = err.response?.data as ApiError | undefined
    if (data?.errors?.length) {
      return data.errors.map((e) => (e.field ? `${e.field}: ${e.message}` : e.message)).join('\n')
    }
    if (data?.message) return data.message
    if (err.response?.status === 403) return '이 작업을 할 권한이 없습니다.'
    if (!err.response) return '서버에 연결할 수 없습니다.'
    return `요청이 실패했습니다. (${err.response.status})`
  }
  return err instanceof Error ? err.message : String(err)
}

/** 빈 문자열·undefined 쿼리 파라미터를 뺀다 */
export function cleanParams(params?: Record<string, unknown>) {
  if (!params) return undefined
  const out: Record<string, unknown> = {}
  for (const [k, v] of Object.entries(params)) {
    if (v === undefined || v === null || v === '') continue
    if (Array.isArray(v) && v.length === 0) continue
    out[k] = v
  }
  return out
}

export const api = {
  get: <T>(url: string, params?: Record<string, unknown>) =>
    http.get<T>(url, { params: cleanParams(params) }).then((r) => r.data),
  post: <T>(url: string, body?: unknown, params?: Record<string, unknown>) =>
    http.post<T>(url, body, { params: cleanParams(params) }).then((r) => r.data),
  put: <T>(url: string, body?: unknown) => http.put<T>(url, body).then((r) => r.data),
  patch: <T>(url: string, body?: unknown) => http.patch<T>(url, body).then((r) => r.data),
  delete: <T>(url: string) => http.delete<T>(url).then((r) => r.data),
}

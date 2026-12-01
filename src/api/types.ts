import type { components } from './schema'

/** OpenAPI 스키마 타입. 예: Schema<'MemberResponse'> */
export type Schemas = components['schemas']
export type Schema<K extends keyof Schemas> = Schemas[K]

export interface PageResult<T> {
  items: T[]
  page: number
  size: number
  total: number
}

export interface ApiError {
  status?: number
  message?: string
  code?: string
  errors?: { field?: string; message?: string }[]
}

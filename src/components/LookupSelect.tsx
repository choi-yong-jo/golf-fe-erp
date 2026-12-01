import { useEffect, useMemo, useState } from 'react'
import { Select, type SelectProps } from 'antd'
import { useQuery } from '@tanstack/react-query'
import { api } from '@/api/client'
import { LOOKUPS, type LookupDef, type LookupKey } from '@/lib/lookups'
import { useGolfCourse } from '@/auth/GolfCourseContext'

interface Props extends Omit<SelectProps, 'options'> {
  lookup: LookupKey
  /** 추가 조회 조건. null 이면 아직 조회하지 않는다(상위 값 미선택) */
  params?: Record<string, unknown> | null
  /** 현재 골프장으로 거르지 않는다 */
  allGolfCourses?: boolean
}

function useDebounced<T>(value: T, ms = 300) {
  const [v, setV] = useState(value)
  useEffect(() => {
    const t = setTimeout(() => setV(value), ms)
    return () => clearTimeout(t)
  }, [value, ms])
  return v
}

export function useLookupOptions(lookup: LookupKey, params?: Record<string, unknown> | null, keyword = '', allGolfCourses = false) {
  const def: LookupDef = LOOKUPS[lookup]
  const { golfCourseId } = useGolfCourse()
  const q: Record<string, unknown> = {
    ...(def.params ?? {}),
    ...(def.byGolfCourse && !allGolfCourses && golfCourseId ? { golfCourseId } : {}),
    ...(params ?? {}),
    ...(def.paged ? { page: 0, size: def.search ? 50 : 200 } : {}),
    ...(def.search && keyword ? { [def.search]: keyword } : {}),
  }
  // URL 템플릿({storeId} 등)은 파라미터로 채우고 쿼리에서 뺀다. 값이 없으면 조회하지 않는다
  let url = def.url
  let blocked = params === null
  for (const [, key] of def.url.matchAll(/\{(\w+)\}/g)) {
    if (q[key] == null || q[key] === '') blocked = true
    url = url.replace(`{${key}}`, String(q[key]))
    delete q[key]
  }
  const query = useQuery({
    queryKey: [url, 'lookup', q],
    enabled: !blocked,
    staleTime: 60_000,
    queryFn: async () => {
      const data = await api.get<any>(url, q)
      const rows: any[] = def.paged ? data.items : data
      return rows.map((r) => ({ value: r[def.value ?? 'id'], label: def.label(r), row: r }))
    },
  })
  return { ...query, blocked }
}

export default function LookupSelect({ lookup, params, allGolfCourses, ...rest }: Props) {
  const def: LookupDef = LOOKUPS[lookup]
  const [search, setSearch] = useState('')
  const keyword = useDebounced(search)
  const { data = [], isFetching, blocked } = useLookupOptions(lookup, params, def.search ? keyword : '', allGolfCourses)
  const options = useMemo(() => data.map(({ value, label }) => ({ value, label })), [data])

  return (
    <Select
      showSearch
      allowClear
      loading={isFetching}
      options={options}
      optionFilterProp="label"
      filterOption={def.search ? false : undefined}
      onSearch={def.search ? setSearch : undefined}
      placeholder={blocked ? '상위 항목을 먼저 고르세요' : '선택'}
      {...rest}
      disabled={blocked || rest.disabled}
      style={{ width: '100%', ...rest.style }}
    />
  )
}

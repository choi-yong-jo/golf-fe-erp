import { Typography } from 'antd'
import { useGolfCourse } from '@/auth/GolfCourseContext'
import { DAYS_OF_WEEK } from '@/lib/enums'
import { field, type FieldDef, type Option } from '@/lib/schema'
import type { ActionDef } from '@/components/CrudPage'

export { field }

export const kw = field('keyword', 'text', { placeholder: '검색어' })
export const fromTo: FieldDef[] = [field('from', 'date'), field('to', 'date')]
export const enumF = (name: string, more: Partial<FieldDef> = {}) => field(name, 'enum', more)
export const boolF = (name: string, label?: string) => field(name, 'bool', label ? { label } : {})
export const lookupF = (name: string, more: Partial<FieldDef> = {}) => field(name, 'lookup', more)

/** 값 목록 -> 선택지(표시명은 enum 사전에서 찾는다) */
export const opts = (values: (string | number)[]): Option[] => values.map((v) => ({ value: v, label: String(v) }))

export const PAYMENT_METHODS = ['CASH', 'CARD', 'BANK_TRANSFER', 'KAKAO_PAY', 'NAVER_PAY', 'ETC']
export const HOLE_OPTIONS: Option[] = [9, 18, 27, 36].map((v) => ({ value: v, label: `${v}홀` }))
export const WEEKDAY_OPTIONS: Option[] = DAYS_OF_WEEK

/** 사용/사용 중지 전환(PATCH {active}) */
export function toggleActive(path: (row: any) => string, key = 'active', method: 'patch' | 'post' = 'patch'): ActionDef[] {
  return [
    { key: 'deactivate', label: '사용 중지', danger: true, method, path, visible: (r) => r[key], transform: () => ({ [key]: false }) },
    { key: 'activate', label: '사용', method, path, visible: (r) => !r[key], transform: () => ({ [key]: true }) },
  ]
}

/** 상태 변경(PATCH {status}) */
export function statusAction(path: (row: any) => string, schema: string, more: Partial<ActionDef> = {}): ActionDef {
  return { key: 'status', label: '상태 변경', method: 'patch', path, schema, initial: (r) => ({ status: r.status }), ...more }
}

export function GolfCourseName({ id }: { id?: number | null }) {
  const { golfCourses } = useGolfCourse()
  if (id == null) return <Typography.Text type="secondary">전체</Typography.Text>
  return <>{golfCourses.find((g) => g.id === id)?.courseName ?? `#${id}`}</>
}

export const golfCourseCol = { key: 'golfCourseId', title: '골프장', render: (v: number) => <GolfCourseName id={v} /> }

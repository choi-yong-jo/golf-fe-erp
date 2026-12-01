/**
 * OpenAPI 스키마(src/api/openapi.json)로 폼 필드·컬럼 타입을 만든다.
 * 요청 DTO 가 바뀌면 `npm run gen:api` 만 다시 돌리면 폼이 따라 바뀐다.
 */
import spec from '@/api/openapi.json'
import { fieldLabel } from './labels'
import { LOOKUPS, type LookupKey } from './lookups'

type JsonSchema = {
  type?: string
  format?: string
  enum?: string[]
  items?: JsonSchema
  $ref?: string
  properties?: Record<string, JsonSchema>
  required?: string[]
  maxLength?: number
  minimum?: number
  maximum?: number
  uniqueItems?: boolean
}

const SCHEMAS = (spec as unknown as { schemas: Record<string, JsonSchema> }).schemas

export type FieldType =
  | 'text'
  | 'textarea'
  | 'password'
  | 'email'
  | 'int'
  | 'number'
  | 'money'
  | 'date'
  | 'month'
  /** yyyy-MM 문자열(쿼리 파라미터) */
  | 'yearMonth'
  | 'datetime'
  | 'time'
  | 'bool'
  | 'enum'
  | 'lookup'
  | 'multiLookup'
  | 'weekdays'
  | 'file'
  | 'list'
  | 'tags'

export interface Option {
  value: string | number | boolean
  label: string
}

export interface FieldDef {
  name: string
  label: string
  type: FieldType
  required?: boolean
  maxLength?: number
  min?: number
  max?: number
  /** enum 선택지 */
  options?: Option[]
  /** enum 표시명 scope (lib/enums) */
  enumScope?: string
  /** 원격 선택(외래 키) */
  lookup?: LookupKey
  /** 같은 폼의 다른 값으로 lookup 파라미터를 만든다(예: facilityId 로 공간 종류 거르기) */
  lookupParams?: (values: Record<string, any>) => Record<string, unknown> | null
  /** list(하위 행 목록) 의 필드 */
  fields?: FieldDef[]
  /** 2 = 폼 한 줄 전체 */
  span?: 1 | 2
  disabled?: boolean
  hidden?: boolean
  placeholder?: string
  help?: string
  /** 다른 필드 값에 따라 보일지 정한다 */
  visible?: (values: Record<string, any>) => boolean
}

export type FieldOverride = Partial<FieldDef> | false

const TEXTAREA_NAMES = new Set([
  'memo',
  'description',
  'content',
  'message',
  'reason',
  'specialRequest',
  'answerContent',
  'conditionOut',
  'conditionIn',
  'itemRequest',
])
const MONEY_RE = /(amount|fee|price|cost|rent|rate|total)$/i
const TIME_NAMES = new Set([
  'startTime',
  'scheduledStart',
  'scheduledEnd',
  'checkInTime',
  'firstTime',
  'lastTime',
  'timeFrom',
  'timeTo',
  'teeOffTime',
  'time',
])

export function schemaOf(name: string): JsonSchema | undefined {
  return SCHEMAS[name]
}

export function refName(s?: JsonSchema): string | undefined {
  return s?.$ref?.split('/').pop()
}

/** 응답 스키마의 필드 타입(목록·상세 표시용) */
export function propType(schemaName: string | undefined, prop: string): FieldType | undefined {
  if (!schemaName) return undefined
  const p = SCHEMAS[schemaName]?.properties?.[prop]
  if (!p) return undefined
  return deriveType(prop, p)
}

export function propEnum(schemaName: string | undefined, prop: string): string[] | undefined {
  if (!schemaName) return undefined
  return SCHEMAS[schemaName]?.properties?.[prop]?.enum
}

function deriveType(name: string, p: JsonSchema): FieldType {
  if (p.enum) return 'enum'
  switch (p.type) {
    case 'boolean':
      return 'bool'
    case 'integer':
      if (name.endsWith('Id') && name in LOOKUPS) return 'lookup'
      if (name === 'menuImageFileId' || name === 'fileId') return 'file'
      return 'int'
    case 'number':
      return MONEY_RE.test(name) ? 'money' : 'number'
    case 'array':
      if (p.items?.$ref) return 'list'
      if (name === 'daysOfWeek') return 'weekdays'
      if (name.endsWith('Ids') || name === 'permissionCodes') return 'multiLookup'
      return 'tags'
    case 'string':
      if (p.format === 'date') return name === 'payPeriod' || name === 'period' ? 'month' : 'date'
      if (p.format === 'date-time') return 'datetime'
      if (p.format === 'email') return 'email'
      if (TIME_NAMES.has(name)) return 'time'
      if (/password/i.test(name)) return 'password'
      if (TEXTAREA_NAMES.has(name) || (p.maxLength ?? 0) > 500) return 'textarea'
      return 'text'
    default:
      return 'text'
  }
}

const MULTI_LOOKUP: Record<string, LookupKey> = {
  roleIds: 'roles',
  permissionCodes: 'permissions',
}

/**
 * 요청 스키마로 폼 필드 목록을 만든다.
 * overrides[name] = false 이면 그 필드를 뺀다. extra 는 스키마에 없는 필드를 덧붙인다.
 */
export function fieldsFromSchema(
  schemaName: string,
  overrides: Record<string, FieldOverride> = {},
  extra: FieldDef[] = [],
): FieldDef[] {
  const s = SCHEMAS[schemaName]
  if (!s) {
    console.warn(`[schema] ${schemaName} 이 openapi.json 에 없습니다`)
    return extra
  }
  const req = new Set(s.required ?? [])
  const out: FieldDef[] = []
  for (const [name, p] of Object.entries(s.properties ?? {})) {
    const ov = overrides[name]
    if (ov === false) continue
    const type = deriveType(name, p)
    const f: FieldDef = {
      name,
      label: fieldLabel(name),
      type,
      required: req.has(name),
      maxLength: p.maxLength,
    }
    if (type === 'enum') f.options = p.enum!.map((v) => ({ value: v, label: v }))
    if (type === 'lookup') f.lookup = name as LookupKey
    if (type === 'multiLookup') f.lookup = MULTI_LOOKUP[name]
    if (type === 'list') f.fields = fieldsFromSchema(refName(p.items)!, {})
    if (type === 'textarea' || type === 'list') f.span = 2
    out.push({ ...f, ...(ov || {}) })
  }
  return [...out, ...extra]
}

/** 필드 하나만 만들 때(필터 등) */
export function field(name: string, type: FieldType, more: Partial<FieldDef> = {}): FieldDef {
  return { name, label: fieldLabel(name), type, ...more, ...(type === 'lookup' && !more.lookup ? { lookup: name as LookupKey } : {}) }
}

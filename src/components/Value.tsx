import { Tag, Typography } from 'antd'
import { CheckCircleTwoTone, MinusCircleOutlined } from '@ant-design/icons'
import { enumInfo } from '@/lib/enums'
import { fmtDate, fmtDateTime, fmtMoney, fmtNumber, fmtTime } from '@/lib/format'
import type { FieldType } from '@/lib/schema'

export function EnumTag({ value, scope }: { value?: string | null; scope?: string }) {
  if (value == null || value === '') return <>-</>
  const info = enumInfo(value, scope)
  return (
    <Tag color={info.color} style={{ marginInlineEnd: 0 }}>
      {info.label}
    </Tag>
  )
}

export function BoolIcon({ value }: { value?: boolean | null }) {
  if (value == null) return <>-</>
  return value ? <CheckCircleTwoTone twoToneColor="#52c41a" /> : <MinusCircleOutlined style={{ color: '#bbb' }} />
}

/** 이름으로 짐작한 표시 형식(스키마가 없을 때) */
export function guessType(name: string, value: unknown): FieldType {
  if (typeof value === 'boolean') return 'bool'
  if (typeof value === 'number') {
    if (name === 'occupancyRate' || /Count$/.test(name)) return 'number'
    return /(amount|fee|price|cost|rent|rate|total|balance|paid|due|received|held|refunded)$/i.test(name) ? 'money' : 'number'
  }
  if (typeof value === 'string') {
    if (/^\d{4}-\d{2}-\d{2}T/.test(value)) return 'datetime'
    if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return 'date'
    if (/^\d{2}:\d{2}(:\d{2})?$/.test(value)) return 'time'
    if (/^[A-Z][A-Z0-9_]+$/.test(value) && /(status|type|Type|Status|method|category|channel|unit|visibility|action|resource|direction|lossFrom|Category|Unit|Method)$/.test(name)) return 'enum'
  }
  return 'text'
}

export function renderValue(name: string, value: unknown, type?: FieldType, scope?: string) {
  if (value === null || value === undefined || value === '') return <Typography.Text type="secondary">-</Typography.Text>
  const t = type ?? guessType(name, value)
  switch (t) {
    case 'enum':
      return <EnumTag value={String(value)} scope={scope} />
    case 'bool':
      return <BoolIcon value={Boolean(value)} />
    case 'money':
      return <span className="num">{fmtMoney(value)}</span>
    case 'number':
    case 'int':
      return <span className="num">{fmtNumber(value)}</span>
    case 'date':
    case 'month':
      return fmtDate(value)
    case 'datetime':
      return fmtDateTime(value)
    case 'time':
      return fmtTime(value)
    default:
      if (Array.isArray(value)) return value.length ? value.map(String).join(', ') : '-'
      if (typeof value === 'object') return <code>{JSON.stringify(value)}</code>
      return String(value)
  }
}

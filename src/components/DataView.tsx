import { Descriptions, Table, Typography } from 'antd'
import { fieldLabel } from '@/lib/labels'
import { propType, refName, schemaOf } from '@/lib/schema'
import { renderValue } from './Value'

/**
 * 응답 객체를 자동으로 보여 준다.
 * 스칼라 필드 -> Descriptions, 객체 배열 -> 하위 표, 객체 -> 묶음.
 * schema 를 주면 필드 타입(금액·코드값 등)을 스키마에서 읽는다.
 */
export interface DataViewProps {
  data: Record<string, any> | null | undefined
  schema?: string
  /** 보이지 않을 필드 */
  hide?: string[]
  /** 이 필드만 보인다(순서 유지) */
  only?: string[]
  enumScope?: string
  column?: number
  title?: string
}

const HIDE_ALWAYS = new Set(['version'])

function childSchema(schema: string | undefined, prop: string): string | undefined {
  if (!schema) return undefined
  const p = schemaOf(schema)?.properties?.[prop] as any
  if (!p) return undefined
  return refName(p.items) ?? refName(p)
}

export function AutoTable({ rows, schema, enumScope, hide = [] }: { rows: any[]; schema?: string; enumScope?: string; hide?: string[] }) {
  if (!rows.length) return <Typography.Text type="secondary">없음</Typography.Text>
  const keys = Array.from(new Set(rows.flatMap((r) => Object.keys(r ?? {})))).filter(
    (k) => !hide.includes(k) && !HIDE_ALWAYS.has(k) && rows.every((r) => r?.[k] == null || typeof r[k] !== 'object' || Array.isArray(r[k])) && !rows.every((r) => Array.isArray(r?.[k]) && typeof r[k][0] === 'object'),
  )
  return (
    <Table
      size="small"
      rowKey={(r, i) => r.id ?? r.itemId ?? i}
      dataSource={rows}
      pagination={rows.length > 20 ? { pageSize: 20 } : false}
      scroll={{ x: 'max-content' }}
      columns={keys.map((k) => ({
        key: k,
        dataIndex: k,
        title: fieldLabel(k),
        render: (v: unknown) => renderValue(k, v, propType(schema, k), enumScope),
      }))}
    />
  )
}

export default function DataView({ data, schema, hide = [], only, enumScope, column = 2, title }: DataViewProps) {
  if (!data) return null
  const entries = (only ? only.map((k) => [k, data[k]] as const) : Object.entries(data)).filter(
    ([k]) => !hide.includes(k) && !HIDE_ALWAYS.has(k),
  )
  const scalars = entries.filter(([, v]) => v == null || typeof v !== 'object' || (Array.isArray(v) && typeof v[0] !== 'object'))
  const arrays = entries.filter(([, v]) => Array.isArray(v) && typeof v[0] === 'object')
  const emptyArrays = entries.filter(([k, v]) => Array.isArray(v) && v.length === 0 && schema && childSchema(schema, k))
  const objects = entries.filter(([, v]) => v && typeof v === 'object' && !Array.isArray(v))

  return (
    <div className="data-view">
      <Descriptions bordered size="small" column={column} title={title} items={scalars
        .filter(([k, v]) => !(Array.isArray(v) && v.length === 0 && childSchema(schema, k)))
        .map(([k, v]) => ({
          key: k,
          label: fieldLabel(k),
          children: renderValue(k, v, propType(schema, k), enumScope),
          span: typeof v === 'string' && v.length > 40 ? column : 1,
        }))}
      />
      {objects.map(([k, v]) => (
        <div key={k} style={{ marginTop: 16 }}>
          <DataView data={v} schema={childSchema(schema, k)} title={fieldLabel(k)} column={column} enumScope={enumScope} />
        </div>
      ))}
      {[...arrays, ...emptyArrays].map(([k, v]) => (
        <div key={k} style={{ marginTop: 16 }}>
          <Typography.Title level={5}>{fieldLabel(k)}</Typography.Title>
          <AutoTable rows={v as any[]} schema={childSchema(schema, k)} enumScope={enumScope} />
        </div>
      ))}
    </div>
  )
}

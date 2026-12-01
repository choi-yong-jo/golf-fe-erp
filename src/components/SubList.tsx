import { useMemo, useState } from 'react'
import { Button, Space, Table, Typography } from 'antd'
import { useQuery } from '@tanstack/react-query'
import { api, errorMessage } from '@/api/client'
import type { PageResult } from '@/api/types'
import { buildColumns, useActionRunner, type ActionDef, type Col } from './CrudPage'

/** 상세 화면 안의 하위 목록(조회 + 행 단위 처리 버튼) */
export default function SubList({
  title,
  url,
  params,
  paged,
  columns,
  schema,
  enumScope,
  actions = [],
  toolbar = [],
  rowKey = 'id',
}: {
  title?: string
  url: string
  params?: Record<string, unknown>
  paged?: boolean
  columns: Col[]
  schema?: string
  enumScope?: string
  actions?: ActionDef[]
  toolbar?: ActionDef[]
  rowKey?: string
}) {
  const [page, setPage] = useState(0)
  const q = { ...params, ...(paged ? { page, size: 10 } : {}) }
  const { data, isFetching, error } = useQuery({ queryKey: [url, q], queryFn: () => api.get<any>(url, q) })
  const rows: any[] = (paged ? (data as PageResult<any>)?.items : data) ?? []
  const runner = useActionRunner()

  const cols = useMemo(() => {
    const c = buildColumns(columns, schema, enumScope)
    if (actions.length)
      c.push({
        key: '__a',
        title: '',
        align: 'right',
        render: (_: unknown, row: any) => (
          <Space size={4}>
            {actions.filter((a) => !a.visible || a.visible(row)).map((a) => (
              <Button key={a.key} size="small" danger={a.danger} onClick={() => runner.run(a, row)}>{a.label}</Button>
            ))}
          </Space>
        ),
      })
    return c
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [columns, actions])

  return (
    <div style={{ marginTop: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        {title && <Typography.Title level={5} style={{ margin: 0 }}>{title}</Typography.Title>}
        <Space>{toolbar.map((a) => <Button key={a.key} size="small" type="primary" ghost onClick={() => runner.run(a, {})}>{a.label}</Button>)}</Space>
      </div>
      {error ? <Typography.Text type="danger">{errorMessage(error)}</Typography.Text> : null}
      <Table
        size="small"
        rowKey={rowKey}
        loading={isFetching}
        dataSource={rows}
        columns={cols}
        scroll={{ x: 'max-content' }}
        pagination={paged ? { current: page + 1, pageSize: 10, total: (data as PageResult<any>)?.total, onChange: (p) => setPage(p - 1), size: 'small' } : rows.length > 10 ? { pageSize: 10, size: 'small' } : false}
      />
      {runner.element}
    </div>
  )
}

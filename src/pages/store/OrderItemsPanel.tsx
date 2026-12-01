import { Button, Space, Table, Typography } from 'antd'
import type { Schema } from '@/api/types'
import { buildColumns, useActionRunner } from '@/components/CrudPage'
import { opts } from '@/resources/helpers'

/** 주문 상세의 주문 항목(항목별 상태 변경·취소) */
export default function OrderItemsPanel({ order }: { order: Schema<'StoreOrderResponse'> }) {
  const runner = useActionRunner()
  const editable = order.status !== 'CANCELLED' && order.status !== 'COMPLETED'
  const columns = buildColumns(['menuName', 'quantity', 'unitPrice', 'discountAmount', 'lineAmount', 'status', 'itemRequest'], 'StoreOrderItemResponse', 'order')
  if (editable)
    columns.push({
      key: 'a',
      title: '',
      align: 'right',
      render: (_: unknown, item: any) =>
        item.status === 'CANCELLED' ? null : (
          <Space size={4}>
            <Button size="small" onClick={() => runner.run({
              key: 'st', label: '항목 상태 변경', method: 'patch',
              path: () => `/api/store-orders/${order.id}/items/${item.id}/status`,
              fields: [{ name: 'status', label: '상태', type: 'enum', required: true, options: opts(['ORDERED', 'PREPARING', 'READY', 'SERVED']), enumScope: 'order' }],
              initial: () => ({ status: item.status }),
            }, item)}>상태</Button>
            <Button size="small" danger onClick={() => runner.run({
              key: 'cancel', label: '항목 취소', danger: true,
              path: () => `/api/store-orders/${order.id}/items/${item.id}/cancel`,
              schema: 'StoreOrderCancelItemRequest',
            }, item)}>취소</Button>
          </Space>
        ),
    })
  return (
    <div style={{ marginTop: 16 }}>
      <Typography.Title level={5}>주문 항목</Typography.Title>
      <Table size="small" rowKey="id" dataSource={order.items ?? []} columns={columns} pagination={false} />
      {runner.element}
    </div>
  )
}

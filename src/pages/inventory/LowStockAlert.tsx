import { Alert, Tag } from 'antd'
import { useQuery } from '@tanstack/react-query'
import { api } from '@/api/client'
import type { Schema } from '@/api/types'
import { fmtNumber } from '@/lib/format'

/** 재주문 수준 아래로 내려간 품목 */
export default function LowStockAlert() {
  const { data = [] } = useQuery({
    queryKey: ['/api/inventory-items/low-stock'],
    queryFn: () => api.get<Schema<'InventoryItemResponse'>[]>('/api/inventory-items/low-stock'),
  })
  if (!data.length) return null
  return (
    <Alert
      type="warning"
      showIcon
      message={`재주문이 필요한 품목 ${data.length}개`}
      description={data.map((i) => (
        <Tag key={i.id} color="orange" style={{ marginBottom: 4 }}>
          {i.itemName} {fmtNumber(i.currentStock)}/{fmtNumber(i.reorderLevel)} {i.unitName}
        </Tag>
      ))}
    />
  )
}

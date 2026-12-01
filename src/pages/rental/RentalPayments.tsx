import { Button, Table, Typography } from 'antd'
import type { Schema } from '@/api/types'
import { buildColumns, useActionRunner } from '@/components/CrudPage'

/** 렌탈 상세의 결제·환불 내역(결제 취소) */
export default function RentalPayments({ rental }: { rental: Schema<'RentalDetailResponse'> }) {
  const runner = useActionRunner()
  const columns = buildColumns(['paidAt', 'type', 'method', 'amount', 'status', 'approvalNo', 'cancelledAt'], 'RentalPaymentResponse', 'rentalPayment')
  columns.push({
    key: 'a',
    title: '',
    align: 'right',
    render: (_: unknown, p: any) =>
      p.status === 'PAID' ? (
        <Button size="small" danger onClick={() => runner.run({ key: 'c', label: '결제 취소', danger: true, path: () => `/api/rentals/${rental.id}/payments/${p.id}/cancel`, schema: 'RentalReasonRequest' }, p)}>
          취소
        </Button>
      ) : null,
  })
  return (
    <div style={{ marginTop: 16 }}>
      <Typography.Title level={5}>결제·환불 내역</Typography.Title>
      <Table size="small" rowKey="id" dataSource={rental.payments ?? []} columns={columns} pagination={false} />
      {runner.element}
    </div>
  )
}

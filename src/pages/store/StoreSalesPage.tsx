import { useState } from 'react'
import { Alert, Card, Col, DatePicker, Row, Space, Statistic, Table, Typography } from 'antd'
import { useQuery } from '@tanstack/react-query'
import dayjs, { type Dayjs } from 'dayjs'
import { api, errorMessage } from '@/api/client'
import type { Schema } from '@/api/types'
import { useGolfCourse } from '@/auth/GolfCourseContext'
import LookupSelect from '@/components/LookupSelect'
import { DATE, fmtDate, fmtMoney, fmtNumber } from '@/lib/format'

type Summary = Schema<'StoreOrderStoreSalesSummaryResponse'>
type StoreSales = Schema<'StoreOrderStoreSales'>
type DailySales = Schema<'StoreOrderDailySales'>

const num = (v: unknown) => <span className="num">{fmtNumber(v)}</span>
const money = (v: unknown) => <span className="num">{fmtMoney(v)}</span>

export default function StoreSalesPage() {
  const { golfCourseId } = useGolfCourse()
  const [storeId, setStoreId] = useState<number>()
  const [range, setRange] = useState<[Dayjs, Dayjs]>([dayjs().startOf('month'), dayjs()])

  const { data, isFetching, error } = useQuery({
    queryKey: ['/api/store-orders/summary', golfCourseId, storeId, range[0].format(DATE), range[1].format(DATE)],
    enabled: !!golfCourseId,
    queryFn: () =>
      api.get<Summary>('/api/store-orders/summary', {
        golfCourseId,
        storeId,
        from: range[0].format(DATE),
        to: range[1].format(DATE),
      }),
  })

  const countCols = [
    { key: 'orderCount', dataIndex: 'orderCount', title: '주문 수', align: 'right' as const, render: num },
    { key: 'paidCount', dataIndex: 'paidCount', title: '결제 수', align: 'right' as const, render: num },
    { key: 'paidTotal', dataIndex: 'paidTotal', title: '결제 합계', align: 'right' as const, render: money },
    { key: 'cancelledCount', dataIndex: 'cancelledCount', title: '취소 수', align: 'right' as const, render: num },
    { key: 'refundedCount', dataIndex: 'refundedCount', title: '환불 수', align: 'right' as const, render: num },
    { key: 'refundedTotal', dataIndex: 'refundedTotal', title: '환불 합계', align: 'right' as const, render: money },
  ]

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <Typography.Title level={4} style={{ margin: 0 }}>
            매장 매출 요약
          </Typography.Title>
          <Typography.Text type="secondary">입점 매장별 주문·결제·환불 집계</Typography.Text>
        </div>
      </div>
      <Card size="small">
        <Space wrap>
          <LookupSelect lookup="storeId" value={storeId} style={{ width: 240 }} placeholder="매장(전체)" onChange={(v) => setStoreId(v)} />
          <DatePicker.RangePicker value={range} allowClear={false} onChange={(v) => v && v[0] && v[1] && setRange([v[0], v[1]])} />
        </Space>
      </Card>
      {error ? <Alert type="error" showIcon message={errorMessage(error)} /> : null}
      <Row gutter={[16, 16]}>
        <Col xs={12} md={6}>
          <Card size="small" className="stat-card" loading={isFetching && !data}>
            <Statistic title="주문 수" value={data?.orderCount ?? 0} suffix="건" />
          </Card>
        </Col>
        <Col xs={12} md={6}>
          <Card size="small" className="stat-card" loading={isFetching && !data}>
            <Statistic title={`결제 ${fmtNumber(data?.paidCount ?? 0)}건`} value={data?.paidTotal ?? 0} suffix="원" valueStyle={{ color: '#1f7a4d' }} />
          </Card>
        </Col>
        <Col xs={12} md={6}>
          <Card size="small" className="stat-card" loading={isFetching && !data}>
            <Statistic title="취소 수" value={data?.cancelledCount ?? 0} suffix="건" />
          </Card>
        </Col>
        <Col xs={12} md={6}>
          <Card size="small" className="stat-card" loading={isFetching && !data}>
            <Statistic title={`환불 ${fmtNumber(data?.refundedCount ?? 0)}건`} value={data?.refundedTotal ?? 0} suffix="원" valueStyle={{ color: '#cf1322' }} />
          </Card>
        </Col>
      </Row>
      <Card size="small" title="매장별 매출">
        <Table<StoreSales>
          size="middle"
          rowKey="storeId"
          loading={isFetching}
          dataSource={data?.stores ?? []}
          pagination={false}
          scroll={{ x: 'max-content' }}
          columns={[
            { key: 'storeCode', dataIndex: 'storeCode', title: '매장 코드' },
            { key: 'storeName', dataIndex: 'storeName', title: '매장명' },
            ...countCols,
          ]}
          expandable={{
            rowExpandable: (r) => !!r.days?.length,
            expandedRowRender: (r) => (
              <Table<DailySales>
                size="small"
                rowKey="date"
                dataSource={r.days ?? []}
                pagination={false}
                columns={[{ key: 'date', dataIndex: 'date', title: '일자', render: fmtDate }, ...countCols]}
              />
            ),
          }}
        />
      </Card>
    </div>
  )
}

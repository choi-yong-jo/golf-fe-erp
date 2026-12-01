import { Card, Col, Row, Statistic } from 'antd'
import { useQuery } from '@tanstack/react-query'
import { api } from '@/api/client'
import type { Schema } from '@/api/types'

export default function InquirySummary() {
  const { data } = useQuery({
    queryKey: ['/api/boards/inquiries/summary'],
    queryFn: () => api.get<Schema<'BoardInquirySummary'>>('/api/boards/inquiries/summary'),
  })
  const items = [
    { t: '접수', v: data?.received, c: '#d48806' },
    { t: '처리 중', v: data?.inProgress, c: '#1677ff' },
    { t: '답변 완료', v: data?.answered, c: '#389e0d' },
    { t: '종료', v: data?.closed },
    { t: '전체', v: data?.total },
  ]
  return (
    <Row gutter={12}>
      {items.map((i) => (
        <Col key={i.t} flex="1">
          <Card size="small" className="stat-card"><Statistic title={i.t} value={i.v ?? 0} valueStyle={{ color: i.c }} /></Card>
        </Col>
      ))}
    </Row>
  )
}

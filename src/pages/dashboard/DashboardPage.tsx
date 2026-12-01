import { useState } from 'react'
import { Button, Card, Col, DatePicker, Progress, Row, Space, Statistic, Table, Tag, Typography } from 'antd'
import { ReloadOutlined, RightOutlined } from '@ant-design/icons'
import dayjs from 'dayjs'
import { useQuery } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { api, errorMessage } from '@/api/client'
import type { Schema } from '@/api/types'
import { EnumTag } from '@/components/Value'
import { enumInfo } from '@/lib/enums'
import { fmtDateTime, fmtMoney } from '@/lib/format'

type Summary = Schema<'DashboardSummary'>

function Tile({ title, value, suffix, foot }: { title: string; value?: number | string; suffix?: string; foot?: React.ReactNode }) {
  return (
    <Card size="small" className="stat-card" style={{ height: '100%' }}>
      <Statistic title={title} value={value ?? 0} suffix={suffix} groupSeparator="," />
      {foot && <div style={{ marginTop: 6, color: 'rgba(0,0,0,.55)', fontSize: 12 }}>{foot}</div>}
    </Card>
  )
}

export default function DashboardPage() {
  const [date, setDate] = useState(dayjs())
  const navigate = useNavigate()
  const d = date.format('YYYY-MM-DD')
  const { data, isFetching, error, refetch } = useQuery({
    queryKey: ['/api/dashboard/summary', d],
    queryFn: () => api.get<Summary>('/api/dashboard/summary', { date: d, recentLimit: 10 }),
    refetchInterval: 60_000,
  })
  const tt = data?.teeTimes
  const occ = Math.round((tt?.occupancyRate ?? 0) * (tt && (tt.occupancyRate ?? 0) <= 1 ? 100 : 1))

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <Typography.Title level={4} style={{ margin: 0 }}>대시보드</Typography.Title>
          <Typography.Text type="secondary">{date.format('YYYY년 M월 D일 (ddd)')} 운영 현황</Typography.Text>
        </div>
        <Space>
          <Button onClick={() => setDate(date.subtract(1, 'day'))}>이전</Button>
          <DatePicker value={date} onChange={(v) => v && setDate(v)} allowClear={false} />
          <Button onClick={() => setDate(date.add(1, 'day'))}>다음</Button>
          <Button onClick={() => setDate(dayjs())}>오늘</Button>
          <Button icon={<ReloadOutlined />} loading={isFetching} onClick={() => refetch()} />
        </Space>
      </div>
      {error ? <Typography.Text type="danger">{errorMessage(error)}</Typography.Text> : null}

      <Row gutter={[12, 12]}>
        <Col xs={12} md={6}><Tile title="예약 팀" value={data?.reservations?.total} suffix="팀" foot={`인원 ${data?.reservations?.players ?? 0}명`} /></Col>
        <Col xs={12} md={6}><Tile title="확정 대기 예약" value={data?.pendingReservations} suffix="건" foot="결제 대기·미확정 포함" /></Col>
        <Col xs={12} md={6}><Tile title="진행 중 라운드" value={data?.rounds?.inProgress} suffix="팀" foot={`체크인 ${data?.rounds?.checkedIn ?? 0} · 플레이 ${data?.rounds?.playing ?? 0} · 종료 ${data?.rounds?.finished ?? 0}`} /></Col>
        <Col xs={12} md={6}><Tile title="매출(수납)" value={fmtMoney(data?.revenue?.total)} suffix="원" foot={`예약 결제 ${fmtMoney(data?.revenue?.reservationPayments)} · 현장 수납 ${fmtMoney(data?.revenue?.roundPayments)}`} /></Col>
      </Row>

      <Row gutter={[12, 12]}>
        <Col xs={24} lg={8}>
          <Card size="small" title="티타임 예약률" style={{ height: '100%' }}>
            <Space direction="vertical" style={{ width: '100%' }}>
              <Progress percent={occ} strokeColor="#1f7a4d" format={(p) => `${p}%`} />
              <Space wrap>
                {(['open', 'booked', 'blocked', 'closed'] as const).map((k) => (
                  <Tag key={k}>{{ open: '예약 가능', booked: '예약됨', blocked: '블록', closed: '마감' }[k]} {tt?.[k] ?? 0}</Tag>
                ))}
                <Tag>전체 {tt?.total ?? 0}</Tag>
              </Space>
            </Space>
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card size="small" title="예약 상태별" style={{ height: '100%' }}>
            <Space wrap>
              {Object.entries((data?.reservations?.byStatus ?? {}) as Record<string, number>).map(([k, v]) => (
                <Tag key={k} color={enumInfo(k).color}>{enumInfo(k).label} {v}</Tag>
              ))}
              {!Object.keys(data?.reservations?.byStatus ?? {}).length && <Typography.Text type="secondary">예약 없음</Typography.Text>}
            </Space>
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card size="small" title="회원·바로가기" style={{ height: '100%' }}>
            <Space direction="vertical" style={{ width: '100%' }}>
              <Statistic title="활성 회원" value={data?.activeMembers ?? 0} suffix="명" groupSeparator="," />
              <Space wrap>
                <Button size="small" onClick={() => navigate('/rounds/board')}>라운드 현황판 <RightOutlined /></Button>
                <Button size="small" onClick={() => navigate('/tee-times')}>티타임 <RightOutlined /></Button>
                <Button size="small" onClick={() => navigate('/reservations')}>예약 <RightOutlined /></Button>
              </Space>
            </Space>
          </Card>
        </Col>
      </Row>

      <Card size="small" title="최근 예약">
        <Table
          size="small"
          rowKey="id"
          loading={isFetching}
          dataSource={data?.recentReservations ?? []}
          pagination={false}
          onRow={() => ({ onClick: () => navigate('/reservations'), style: { cursor: 'pointer' } })}
          columns={[
            { title: '예약번호', dataIndex: 'reservationNo' },
            { title: '회원', dataIndex: 'memberName' },
            { title: '골프장', dataIndex: 'golfCourseName' },
            { title: '플레이 일시', dataIndex: 'playAt', render: fmtDateTime },
            { title: '인원', dataIndex: 'playerCount', align: 'right' },
            { title: '상태', dataIndex: 'status', render: (v) => <EnumTag value={v} /> },
            { title: '예약일시', dataIndex: 'reservedAt', render: fmtDateTime },
          ]}
        />
      </Card>
    </div>
  )
}

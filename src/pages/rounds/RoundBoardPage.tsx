import { useState } from 'react'
import { Badge, Button, Card, Col, DatePicker, Empty, Row, Space, Statistic, Tag, Typography } from 'antd'
import { LeftOutlined, LoginOutlined, ReloadOutlined, RightOutlined } from '@ant-design/icons'
import { useQuery } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import dayjs, { type Dayjs } from 'dayjs'
import { api, errorMessage } from '@/api/client'
import type { Schema } from '@/api/types'
import { useAuth } from '@/auth/AuthContext'
import { useGolfCourse } from '@/auth/GolfCourseContext'
import FormModal from '@/components/FormModal'
import { useInvalidate } from '@/components/CrudPage'
import { EnumTag } from '@/components/Value'
import { DATE, fmtTime } from '@/lib/format'
import { checkInFields, checkInSubmit } from '@/resources/operation'

type Board = Schema<'RoundBoardResponse'>
type Item = Schema<'RoundBoardItem'>

const COLUMNS: { status: Item['status']; title: string; color: string }[] = [
  { status: 'CHECKED_IN', title: '체크인 대기', color: '#faad14' },
  { status: 'PLAYING', title: '플레이 중', color: '#1677ff' },
  { status: 'FINISHED', title: '종료', color: '#52c41a' },
]

function RoundCard({ r, onClick }: { r: Item; onClick: () => void }) {
  return (
    <Card size="small" className="round-card" onClick={onClick}
      title={<Space><b>{fmtTime(r.teeOffTime)}</b><Typography.Text type="secondary" style={{ fontSize: 12 }}>{r.roundNo}</Typography.Text></Space>}
      extra={<EnumTag value={r.settlementStatus} scope="roundBilling" />}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 13 }}>
        <div>
          <Tag>{r.plannedHoles}홀</Tag>
          {(r.playerNames ?? []).join(', ') || '-'}
          {r.status === 'PLAYING' || r.status === 'CHECKED_IN' ? <Typography.Text type="secondary"> (남은 {r.activePlayerCount}명)</Typography.Text> : null}
        </div>
        {r.currentCourseName && (
          <div>
            코스: <b>{r.currentCourseName}</b>
            {r.currentSeqNo ? <Typography.Text type="secondary"> · {r.currentSeqNo}번째 구간</Typography.Text> : null}
          </div>
        )}
        {r.status === 'PLAYING' && r.elapsedMinutes != null && (
          <div>경과 <b>{Math.floor(r.elapsedMinutes / 60)}시간 {r.elapsedMinutes % 60}분</b></div>
        )}
        <div>
          캐디: {(r.caddies ?? []).length ? r.caddies!.join(', ') : <Typography.Text type="secondary">미배정</Typography.Text>}
          {' · '}카트: {(r.carts ?? []).length ? r.carts!.join(', ') : <Typography.Text type="secondary">미배정</Typography.Text>}
        </div>
      </div>
    </Card>
  )
}

export default function RoundBoardPage() {
  const { golfCourseId } = useGolfCourse()
  const { can } = useAuth()
  const navigate = useNavigate()
  const invalidate = useInvalidate()
  const [date, setDate] = useState<Dayjs>(dayjs())
  const [checkIn, setCheckIn] = useState(false)
  const params = { golfCourseId, date: date.format(DATE) }
  const { data, isFetching, error, refetch } = useQuery({
    queryKey: ['/api/rounds/board', params],
    queryFn: () => api.get<Board>('/api/rounds/board', params),
    enabled: !!golfCourseId,
    refetchInterval: 30_000,
  })
  const rounds = data?.rounds ?? []
  const cancelled = rounds.filter((r) => r.status === 'CANCELLED')

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <Typography.Title level={4} style={{ margin: 0 }}>라운드 현황판</Typography.Title>
          <Typography.Text type="secondary">30초마다 자동으로 새로 고칩니다. 카드를 누르면 라운드 상세로 이동합니다</Typography.Text>
        </div>
        <Space wrap>
          <Button icon={<LeftOutlined />} onClick={() => setDate(date.subtract(1, 'day'))} />
          <DatePicker value={date} onChange={(d) => d && setDate(d)} allowClear={false} />
          <Button icon={<RightOutlined />} onClick={() => setDate(date.add(1, 'day'))} />
          <Button onClick={() => setDate(dayjs())}>오늘</Button>
          <Button icon={<ReloadOutlined />} loading={isFetching} onClick={() => refetch()} />
          {can('ROUND', true) && (
            <Button type="primary" icon={<LoginOutlined />} onClick={() => setCheckIn(true)}>체크인</Button>
          )}
        </Space>
      </div>

      {error ? <Typography.Text type="danger">{errorMessage(error)}</Typography.Text> : null}

      <Row gutter={16}>
        {COLUMNS.map((c) => (
          <Col xs={8} key={c.status}>
            <Card size="small" className="stat-card">
              <Statistic title={c.title} valueStyle={{ color: c.color }}
                value={c.status === 'CHECKED_IN' ? data?.checkedInCount ?? 0 : c.status === 'PLAYING' ? data?.playingCount ?? 0 : data?.finishedCount ?? 0} suffix="팀" />
            </Card>
          </Col>
        ))}
      </Row>

      <Row gutter={16}>
        {COLUMNS.map((c) => {
          const items = rounds.filter((r) => r.status === c.status)
          return (
            <Col xs={24} md={8} key={c.status}>
              <div className="board-col">
                <div style={{ marginBottom: 10, fontWeight: 600 }}>
                  <Badge color={c.color} text={`${c.title} (${items.length})`} />
                </div>
                {items.length ? items.map((r) => <RoundCard key={r.roundId} r={r} onClick={() => navigate(`/rounds/${r.roundId}`)} />)
                  : <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="없음" />}
              </div>
            </Col>
          )
        })}
      </Row>

      {cancelled.length > 0 && (
        <Card size="small" title={`취소된 라운드 (${cancelled.length})`}>
          <Space wrap>
            {cancelled.map((r) => (
              <Tag key={r.roundId} style={{ cursor: 'pointer' }} onClick={() => navigate(`/rounds/${r.roundId}`)}>
                {fmtTime(r.teeOffTime)} {r.roundNo} · {(r.playerNames ?? []).join(', ')}
              </Tag>
            ))}
          </Space>
        </Card>
      )}

      {checkIn && (
        <FormModal
          open
          title="체크인"
          fields={checkInFields()}
          initial={{ playDate: date.format(DATE), plannedHoles: 18, players: [{}] }}
          okText="체크인"
          onClose={() => setCheckIn(false)}
          onSubmit={async (body) => {
            const res = await checkInSubmit(body, golfCourseId)
            invalidate()
            navigate(`/rounds/${res.id}`)
          }}
        />
      )}
    </div>
  )
}

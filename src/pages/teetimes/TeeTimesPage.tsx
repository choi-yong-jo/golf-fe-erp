import { useMemo, useState } from 'react'
import { Button, Card, Col, DatePicker, Dropdown, Row, Segmented, Select, Space, Statistic, Table, Typography } from 'antd'
import { DownOutlined, PlusOutlined, ReloadOutlined, ThunderboltOutlined } from '@ant-design/icons'
import dayjs from 'dayjs'
import { useQuery } from '@tanstack/react-query'
import { api, errorMessage } from '@/api/client'
import type { Schema } from '@/api/types'
import { useAuth } from '@/auth/AuthContext'
import { useGolfCourse } from '@/auth/GolfCourseContext'
import { buildColumns, useActionRunner, type ActionDef } from '@/components/CrudPage'
import { useLookupOptions } from '@/components/LookupSelect'
import { enumLabel } from '@/lib/enums'
import { fmtMoney } from '@/lib/format'
import { fieldsFromSchema } from '@/lib/schema'
import { opts } from '@/resources/helpers'

type Board = Schema<'TeeTimeBoard'>
type TeeTime = Schema<'TeeTimeResponse'>

const holeType = { holeType: { type: 'enum' as const, options: opts(['9H', '18H', '27H', '36H']) } }
const courseOverride = (courses: string[]) => ({ course: { type: 'enum' as const, options: courses.map((c) => ({ value: c, label: c })), help: '코스를 나눠 운영하지 않으면 비워 둡니다' } })

export default function TeeTimesPage() {
  const { golfCourseId } = useGolfCourse()
  const { can } = useAuth()
  const writable = can('TEE_TIME', true)
  const canReserve = can('RESERVATION', true)
  const [date, setDate] = useState(dayjs())
  const [range, setRange] = useState<'day' | 'week'>('day')
  const [course, setCourse] = useState<string>()
  const [status, setStatus] = useState<string>()
  const runner = useActionRunner()
  const { data: courseOpts = [] } = useLookupOptions('courseId')
  const courseCodes = courseOpts.map((c) => c.row.courseCode as string)

  const from = date.format('YYYY-MM-DD')
  const to = (range === 'week' ? date.add(6, 'day') : date).format('YYYY-MM-DD')
  const params = { golfCourseId, from, to, course, status }
  const { data, isFetching, error, refetch } = useQuery({
    queryKey: ['/api/tee-times', params],
    queryFn: () => api.get<Board>('/api/tee-times', params),
    enabled: !!golfCourseId,
  })

  const actions: ActionDef[] = [
    {
      key: 'reserve',
      label: '예약 등록',
      visible: (r) => r.status === 'OPEN' && canReserve,
      path: () => '/api/reservations',
      fields: () => fieldsFromSchema('ReservationCreateRequest', { teeTimeId: { hidden: true }, playerCount: { min: 1, max: 8 } }),
      initial: (r) => ({ teeTimeId: r.id, playerCount: r.capacity }),
      width: 900,
    },
    { key: 'res', label: '예약 상세 보기', visible: (r) => !!r.reservation, onClick: (r, ctx) => ctx.navigate(`/reservations?keyword=${r.reservation.reservationNo}`) },
    { key: 'edit', label: '수정', method: 'put', visible: () => writable, path: (r) => `/api/tee-times/${r.id}`, schema: 'TeeTimeUpdateRequest', overrides: holeType, initial: (r) => r },
    {
      key: 'status',
      label: '상태 변경',
      method: 'patch',
      visible: () => writable,
      path: (r) => `/api/tee-times/${r.id}/status`,
      fields: [{ name: 'status', label: '상태', type: 'enum', required: true, enumScope: 'teeTime', options: opts(['OPEN', 'BLOCKED', 'CLOSED']), help: '예약됨(BOOKED)은 예약이 생기면 자동으로 바뀝니다' }],
      initial: (r) => ({ status: r.status }),
    },
    { key: 'block', label: '블록', visible: (r) => writable && r.status === 'OPEN', method: 'patch', path: (r) => `/api/tee-times/${r.id}/status`, transform: () => ({ status: 'BLOCKED' }), confirm: '이 티타임을 예약할 수 없도록 막습니다.' },
    { key: 'open', label: '오픈', visible: (r) => writable && ['BLOCKED', 'CLOSED'].includes(r.status), method: 'patch', path: (r) => `/api/tee-times/${r.id}/status`, transform: () => ({ status: 'OPEN' }) },
    { key: 'delete', label: '삭제', danger: true, method: 'delete', visible: (r) => writable && !r.reservation, path: (r) => `/api/tee-times/${r.id}` },
  ]

  const columns = useMemo(() => {
    const cols = buildColumns(
      [
        ...(range === 'week' ? ['playDate'] : []),
        'startTime',
        'course',
        'holeType',
        'capacity',
        'greenFee',
        'status',
        { key: 'reservation.reservationNo', title: '예약번호' },
        { key: 'reservation.memberName', title: '예약자' },
        { key: 'reservation.memberPhone', title: '연락처' },
        { key: 'reservation.playerCount', title: '인원', type: 'int' },
        { key: 'reservation.status', title: '예약 상태', type: 'enum' },
      ],
      'TeeTimeResponse',
      'teeTime',
    )
    cols.push({
      key: 'a',
      title: '관리',
      fixed: 'right',
      align: 'center',
      render: (_: unknown, row: TeeTime) => {
        const visible = actions.filter((a) => !a.visible || a.visible(row))
        const first = visible.find((a) => a.key === 'reserve')
        return (
          <Space size={4}>
            {first && <Button size="small" type="primary" ghost onClick={() => runner.run(first, row)}>예약</Button>}
            <Dropdown trigger={['click']} menu={{ items: visible.filter((a) => a !== first).map((a) => ({ key: a.key, label: a.label, danger: a.danger })), onClick: ({ key }) => runner.run(visible.find((a) => a.key === key)!, row) }}>
              <Button size="small">처리 <DownOutlined /></Button>
            </Dropdown>
          </Space>
        )
      },
    })
    return cols
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [range, writable, canReserve])

  const toolbar: ActionDef[] = [
    {
      key: 'create',
      label: '티타임 등록',
      path: () => '/api/tee-times',
      schema: 'TeeTimeCreateRequest',
      overrides: { ...holeType, ...courseOverride(courseCodes) },
      initial: (_r, ctx) => ({ golfCourseId: ctx.golfCourseId, playDate: from, holeType: '18H', capacity: 4 }),
    },
    {
      key: 'gen',
      label: '일괄 생성',
      path: () => '/api/tee-times/generate',
      schema: 'TeeTimeGenerateRequest',
      overrides: { ...holeType, ...courseOverride(courseCodes), intervalMinutes: { min: 5, max: 60 }, daysOfWeek: { help: '비우면 모든 요일' }, greenFee: { help: '비우면 그린피 정책으로 계산' } },
      initial: (_r, ctx) => ({ golfCourseId: ctx.golfCourseId, fromDate: from, toDate: dayjs(from).add(6, 'day').format('YYYY-MM-DD'), firstTime: '06:00', lastTime: '14:00', intervalMinutes: 8, holeType: '18H', capacity: 4 }),
      onResult: (res, _r, ctx) => ctx.showResult('티타임 일괄 생성 결과', res, 'TeeTimeGenerateResult'),
    },
  ]

  const stat = (t: string, v?: number) => (
    <Col flex="1"><Card size="small" className="stat-card"><Statistic title={t} value={v ?? 0} /></Card></Col>
  )

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <Typography.Title level={4} style={{ margin: 0 }}>티타임</Typography.Title>
          <Typography.Text type="secondary">티타임 예약 현황과 등록·블록·일괄 생성</Typography.Text>
        </div>
        {writable && (
          <Space>
            <Button icon={<ThunderboltOutlined />} onClick={() => runner.run(toolbar[1], {})}>일괄 생성</Button>
            <Button type="primary" icon={<PlusOutlined />} onClick={() => runner.run(toolbar[0], {})}>티타임 등록</Button>
          </Space>
        )}
      </div>
      <Row gutter={12}>
        {stat('전체', data?.total)}
        {stat(enumLabel('OPEN', 'teeTime'), data?.open)}
        {stat('예약됨', data?.booked)}
        {stat('블록', data?.blocked)}
        {stat('마감', data?.closed)}
      </Row>
      <Card size="small">
        <Space wrap style={{ marginBottom: 12 }}>
          <Button onClick={() => setDate(date.subtract(range === 'week' ? 7 : 1, 'day'))}>이전</Button>
          <DatePicker value={date} onChange={(v) => v && setDate(v)} allowClear={false} />
          <Button onClick={() => setDate(date.add(range === 'week' ? 7 : 1, 'day'))}>다음</Button>
          <Button onClick={() => setDate(dayjs())}>오늘</Button>
          <Segmented value={range} onChange={(v) => setRange(v as 'day' | 'week')} options={[{ value: 'day', label: '하루' }, { value: 'week', label: '7일' }]} />
          <Select allowClear placeholder="코스" style={{ width: 140 }} value={course} onChange={setCourse} options={courseCodes.map((c) => ({ value: c, label: c }))} />
          <Select allowClear placeholder="상태" style={{ width: 140 }} value={status} onChange={setStatus} options={['OPEN', 'BOOKED', 'BLOCKED', 'CLOSED'].map((v) => ({ value: v, label: enumLabel(v, 'teeTime') }))} />
          <Button icon={<ReloadOutlined />} onClick={() => refetch()} />
          <Typography.Text type="secondary">
            {range === 'week' ? `${from} ~ ${to}` : from} · 평균 그린피 {fmtMoney(avg(data?.items))}원
          </Typography.Text>
        </Space>
        {error ? <div><Typography.Text type="danger">{errorMessage(error)}</Typography.Text></div> : null}
        <Table size="small" rowKey="id" loading={isFetching} dataSource={data?.items ?? []} columns={columns} scroll={{ x: 'max-content' }} pagination={(data?.items?.length ?? 0) > 100 ? { pageSize: 100 } : false} />
      </Card>
      {runner.element}
    </div>
  )
}

function avg(items?: TeeTime[]) {
  const fees = (items ?? []).map((i) => Number(i.greenFee)).filter((n) => Number.isFinite(n) && n > 0)
  return fees.length ? Math.round(fees.reduce((a, b) => a + b, 0) / fees.length) : 0
}


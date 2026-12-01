import { useMemo, useState } from 'react'
import {
  Alert, App, Button, Card, Col, Descriptions, Empty, Form, InputNumber, Modal, Row, Space, Statistic, Table, Tabs, Tag, Timeline, Typography,
} from 'antd'
import { ArrowLeftOutlined, PlusOutlined, ReloadOutlined } from '@ant-design/icons'
import { useQuery } from '@tanstack/react-query'
import { useNavigate, useParams } from 'react-router-dom'
import { api, errorMessage } from '@/api/client'
import type { Schema } from '@/api/types'
import { useAuth } from '@/auth/AuthContext'
import { buildColumns, useActionRunner, useInvalidate, type ActionDef } from '@/components/CrudPage'
import { EnumTag } from '@/components/Value'
import { fmtDate, fmtDateTime, fmtMoney, fmtScoreToPar, fmtTime } from '@/lib/format'
import { fieldsFromSchema, type FieldDef } from '@/lib/schema'
import { PAYMENT_METHODS, field, opts } from '@/resources/helpers'

type Round = Schema<'RoundDetail'>
type Player = Schema<'RoundPlayerResponse'>
type Scorecard = Schema<'RoundScorecard'>
type Segment = Schema<'RoundScorecardSegment'>
type Hole = Schema<'RoundHoleResponse'>
type PlayerCard = Schema<'RoundPlayerScorecard'>
type Bill = Schema<'BillingBillResponse'>
type Runner = ReturnType<typeof useActionRunner>

const isOpen = (r: Round) => r.status === 'CHECKED_IN' || r.status === 'PLAYING'

/* ------------------------------------------------------------------ */
/* 개요                                                                 */
/* ------------------------------------------------------------------ */

function OverviewTab({ round, runner, writable }: { round: Round; runner: Runner; writable: boolean }) {
  const base = `/api/rounds/${round.id}`
  const open = isOpen(round)
  const playerCols = buildColumns(
    [
      'playerOrder',
      'name',
      'phone',
      { key: 'memberId', title: '회원', render: (v) => (v ? `#${v}` : '비회원') },
      'handicap',
      'lockerNo',
      'checkedInAt',
      'checkedOutAt',
      'holesPlayed',
      'totalStrokes',
      'totalPutts',
      { key: 'scoreToPar', render: (v) => fmtScoreToPar(v) },
    ],
    'RoundPlayerResponse',
  )
  if (writable && open)
    playerCols.push({
      key: 'a',
      title: '',
      align: 'right',
      render: (_: unknown, p: Player) => (
        <Space size={4}>
          <Button size="small" onClick={() => runner.run({ key: 'edit', label: '참가자 수정', method: 'put', path: () => `${base}/players/${p.id}`, schema: 'RoundPlayerUpdateRequest', initial: () => ({ ...p }) }, p)}>
            수정
          </Button>
          {!p.checkedOutAt && (
            <Button size="small" onClick={() => runner.run({ key: 'out', label: '체크아웃', path: () => `${base}/players/${p.id}/check-out`, confirm: `${p.name} 님을 체크아웃합니다.` }, p)}>
              체크아웃
            </Button>
          )}
          <Button size="small" danger onClick={() => runner.run({ key: 'del', label: '참가자 제외', danger: true, method: 'delete', path: () => `${base}/players/${p.id}`, confirm: `${p.name} 님을 라운드에서 제외합니다.` }, p)}>
            제외
          </Button>
        </Space>
      ),
    })

  return (
    <Space direction="vertical" size={16} style={{ width: '100%' }}>
      <Descriptions
        bordered
        size="small"
        column={{ xs: 1, md: 3 }}
        items={[
          { key: 'no', label: '라운드 번호', children: round.roundNo },
          { key: 'date', label: '플레이 일자', children: fmtDate(round.playDate) },
          { key: 'tee', label: '출발 예정', children: fmtTime(round.teeOffTime) },
          { key: 'holes', label: '예정 홀', children: `${round.plannedHoles}홀` },
          { key: 'course', label: '현재 코스', children: round.currentCourseName ?? '-' },
          { key: 'res', label: '예약', children: round.reservationId ? `#${round.reservationId}` : '워크인' },
          { key: 'in', label: '체크인', children: fmtDateTime(round.checkedInAt) },
          { key: 'start', label: '시작', children: fmtDateTime(round.startedAt) },
          { key: 'fin', label: '종료', children: fmtDateTime(round.finishedAt) },
          ...(round.cancelledAt ? [{ key: 'cx', label: '취소', children: `${fmtDateTime(round.cancelledAt)} · ${round.cancelReason ?? ''}` }] : []),
          { key: 'memo', label: '메모', children: round.memo ?? '-', span: 3 },
        ]}
      />

      <Card
        size="small"
        title={`참가자 (${round.players?.length ?? 0})`}
        extra={
          writable &&
          open && (
            <Button size="small" type="primary" ghost icon={<PlusOutlined />} onClick={() => runner.run({ key: 'add', label: '참가자 추가', path: () => `${base}/players`, schema: 'RoundPlayerRequest' }, round)}>
              참가자 추가
            </Button>
          )
        }
      >
        <Table size="small" rowKey="id" dataSource={round.players ?? []} columns={playerCols} pagination={false} scroll={{ x: 'max-content' }} />
      </Card>

      <Card size="small" title="코스 사용">
        <Table
          size="small"
          rowKey="id"
          dataSource={round.courses ?? []}
          pagination={false}
          columns={buildColumns(['seqNo', 'courseName', 'startedAt', 'finishedAt'], 'RoundCourseResponse')}
          locale={{ emptyText: '아직 출발하지 않았습니다' }}
        />
      </Card>
    </Space>
  )
}

/* ------------------------------------------------------------------ */
/* 캐디·카트                                                            */
/* ------------------------------------------------------------------ */

const available = () => ({ available: true })

function AssignmentTab({ round, runner, writable }: { round: Round; runner: Runner; writable: boolean }) {
  const base = `/api/rounds/${round.id}`
  const open = isOpen(round)
  const rows = [...(round.assignments ?? [])].sort((a, b) => Number(!!b.active) - Number(!!a.active))

  const assign: ActionDef = {
    key: 'assign',
    label: '배정',
    path: () => `${base}/assignments`,
    fields: [
      field('resourceType', 'enum', { label: '자원', required: true, options: opts(['CADDIE', 'CART']) }),
      field('caddieId', 'lookup', { label: '캐디', required: true, lookupParams: available, visible: (v) => v.resourceType === 'CADDIE' }),
      field('cartId', 'lookup', { label: '카트', required: true, lookupParams: available, visible: (v) => v.resourceType === 'CART' }),
    ],
    initial: () => ({ resourceType: 'CADDIE' }),
    transform: (b) => ({ resourceType: b.resourceType, resourceId: b.resourceType === 'CADDIE' ? b.caddieId : b.cartId }),
  }

  const cols = buildColumns(['resourceType', { key: 'label', title: '대상' }, 'active', 'assignedAt', 'releasedAt', 'releaseReason'], 'RoundAssignmentResponse')
  if (writable && open)
    cols.push({
      key: 'a',
      title: '',
      align: 'right',
      render: (_: unknown, a: Schema<'RoundAssignmentResponse'>) =>
        a.active ? (
          <Space size={4}>
            <Button
              size="small"
              onClick={() =>
                runner.run(
                  {
                    key: 'swap',
                    label: '배정 교체',
                    path: () => `${base}/assignments/${a.id}/swap`,
                    fields: [
                      field('resourceId', 'lookup', {
                        label: a.resourceType === 'CADDIE' ? '새 캐디' : '새 카트',
                        required: true,
                        lookup: a.resourceType === 'CADDIE' ? 'caddieId' : 'cartId',
                        lookupParams: available,
                      }),
                      field('reason', 'textarea'),
                    ],
                  },
                  a,
                )
              }
            >
              교체
            </Button>
            <Button size="small" danger onClick={() => runner.run({ key: 'release', label: '배정 해제', danger: true, path: () => `${base}/assignments/${a.id}/release`, schema: 'RoundReleaseRequest' }, a)}>
              해제
            </Button>
          </Space>
        ) : null,
    })

  return (
    <Card
      size="small"
      title="캐디·카트 배정"
      extra={
        writable &&
        open && (
          <Button size="small" type="primary" ghost icon={<PlusOutlined />} onClick={() => runner.run(assign, round)}>
            배정
          </Button>
        )
      }
    >
      <Table
        size="small"
        rowKey="id"
        dataSource={rows}
        columns={cols}
        pagination={false}
        scroll={{ x: 'max-content' }}
        onRow={(r) => ({ style: r.active ? undefined : { opacity: 0.5 } })}
        locale={{ emptyText: '배정된 캐디·카트가 없습니다' }}
      />
    </Card>
  )
}

/* ------------------------------------------------------------------ */
/* 스코어                                                               */
/* ------------------------------------------------------------------ */

function strokeColor(strokes?: number, par?: number) {
  if (strokes == null || par == null) return undefined
  const d = strokes - par
  if (d <= -1) return '#cf1322'
  if (d === 0) return undefined
  if (d === 1) return '#1677ff'
  return '#531dab'
}

function ScoreModal({ roundId, segment, hole, players, onClose }: { roundId: number; segment: Segment; hole: Hole; players: PlayerCard[]; onClose: () => void }) {
  const [form] = Form.useForm()
  const { message } = App.useApp()
  const invalidate = useInvalidate()
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string>()
  const initial = useMemo(() => {
    const e: Record<string, any> = {}
    for (const p of players) {
      const s = p.scores?.find((x) => x.roundCourseId === segment.roundCourseId && x.holeId === hole.holeId)
      e[String(p.roundPlayerId)] = { strokes: s?.strokes, putts: s?.putts, penalties: s?.penalties ?? 0 }
    }
    return { e }
  }, [players, segment, hole])

  const submit = async () => {
    const v = await form.validateFields()
    const entries = players
      .map((p) => ({ roundPlayerId: p.roundPlayerId!, ...(v.e?.[String(p.roundPlayerId)] ?? {}) }))
      .filter((x) => x.strokes != null)
      .map((x) => ({ roundPlayerId: x.roundPlayerId, strokes: x.strokes, putts: x.putts ?? undefined, penalties: x.penalties ?? 0 }))
    if (!entries.length) {
      setError('타수를 한 명 이상 입력하세요.')
      return
    }
    setSaving(true)
    setError(undefined)
    try {
      await api.put(`/api/rounds/${roundId}/scores`, { roundCourseId: segment.roundCourseId, holeId: hole.holeId, entries })
      message.success(`${hole.holeNo}번 홀 스코어를 저장했습니다.`)
      invalidate()
      onClose()
    } catch (e) {
      setError(errorMessage(e))
    } finally {
      setSaving(false)
    }
  }

  const input = (p: PlayerCard, key: string, min: number, max: number) => (
    <Form.Item noStyle name={['e', String(p.roundPlayerId), key]}>
      <InputNumber min={min} max={max} precision={0} style={{ width: 80 }} />
    </Form.Item>
  )

  return (
    <Modal
      open
      title={`${segment.courseName} ${hole.holeNo}번 홀 (파 ${hole.par}) 스코어 입력`}
      onCancel={onClose}
      onOk={submit}
      okText="저장"
      cancelText="닫기"
      okButtonProps={{ loading: saving }}
      width={620}
      destroyOnClose
      maskClosable={false}
    >
      {error && <Alert type="error" showIcon message={error} style={{ marginBottom: 12 }} />}
      <Form form={form} initialValues={initial}>
        <Table
          size="small"
          rowKey="roundPlayerId"
          dataSource={players}
          pagination={false}
          columns={[
            { key: 'n', title: '참가자', render: (_, p) => `${p.playerOrder}. ${p.name}` },
            { key: 's', title: '타수', render: (_, p) => input(p, 'strokes', 1, 20) },
            { key: 'p', title: '퍼트', render: (_, p) => input(p, 'putts', 0, 10) },
            { key: 'pe', title: '벌타', render: (_, p) => input(p, 'penalties', 0, 10) },
          ]}
        />
      </Form>
    </Modal>
  )
}

function ScoreTab({ round, writable }: { round: Round; writable: boolean }) {
  const { data, isLoading, error } = useQuery({
    queryKey: [`/api/rounds/${round.id}/scorecard`],
    queryFn: () => api.get<Scorecard>(`/api/rounds/${round.id}/scorecard`),
  })
  const [editing, setEditing] = useState<{ segment: Segment; hole: Hole } | null>(null)
  const editable = writable && round.status !== 'CANCELLED'
  if (isLoading) return <Card loading bordered={false} />
  if (error) return <Typography.Text type="danger">{errorMessage(error)}</Typography.Text>
  const players = data?.players ?? []
  const segments = data?.segments ?? []
  if (!segments.length) return <Empty description="출발한 코스가 없어 스코어를 입력할 수 없습니다" />

  const edit = (segment: Segment, hole: Hole) => editable && setEditing({ segment, hole })

  return (
    <Space direction="vertical" size={16} style={{ width: '100%' }}>
      {editable && <Typography.Text type="secondary">홀 번호나 칸을 누르면 그 홀의 스코어를 입력합니다.</Typography.Text>}
      {segments.map((seg) => {
        const holes = seg.holes ?? []
        const columns: any[] = [
          { key: 'name', title: '참가자', fixed: 'left', width: 120, render: (_: unknown, p: PlayerCard) => `${p.playerOrder}. ${p.name}` },
          ...holes.map((h) => ({
            key: String(h.holeId),
            width: 52,
            title: (
              <div style={{ cursor: editable ? 'pointer' : undefined, lineHeight: 1.2 }} onClick={() => edit(seg, h)}>
                <div>{h.holeNo}</div>
                <div style={{ fontSize: 11, color: '#888' }}>파{h.par}</div>
              </div>
            ),
            onCell: () => ({ onClick: () => edit(seg, h), style: { cursor: editable ? 'pointer' : undefined } }),
            render: (_: unknown, p: PlayerCard) => {
              const s = p.scores?.find((x) => x.roundCourseId === seg.roundCourseId && x.holeId === h.holeId)
              return s ? <b style={{ color: strokeColor(s.strokes, h.par) }}>{s.strokes}</b> : <span style={{ color: '#ccc' }}>·</span>
            },
          })),
          {
            key: 'sum',
            title: (
              <div style={{ lineHeight: 1.2 }}>
                <div>합계</div>
                <div style={{ fontSize: 11, color: '#888' }}>파{seg.par}</div>
              </div>
            ),
            width: 64,
            render: (_: unknown, p: PlayerCard) => {
              const sum = (p.scores ?? []).filter((x) => x.roundCourseId === seg.roundCourseId).reduce((a, x) => a + (x.strokes ?? 0), 0)
              return sum ? <b>{sum}</b> : '-'
            },
          },
        ]
        return (
          <Card key={seg.roundCourseId} size="small" title={`${seg.seqNo}. ${seg.courseName}`}>
            <Table className="score-table" size="small" rowKey="roundPlayerId" dataSource={players} columns={columns} pagination={false} scroll={{ x: 'max-content' }} bordered />
          </Card>
        )
      })}
      <Card size="small" title="합계">
        <Table
          size="small"
          rowKey="roundPlayerId"
          dataSource={players}
          pagination={false}
          columns={[
            { key: 'n', title: '참가자', render: (_, p) => `${p.playerOrder}. ${p.name}` },
            { key: 'h', title: '친 홀', dataIndex: 'holesPlayed', align: 'right' },
            { key: 's', title: '타수', dataIndex: 'totalStrokes', align: 'right' },
            { key: 'pt', title: '퍼트', dataIndex: 'totalPutts', align: 'right' },
            { key: 'par', title: '파 합계', dataIndex: 'parPlayed', align: 'right' },
            { key: 'tp', title: '오버/언더', align: 'right', render: (_, p) => <b>{fmtScoreToPar(p.scoreToPar)}</b> },
          ]}
        />
      </Card>
      {editing && <ScoreModal roundId={round.id!} segment={editing.segment} hole={editing.hole} players={players} onClose={() => setEditing(null)} />}
    </Space>
  )
}

/* ------------------------------------------------------------------ */
/* 요금·수납                                                            */
/* ------------------------------------------------------------------ */

function BillingTab({ round, runner, writable }: { round: Round; runner: Runner; writable: boolean }) {
  const base = `/api/rounds/${round.id}`
  const { data: bill, isLoading, error } = useQuery({
    queryKey: [`${base}/bill`],
    queryFn: () => api.get<Bill>(`${base}/bill`),
  })
  if (isLoading) return <Card loading bordered={false} />
  if (error) return <Typography.Text type="danger">{errorMessage(error)}</Typography.Text>
  if (!bill) return null
  const canEdit = writable && !bill.settlementClosed && round.status !== 'CANCELLED'
  const playerOptions = (round.players ?? []).map((p) => ({ value: p.id!, label: `${p.playerOrder}. ${p.name}` }))
  const playerOverride = { roundPlayerId: { type: 'enum' as const, options: playerOptions, help: '비우면 팀 공통' } }
  const s = bill.summary ?? {}

  const chargeFields: FieldDef[] = fieldsFromSchema('BillingChargeCreateRequest', {
    ...playerOverride,
    serviceFeeId: { help: '고르면 단가·유형을 요금표에서 가져옵니다' },
  })
  const paymentFields: FieldDef[] = fieldsFromSchema('BillingPaymentCreateRequest', {
    ...playerOverride,
    method: { options: opts([...PAYMENT_METHODS.filter((m) => m !== 'ETC'), 'PREPAID', 'ETC']) },
  })

  const chargeCols = buildColumns(['createdAt', 'playerName', 'chargeType', 'description', 'unitPrice', 'quantity', 'discountAmount', 'amount', 'voided', 'voidReason'], 'BillingChargeResponse')
  const payCols = buildColumns(['paidAt', 'playerName', 'method', 'amount', 'status', 'approvalNo', 'memo', 'cancelReason'], 'BillingPaymentResponse', 'payment')
  if (canEdit) {
    chargeCols.push({
      key: 'a',
      title: '',
      align: 'right',
      render: (_: unknown, c: any) =>
        !c.voided && (
          <Button size="small" danger onClick={() => runner.run({ key: 'void', label: '요금 취소', danger: true, path: () => `${base}/charges/${c.id}/void`, schema: 'BillingReasonRequest' }, c)}>
            취소
          </Button>
        ),
    })
    payCols.push({
      key: 'a',
      title: '',
      align: 'right',
      render: (_: unknown, p: any) =>
        p.status === 'PAID' && (
          <Button size="small" danger onClick={() => runner.run({ key: 'cancel', label: '수납 취소', danger: true, path: () => `${base}/payments/${p.id}/cancel`, schema: 'BillingReasonRequest' }, p)}>
            취소
          </Button>
        ),
    })
  }

  const stats = [
    { t: '요금 합계', v: s.chargeTotal },
    { t: '할인 합계', v: s.discountTotal },
    { t: '수납 합계', v: s.paidTotal },
    { t: '잔액', v: s.balance, c: Number(s.balance) > 0 ? '#cf1322' : '#389e0d' },
  ]

  return (
    <Space direction="vertical" size={16} style={{ width: '100%' }}>
      {bill.settlementClosed && <Alert type="info" showIcon message="이 영업일은 일 마감되어 요금·수납을 바꿀 수 없습니다." />}
      <Row gutter={16}>
        {stats.map((x) => (
          <Col xs={12} md={6} key={x.t}>
            <Card size="small" className="stat-card">
              <Statistic title={x.t} value={fmtMoney(x.v)} suffix="원" valueStyle={x.c ? { color: x.c } : undefined} />
            </Card>
          </Col>
        ))}
      </Row>
      {canEdit && (
        <Space>
          <Button icon={<PlusOutlined />} onClick={() => runner.run({ key: 'charge', label: '요금 추가', path: () => `${base}/charges`, fields: chargeFields, initial: () => ({ quantity: 1 }) }, round)}>
            요금 추가
          </Button>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => runner.run({ key: 'pay', label: '수납', path: () => `${base}/payments`, fields: paymentFields, initial: () => ({ method: 'CARD', amount: Number(s.balance) > 0 ? s.balance : undefined }) }, round)}
          >
            수납
          </Button>
        </Space>
      )}
      <Card size="small" title="참가자별">
        <Table
          size="small"
          rowKey={(r) => r.roundPlayerId ?? 'team'}
          dataSource={bill.lines ?? []}
          pagination={false}
          columns={buildColumns([{ key: 'playerName', render: (v) => v ?? '팀 공통' }, 'chargeTotal', 'paidTotal', 'balance'], 'BillingBillLine')}
        />
      </Card>
      <Card size="small" title="요금">
        <Table
          size="small"
          rowKey="id"
          dataSource={bill.charges ?? []}
          columns={chargeCols}
          pagination={false}
          scroll={{ x: 'max-content' }}
          onRow={(c) => ({ style: c.voided ? { opacity: 0.45, textDecoration: 'line-through' } : undefined })}
        />
      </Card>
      <Card size="small" title="수납">
        <Table
          size="small"
          rowKey="id"
          dataSource={bill.payments ?? []}
          columns={payCols}
          pagination={false}
          scroll={{ x: 'max-content' }}
          onRow={(p) => ({ style: p.status === 'CANCELLED' ? { opacity: 0.45 } : undefined })}
        />
      </Card>
    </Space>
  )
}

/* ------------------------------------------------------------------ */
/* 이용 내역                                                            */
/* ------------------------------------------------------------------ */

function EventsTab({ roundId }: { roundId: number }) {
  const { data = [], isLoading, error } = useQuery({
    queryKey: [`/api/rounds/${roundId}/events`],
    queryFn: () => api.get<Schema<'RoundEventResponse'>[]>(`/api/rounds/${roundId}/events`),
  })
  if (isLoading) return <Card loading bordered={false} />
  if (error) return <Typography.Text type="danger">{errorMessage(error)}</Typography.Text>
  if (!data.length) return <Empty description="이용 내역이 없습니다" />
  return (
    <Timeline
      style={{ marginTop: 8 }}
      items={data.map((e) => ({
        key: e.id,
        children: (
          <Space direction="vertical" size={0}>
            <Space>
              <EnumTag value={e.type} />
              <Typography.Text type="secondary">{fmtDateTime(e.occurredAt)}</Typography.Text>
            </Space>
            {e.message && <span>{e.message}</span>}
          </Space>
        ),
      }))}
    />
  )
}

/* ------------------------------------------------------------------ */
/* 페이지                                                               */
/* ------------------------------------------------------------------ */

export default function RoundDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { can } = useAuth()
  const writable = can('ROUND', true)
  const runner = useActionRunner()
  const base = `/api/rounds/${id}`
  const { data: round, isLoading, error, refetch, isFetching } = useQuery({
    queryKey: [base],
    queryFn: () => api.get<Round>(base),
  })

  if (isLoading) return <Card loading />
  if (error || !round)
    return (
      <Card>
        <Typography.Text type="danger">{error ? errorMessage(error) : '라운드를 찾을 수 없습니다.'}</Typography.Text>
        <div>
          <Button style={{ marginTop: 12 }} onClick={() => navigate(-1)}>
            돌아가기
          </Button>
        </div>
      </Card>
    )

  const courseField = (label: string) => [field('courseId', 'lookup', { label, required: true })]
  const actions: ActionDef[] = [
    { key: 'start', label: '출발', visible: (r) => r.status === 'CHECKED_IN', path: () => `${base}/start`, fields: courseField('출발 코스') },
    { key: 'change', label: '코스 이동', visible: (r) => r.status === 'PLAYING', path: () => `${base}/change-course`, fields: courseField('다음 코스') },
    { key: 'finish', label: '종료', visible: (r) => r.status === 'PLAYING', path: () => `${base}/finish`, confirm: '라운드를 종료합니다. 남은 참가자는 체크아웃됩니다.' },
    { key: 'cancel', label: '취소', danger: true, visible: (r) => isOpen(r), path: () => `${base}/cancel`, schema: 'RoundCancelRequest' },
  ]

  return (
    <div className="page">
      <div className="page-header">
        <Space align="center" wrap>
          <Button icon={<ArrowLeftOutlined />} onClick={() => navigate(-1)} />
          <Typography.Title level={4} style={{ margin: 0 }}>
            라운드 {round.roundNo}
          </Typography.Title>
          <EnumTag value={round.status} />
          <EnumTag value={round.settlementStatus} scope="roundBilling" />
          <Tag>{round.plannedHoles}홀</Tag>
          {round.currentCourseName && <Tag color="cyan">{round.currentCourseName}</Tag>}
        </Space>
        <Space wrap>
          {writable &&
            actions
              .filter((a) => a.visible!(round))
              .map((a) => (
                <Button key={a.key} type={a.key === 'start' || a.key === 'finish' ? 'primary' : 'default'} danger={a.danger} onClick={() => runner.run(a, round)}>
                  {a.label}
                </Button>
              ))}
          <Button icon={<ReloadOutlined />} loading={isFetching} onClick={() => refetch()} />
        </Space>
      </div>
      <Card size="small">
        <Tabs
          items={[
            { key: 'overview', label: '개요', children: <OverviewTab round={round} runner={runner} writable={writable} /> },
            { key: 'assign', label: '캐디·카트', children: <AssignmentTab round={round} runner={runner} writable={writable} /> },
            { key: 'score', label: '스코어', children: <ScoreTab round={round} writable={writable} /> },
            { key: 'bill', label: '요금·수납', children: <BillingTab round={round} runner={runner} writable={writable} /> },
            { key: 'events', label: '이용 내역', children: <EventsTab roundId={round.id!} /> },
          ]}
        />
      </Card>
      {runner.element}
    </div>
  )
}

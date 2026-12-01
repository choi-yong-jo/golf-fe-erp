import dayjs from 'dayjs'
import { api } from '@/api/client'
import type { ResourceDef } from '@/components/CrudPage'
import { fmtDate } from '@/lib/format'
import type { FieldDef } from '@/lib/schema'
import { HOLE_OPTIONS, PAYMENT_METHODS, enumF, field, fromTo, kw, lookupF, opts } from './helpers'

const ACTIVE_RES = ['PENDING', 'PENDING_PAYMENT', 'PAYING', 'CONFIRMED']

/** 플레이 일자를 먼저 고르고 그날의 예약 가능 티타임을 고른다 */
export const teeTimePicker: FieldDef[] = [
  field('playDate', 'date', { label: '플레이 일자', required: true }),
  lookupF('teeTimeId', {
    required: true,
    lookupParams: (v) => (v.playDate ? { from: fmtDate(v.playDate), to: fmtDate(v.playDate), status: 'OPEN' } : null),
  }),
]

export const reservations: ResourceDef = {
  title: '예약',
  description: '티타임 예약 조회·등록과 확정·취소·현장 결제',
  module: 'RESERVATION',
  basePath: '/api/reservations',
  byGolfCourse: true,
  schema: 'ReservationRow',
  filters: [kw, enumF('status'), ...fromTo],
  columns: ['reservationNo', 'memberName', 'memberPhone', 'playAt', 'course', 'playerCount', 'status', 'totalAmount', 'reservedAt'],
  create: {
    schema: 'ReservationCreateRequest',
    label: '예약 등록',
    prepend: teeTimePicker,
    overrides: { teeTimeId: false, playerCount: { min: 1, max: 8 } },
    initial: () => ({ playDate: dayjs().format('YYYY-MM-DD'), playerCount: 4 }),
    transform: ({ playDate: _p, ...b }) => b,
  },
  actions: [
    { key: 'confirm', label: '예약 확정', visible: (r) => ['PENDING', 'PENDING_PAYMENT'].includes(r.status), path: (r) => `/api/reservations/${r.id}/confirm` },
    {
      key: 'pay',
      label: '현장 결제',
      visible: (r) => ACTIVE_RES.includes(r.status),
      path: (r) => `/api/reservations/${r.id}/payments`,
      schema: 'ReservationPaymentRequest',
      overrides: { paymentMethod: { type: 'enum', options: opts(PAYMENT_METHODS) } },
      initial: () => ({ paymentMethod: 'CARD' }),
    },
    {
      key: 'checkin',
      label: '라운드 체크인',
      visible: (r) => r.status === 'CONFIRMED' && !r.roundId,
      confirm: '이 예약으로 라운드를 체크인합니다.',
      path: () => '/api/rounds/check-in',
      transform: (_b, r) => ({ reservationId: r.id }),
      onResult: (res, _r, ctx) => ctx.navigate(`/rounds/${res.id}`),
    },
    { key: 'complete', label: '플레이 완료', visible: (r) => r.status === 'CONFIRMED', path: (r) => `/api/reservations/${r.id}/complete` },
    { key: 'noshow', label: '노쇼', danger: true, visible: (r) => r.status === 'CONFIRMED', path: (r) => `/api/reservations/${r.id}/no-show` },
    { key: 'cancel', label: '예약 취소', danger: true, visible: (r) => ACTIVE_RES.includes(r.status), path: (r) => `/api/reservations/${r.id}/cancel`, schema: 'ReservationCancelRequest' },
    { key: 'memo', label: '메모 수정', method: 'patch', path: (r) => `/api/reservations/${r.id}/memo`, schema: 'ReservationMemoRequest', initial: (r) => ({ memo: r.memo }) },
    { key: 'round', label: '라운드 보기', readOnly: true, visible: (r) => !!r.roundId, onClick: (r, ctx) => ctx.navigate(`/rounds/${r.roundId}`) },
  ],
  detail: { schema: 'ReservationDetail', hide: ['version'] },
}

export const payments: ResourceDef = {
  title: '예약 결제 내역',
  description: '예약 시스템(PG)·ERP 현장 결제와 환불',
  module: 'PAYMENT',
  basePath: '/api/payments',
  schema: 'PaymentResponse',
  enumScope: 'payment',
  filters: [enumF('status'), enumF('type'), field('method', 'text'), field('pgProvider', 'text'), ...fromTo],
  columns: ['requestedAt', 'reservationNo', 'memberName', 'type', 'method', 'pgProvider', 'amount', 'status', 'erp', 'completedAt', 'refundedAt'],
  detail: { schema: 'PaymentDetail' },
}

export const rounds: ResourceDef = {
  title: '라운드 목록',
  description: '체크인부터 종료까지 팀 단위 골프장 이용 내역',
  module: 'ROUND',
  basePath: '/api/rounds',
  byGolfCourse: true,
  schema: 'RoundSummary',
  enumScope: 'roundBilling',
  filters: [field('date', 'date'), enumF('status'), kw],
  columns: ['roundNo', 'playDate', 'teeOffTime', { key: 'plannedHoles', render: (v) => `${v}홀` }, 'status', 'currentCourseName', 'playerCount', 'playerNames', 'settlementStatus', 'checkedInAt', 'finishedAt'],
  onRowClick: (r, ctx) => ctx.navigate(`/rounds/${r.id}`),
  detail: false,
}

/** 체크인 폼(예약 또는 워크인) */
export const checkInFields = (): FieldDef[] => [
  lookupF('reservationId', { help: '예약 팀이면 예약을 고르세요. 참가자·티타임을 예약에서 가져옵니다' }),
  field('playDate', 'date', { visible: (v) => !v.reservationId }),
  field('teeOffTime', 'time', { visible: (v) => !v.reservationId }),
  field('plannedHoles', 'enum', { options: HOLE_OPTIONS, visible: (v) => !v.reservationId }),
  field('memo', 'textarea', { span: 2 }),
  {
    name: 'players',
    label: '참가자',
    type: 'list',
    span: 2,
    visible: (v) => !v.reservationId,
    fields: [
      lookupF('memberId'),
      field('name', 'text', { help: '회원이 아니면 이름 입력' }),
      field('phone', 'text'),
      field('handicap', 'int', { min: 0, max: 54 }),
      field('lockerNo', 'text'),
    ],
  },
]

export const checkInSubmit = async (body: Record<string, any>, golfCourseId?: number) => {
  const req = body.reservationId ? { reservationId: body.reservationId, memo: body.memo } : { ...body, golfCourseId }
  return api.post<{ id: number }>('/api/rounds/check-in', req)
}

/* 정산 ----------------------------------------------------------------- */
export const dailySettlements: ResourceDef = {
  title: '일 마감 정산',
  description: '골프장·영업일 단위 라운드 요금·수납 마감. 마감하면 그날 요금·수납을 바꿀 수 없습니다',
  module: 'SETTLEMENT',
  basePath: '/api/daily-settlements',
  byGolfCourse: true,
  schema: 'BillingSettlementSummary',
  enumScope: 'settlement',
  filters: [...fromTo, enumF('status')],
  columns: ['businessDate', 'status', 'roundCount', 'playerCount', 'chargeTotal', 'discountTotal', 'paymentTotal', 'unpaidTotal', 'closedAt', 'memo'],
  toolbar: [
    {
      key: 'preview',
      label: '미리보기',
      readOnly: true,
      method: 'get',
      path: (_r, _b, ctx) => `/api/daily-settlements/preview?golfCourseId=${ctx.golfCourseId}`,
      fields: [field('businessDate', 'date', { required: true })],
      initial: () => ({ businessDate: dayjs().format('YYYY-MM-DD') }),
      onResult: (res, _r, ctx) => ctx.showResult('일 마감 미리보기', res, 'BillingSettlementResponse'),
    },
    {
      key: 'calc',
      label: '일 마감 계산',
      path: () => '/api/daily-settlements/calculate',
      fields: [field('golfCourseId', 'int', { hidden: true }), field('businessDate', 'date', { required: true }), field('memo', 'textarea')],
      initial: (_r, ctx) => ({ golfCourseId: ctx.golfCourseId, businessDate: dayjs().format('YYYY-MM-DD') }),
    },
  ],
  actions: [
    {
      key: 'recalc',
      label: '재계산',
      visible: (r) => r.status === 'OPEN',
      path: () => '/api/daily-settlements/calculate',
      transform: (_b, r) => ({ golfCourseId: r.golfCourseId, businessDate: r.businessDate, memo: r.memo }),
    },
    { key: 'close', label: '마감', visible: (r) => r.status === 'OPEN', path: (r) => `/api/daily-settlements/${r.id}/close`, schema: 'BillingSettlementCloseRequest' },
    { key: 'reopen', label: '마감 해제', danger: true, visible: (r) => r.status === 'CLOSED', path: (r) => `/api/daily-settlements/${r.id}/reopen`, schema: 'BillingSettlementReopenRequest' },
  ],
  detail: { schema: 'BillingSettlementResponse' },
}

export const settlements: ResourceDef = {
  title: '예약 결제 일별 정산',
  description: '예약 시스템 결제(PG) 기준 일별 총액·환불·순액',
  module: 'SETTLEMENT',
  basePath: '/api/settlements',
  paged: false,
  schema: 'SettlementResponse',
  enumScope: 'settlement',
  filters: [field('month', 'yearMonth'), ...fromTo],
  columns: ['settlementDate', 'grossAmount', 'refundAmount', 'netAmount', 'status', 'createdAt'],
  toolbar: [
    {
      key: 'calc',
      label: '정산 생성',
      path: (_r, b) => `/api/settlements/${b.settlementDate}/calculate`,
      fields: [field('settlementDate', 'date', { required: true })],
      initial: () => ({ settlementDate: dayjs().subtract(1, 'day').format('YYYY-MM-DD') }),
      transform: () => undefined,
    },
  ],
  actions: [
    { key: 'recalc', label: '재계산', visible: (r) => r.status === 'OPEN', path: (r) => `/api/settlements/${r.settlementDate}/calculate` },
    { key: 'close', label: '마감', visible: (r) => r.status === 'OPEN', path: (r) => `/api/settlements/${r.settlementDate}/close` },
    { key: 'reopen', label: '마감 해제', danger: true, visible: (r) => r.status === 'CLOSED', path: (r) => `/api/settlements/${r.settlementDate}/reopen` },
  ],
  detail: false,
}

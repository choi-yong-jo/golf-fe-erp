import dayjs from 'dayjs'
import type { ActionDef, ResourceDef } from '@/components/CrudPage'
import SubList from '@/components/SubList'
import type { FieldDef } from '@/lib/schema'
import RentalPayments from '@/pages/rental/RentalPayments'
import { PAYMENT_METHODS, boolF, enumF, field, fromTo, kw, lookupF, opts, statusAction } from './helpers'

/* 렌탈 품목·재고 ------------------------------------------------------- */
const stockTxn = (path: (r: any, ctx: any) => string): ActionDef => ({
  key: 'stock',
  label: '재고 처리',
  path: (r, _b, ctx) => path(r, ctx),
  schema: 'RentalStockTransactionRequest',
  overrides: {
    quantity: { min: 1, visible: (v) => v.type !== 'ADJUSTMENT' },
    targetAvailable: { min: 0, visible: (v) => v.type === 'ADJUSTMENT', help: '조정 후 가용 수량' },
    lossFrom: { visible: (v) => v.type === 'LOSS' },
    type: { options: opts(['STOCK_IN', 'MAINTENANCE_OUT', 'MAINTENANCE_IN', 'LOSS', 'ADJUSTMENT']) },
  },
  initial: () => ({ type: 'STOCK_IN', quantity: 1 }),
})

export const rentalEquipment: ResourceDef = {
  title: '렌탈 품목',
  description: '대여 품목 마스터(클럽·골프화·우산 등)와 1일 대여료·보증금',
  module: 'RENTAL',
  basePath: '/api/rental-equipment',
  schema: 'RentalEquipmentResponse',
  filters: [kw, enumF('category'), boolF('rentable'), boolF('active')],
  columns: ['code', 'name', 'category', 'brand', 'modelName', 'sizeLabel', 'dailyRentalFee', 'depositAmount', 'rentable', 'active'],
  create: { schema: 'RentalEquipmentCreateRequest', initial: () => ({ rentable: true, dailyRentalFee: 0, depositAmount: 0 }) },
  update: { schema: 'RentalEquipmentUpdateRequest' },
  remove: { label: '비활성화', visible: (r) => r.active },
  actions: [
    { key: 'flags', label: '사용·대여 설정', method: 'patch', path: (r) => `/api/rental-equipment/${r.id}/status`, schema: 'RentalEquipmentFlagsRequest', initial: (r) => ({ active: r.active, rentable: r.rentable }) },
    stockTxn((r, ctx) => `/api/rental-equipment/${r.id}/stocks/${ctx.golfCourseId}/transactions`),
  ],
  detail: {
    render: (_d, row) => (
      <SubList title="골프장별 재고" url={`/api/rental-equipment/${row.id}/stocks`} rowKey="stockId" schema="RentalStockResponse"
        columns={[{ key: 'golfCourseId', title: '골프장' }, 'totalQuantity', 'availableQuantity', 'rentedQuantity', 'maintenanceQuantity', 'updatedAt']} />
    ),
  },
}

export const rentalStocks: ResourceDef = {
  title: '렌탈 재고 현황',
  description: '현재 골프장의 품목별 가용·대여·정비 수량',
  module: 'RENTAL',
  basePath: '/api/rental-equipment',
  listPath: '/api/rental-equipment/stocks',
  paged: false,
  byGolfCourse: true,
  rowKey: 'stockId',
  schema: 'RentalStockResponse',
  filters: [enumF('category'), boolF('includeInactive')],
  columns: ['equipmentCode', 'equipmentName', 'category', 'sizeLabel', 'totalQuantity', 'availableQuantity', 'rentedQuantity', 'maintenanceQuantity', 'rentable', 'active', 'updatedAt'],
  actions: [stockTxn((r) => `/api/rental-equipment/${r.rentalEquipmentId}/stocks/${r.golfCourseId}/transactions`)],
  toolbar: [
    {
      // 재고 행이 아직 없는 품목도 입고할 수 있도록 품목을 먼저 고른다
      key: 'in',
      label: '품목 입고',
      path: (_r, b, ctx) => `/api/rental-equipment/${b.rentalEquipmentId}/stocks/${ctx.golfCourseId}/transactions`,
      fields: [lookupF('rentalEquipmentId', { required: true }), field('quantity', 'int', { required: true, min: 1 }), field('reason', 'textarea')],
      initial: () => ({ quantity: 1 }),
      transform: ({ rentalEquipmentId: _id, ...b }) => ({ ...b, type: 'STOCK_IN' }),
    },
  ],
  detail: false,
}

export const rentalStockTxns: ResourceDef = {
  title: '렌탈 재고 변동',
  module: 'RENTAL',
  basePath: '/api/rental-equipment/stock-transactions',
  byGolfCourse: true,
  schema: 'RentalStockTxnResponse',
  filters: [lookupF('rentalEquipmentId'), enumF('type'), ...fromTo],
  columns: ['occurredAt', 'equipmentCode', 'equipmentName', 'type', 'quantity', 'referenceType', 'referenceId', 'reason'],
  detail: false,
}

/* 렌탈 ----------------------------------------------------------------- */
const OPEN_RENTAL = ['RENTED', 'PARTIALLY_RETURNED', 'OVERDUE']

const returnFields = (r: any): FieldDef[] => [
  {
    name: 'items',
    label: '반납 품목',
    type: 'list',
    required: true,
    span: 2,
    fields: [
      field('itemId', 'enum', { label: '품목', required: true, options: (r.items ?? []).map((i: any) => ({ value: i.id, label: `${i.equipmentName} (미반납 ${i.outstandingQuantity})` })) }),
      field('returnedQuantity', 'int', { min: 0 }),
      field('damagedQuantity', 'int', { min: 0 }),
      field('lostQuantity', 'int', { min: 0 }),
      field('damageFee', 'money'),
      field('conditionIn', 'text'),
    ],
  },
]

export const rentals: ResourceDef = {
  title: '장비 렌탈',
  description: '접수 → 출고 → 반납(부분 반납 가능) · 대여료/보증금/파손비 수납',
  module: 'RENTAL',
  basePath: '/api/rentals',
  byGolfCourse: true,
  schema: 'RentalSummaryResponse',
  filters: [kw, enumF('status'), lookupF('memberId'), boolF('overdue', '연체만'), ...fromTo],
  columns: ['rentalNo', 'renterName', 'renterPhone', 'status', 'rentedAt', 'dueAt', 'returnedAt', 'rentalFeeTotal', 'depositTotal', 'damageFeeTotal', 'overdue'],
  create: {
    schema: 'RentalCreateRequest',
    label: '렌탈 접수',
    width: 1000,
    overrides: { items: { fields: [lookupF('rentalEquipmentId', { required: true }), field('quantity', 'int', { required: true, min: 1 }), field('rentalDays', 'int', { min: 1 }), field('dailyRentalFee', 'money', { help: '비우면 품목 기본값' }), field('depositAmount', 'money', { help: '비우면 품목 기본값' }), field('conditionOut', 'text')] } },
    initial: () => ({ items: [{ quantity: 1, rentalDays: 1 }] }),
  },
  toolbar: [
    { key: 'overdue', label: '연체 표시 실행', path: (_r, _b, ctx) => `/api/rentals/mark-overdue?golfCourseId=${ctx.golfCourseId}`, confirm: '반납 기한이 지난 렌탈을 연체로 표시합니다.', onResult: (res, _r, ctx) => ctx.showResult('연체 표시 결과', res) },
  ],
  actions: [
    { key: 'issue', label: '출고', visible: (r) => r.status === 'RESERVED', path: (r) => `/api/rentals/${r.id}/issue`, fields: [field('dueAt', 'datetime', { help: '비우면 대여일 기준으로 계산' })], initial: () => ({ dueAt: dayjs().hour(20).minute(0).format('YYYY-MM-DDTHH:mm:ss') }) },
    { key: 'return', label: '반납', visible: (r) => OPEN_RENTAL.includes(r.status) && !!r.items, path: (r) => `/api/rentals/${r.id}/return`, fields: returnFields, width: 1000,
      initial: (r) => ({ items: (r.items ?? []).filter((i: any) => i.outstandingQuantity > 0).map((i: any) => ({ itemId: i.id, returnedQuantity: i.outstandingQuantity })) }) },
    { key: 'pay', label: '결제·환불 기록', visible: (r) => r.status !== 'CANCELLED', path: (r) => `/api/rentals/${r.id}/payments`, schema: 'RentalPaymentRequest',
      overrides: { method: { options: opts(PAYMENT_METHODS) } }, initial: (r) => ({ type: 'RENTAL_FEE', method: 'CARD', amount: r.balance?.feeUnpaid || undefined }) },
    { key: 'extend', label: '기한 연장', visible: (r) => OPEN_RENTAL.includes(r.status), path: (r) => `/api/rentals/${r.id}/extend`, schema: 'RentalExtendRequest', initial: (r) => ({ dueAt: r.dueAt }) },
    { key: 'cancel', label: '렌탈 취소', danger: true, visible: (r) => r.status === 'RESERVED', path: (r) => `/api/rentals/${r.id}/cancel`, schema: 'RentalReasonRequest' },
  ],
  detail: { schema: 'RentalDetailResponse', hide: ['payments'], render: (d) => (d ? <RentalPayments rental={d} /> : null), width: 1000 },
}

/* 장비·정비 ------------------------------------------------------------ */
export const equipment: ResourceDef = {
  title: '장비',
  description: '코스 관리 장비 등 개별 자산',
  module: 'EQUIPMENT',
  basePath: '/api/equipment',
  byGolfCourse: true,
  schema: 'EquipmentResponse',
  filters: [kw, field('type', 'text'), enumF('status')],
  columns: ['code', 'name', 'type', 'serialNo', 'purchaseDate', 'status', 'location', 'memo'],
  create: { schema: 'EquipmentRequest' },
  update: { schema: 'EquipmentRequest' },
  remove: {},
  actions: [
    statusAction((r) => `/api/equipment/${r.id}/status`, 'EquipmentStatusRequest'),
    { key: 'maint', label: '정비 등록', path: (r) => `/api/equipment/${r.id}/maintenances`, schema: 'EquipmentMaintenanceRequest' },
  ],
  detail: {
    render: (_d, row) => (
      <SubList title="정비 이력" url={`/api/equipment/${row.id}/maintenances`} paged schema="EquipmentMaintenanceResponse" enumScope="maintenance"
        columns={['type', 'status', 'reportedAt', 'startedAt', 'completedAt', 'cost', 'vendorName', 'description']} />
    ),
  },
}

export const maintenances: ResourceDef = {
  title: '장비 정비',
  module: 'EQUIPMENT',
  basePath: '/api/equipment/maintenances',
  byGolfCourse: true,
  schema: 'EquipmentMaintenanceResponse',
  enumScope: 'maintenance',
  filters: [lookupF('equipmentId'), enumF('status'), ...fromTo],
  columns: ['equipmentCode', 'equipmentName', 'type', 'status', 'reportedAt', 'startedAt', 'completedAt', 'cost', 'vendorName', 'description'],
  update: { schema: 'EquipmentMaintenanceRequest', visible: (r) => ['OPEN', 'IN_PROGRESS'].includes(r.status) },
  actions: [
    { key: 'start', label: '정비 시작', visible: (r) => r.status === 'OPEN', path: (r) => `/api/equipment/maintenances/${r.id}/start` },
    { key: 'complete', label: '정비 완료', visible: (r) => r.status === 'IN_PROGRESS', path: (r) => `/api/equipment/maintenances/${r.id}/complete`, schema: 'EquipmentMaintenanceCompleteRequest', initial: (r) => ({ vendorName: r.vendorName }) },
    { key: 'cancel', label: '정비 취소', danger: true, visible: (r) => ['OPEN', 'IN_PROGRESS'].includes(r.status), path: (r) => `/api/equipment/maintenances/${r.id}/cancel` },
  ],
}

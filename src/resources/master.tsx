import type { ResourceDef } from '@/components/CrudPage'
import { DAYS_OF_WEEK } from '@/lib/enums'
import MemberExtra from '@/pages/members/MemberExtra'
import ClosureList from '@/pages/golf/ClosureList'
import FeeQuoteBox from '@/pages/golf/FeeQuoteBox'
import { HOLE_OPTIONS, boolF, enumF, field, golfCourseCol, kw, opts, statusAction } from './helpers'

/* 회원 ---------------------------------------------------------------- */
const genderOverride = { gender: { type: 'enum' as const, options: opts(['MALE', 'FEMALE']) } }

export const members: ResourceDef = {
  title: '회원',
  description: '온라인 가입 회원과 프런트에서 등록한 오프라인 회원',
  module: 'MEMBER',
  basePath: '/api/members',
  schema: 'MemberResponse',
  filters: [kw, enumF('status'), field('grade', 'text')],
  columns: ['memberNo', 'name', 'phone', 'email', 'grade', 'status', 'online', 'marketingConsent', 'createdAt'],
  create: { schema: 'MemberRequest', label: '오프라인 회원 등록', overrides: genderOverride },
  update: { schema: 'MemberRequest', overrides: genderOverride },
  actions: [
    statusAction((r) => `/api/members/${r.id}/status`, 'MemberStatusRequest'),
    { key: 'restrict', label: '예약 제한 등록', path: (r) => `/api/members/${r.id}/restrictions`, schema: 'MemberRestrictionRequest', overrides: { restrictionType: { placeholder: '예: NO_SHOW_PENALTY' } } },
  ],
  detail: { render: (_d, row) => <MemberExtra memberId={row.id} /> },
}

/* 골프장 --------------------------------------------------------------- */
export const golfCourses: ResourceDef = {
  title: '골프장',
  description: '골프장 정보·운영 상태와 휴장 일정',
  module: 'COURSE',
  basePath: '/api/golf-courses',
  paged: false,
  schema: 'CourseGolfCourseResponse',
  enumScope: 'golfCourse',
  filters: [kw, enumF('status'), boolF('active')],
  columns: ['courseCode', 'courseName', 'address', 'phone', 'holeCount', 'status', 'active', 'operating', 'updatedAt'],
  create: { schema: 'CourseGolfCourseRequest' },
  update: { schema: 'CourseGolfCourseRequest' },
  actions: [
    statusAction((r) => `/api/golf-courses/${r.id}/status`, 'CourseGolfCourseStatusRequest', { initial: (r) => ({ status: r.status, active: r.active }), overrides: { status: { enumScope: 'golfCourse' } } }),
    { key: 'closure', label: '휴장 등록', path: (r) => `/api/golf-courses/${r.id}/closures`, schema: 'CourseClosureRequest', overrides: { closureType: { type: 'enum', options: opts(['CLOSED', 'MAINTENANCE', 'EVENT']), enumScope: 'golfCourse' } } },
  ],
  detail: { render: (_d, row) => <ClosureList golfCourseId={row.id} /> },
}

/* 코스 ----------------------------------------------------------------- */
export const courses: ResourceDef = {
  title: '코스·홀',
  description: '골프장 안의 9홀 단위 코스(OUT, IN …)와 홀별 파·거리',
  module: 'COURSE',
  basePath: '/api/courses',
  paged: false,
  byGolfCourse: true,
  schema: 'CourseResponse',
  enumScope: 'course',
  filters: [enumF('status'), boolF('active')],
  columns: ['sortOrder', 'courseCode', 'courseName', 'holeCount', 'registeredHoles', 'totalPar', 'status', 'active', 'updatedAt'],
  create: { schema: 'CourseCreateRequest' },
  update: { schema: 'CourseUpdateRequest' },
  remove: { label: '비활성', confirm: '코스를 비활성으로 바꿉니다.', visible: (r) => r.active },
  actions: [
    { key: 'holes', label: '홀 정보(스코어카드)', readOnly: true, onClick: (r, ctx) => ctx.navigate(`/courses/${r.id}/holes`) },
    statusAction((r) => `/api/courses/${r.id}/status`, 'CourseStatusRequest', { initial: (r) => ({ status: r.status, active: r.active }), overrides: { status: { enumScope: 'course' } } }),
  ],
  onRowClick: (r, ctx) => ctx.navigate(`/courses/${r.id}/holes`),
}

/* 캐디·카트 ------------------------------------------------------------ */
export const caddies: ResourceDef = {
  title: '캐디',
  module: 'RESOURCE',
  basePath: '/api/caddies',
  byGolfCourse: true,
  schema: 'ResourceCaddieResponse',
  enumScope: 'caddie',
  filters: [kw, enumF('status'), boolF('available', '배정 가능만')],
  columns: ['caddieNo', 'name', 'phone', 'grade', 'status', 'hiredOn', { key: 'assignedRoundId', render: (v) => (v ? `라운드 #${v}` : '대기') }, 'memo'],
  create: { schema: 'ResourceCaddieCreateRequest', overrides: { grade: { type: 'enum', options: opts(['A', 'B', 'C']) } } },
  update: { schema: 'ResourceCaddieUpdateRequest', overrides: { grade: { type: 'enum', options: opts(['A', 'B', 'C']) } } },
  actions: [statusAction((r) => `/api/caddies/${r.id}/status`, 'ResourceCaddieStatusRequest', { label: '근무 상태 변경', overrides: { status: { enumScope: 'caddie' } } })],
}

export const carts: ResourceDef = {
  title: '카트',
  module: 'RESOURCE',
  basePath: '/api/carts',
  byGolfCourse: true,
  schema: 'ResourceCartResponse',
  enumScope: 'cart',
  filters: [kw, enumF('status'), boolF('available', '배정 가능만')],
  columns: ['cartNo', 'seatCount', 'status', 'purchaseDate', 'lastMaintenanceAt', { key: 'assignedRoundId', render: (v) => (v ? `라운드 #${v}` : '대기') }, 'memo'],
  create: { schema: 'ResourceCartCreateRequest' },
  update: { schema: 'ResourceCartUpdateRequest' },
  actions: [statusAction((r) => `/api/carts/${r.id}/status`, 'ResourceCartStatusRequest', { overrides: { status: { enumScope: 'cart' } } })],
}

/* 요금 ----------------------------------------------------------------- */
const feeOverrides = {
  dayType: { type: 'enum' as const, options: opts(['WEEKDAY', 'WEEKEND', 'HOLIDAY']), help: '요일을 따로 고르면 요일이 우선합니다' },
  dayOfWeek: { type: 'enum' as const, options: DAYS_OF_WEEK },
  golfCourseId: { help: '비우면 모든 골프장에 적용' },
}

export const feePolicies: ResourceDef = {
  title: '그린피 정책',
  description: '기간·요일·시간대별 1인 그린피. 티타임에 그린피가 없으면 이 정책으로 계산합니다',
  module: 'FEE',
  basePath: '/api/fee-policies',
  paged: false,
  schema: 'FeeGreenFeePolicyResponse',
  byGolfCourse: true,
  filters: [boolF('activeOnly', '사용 중만'), field('onDate', 'date')],
  columns: [
    'policyName',
    golfCourseCol,
    'validFrom',
    'validTo',
    'dayType',
    { key: 'dayOfWeek', render: (v) => DAYS_OF_WEEK.find((d) => d.value === v)?.label ?? '-' },
    'timeFrom',
    'timeTo',
    'baseFee',
    'discountAmount',
    'netFee',
    'active',
  ],
  create: { schema: 'FeeGreenFeePolicyRequest', overrides: feeOverrides, initial: () => ({ active: true }) },
  update: { schema: 'FeeGreenFeePolicyRequest', overrides: feeOverrides },
  remove: { label: '비활성', visible: (r) => r.active },
  extra: () => <FeeQuoteBox />,
}

export const serviceFees: ResourceDef = {
  title: '부대 요금표',
  description: '캐디피·카트비·대여료 등. 라운드 요금 추가 시 선택합니다',
  module: 'FEE',
  basePath: '/api/service-fees',
  byGolfCourse: true,
  schema: 'BillingServiceFeeResponse',
  filters: [enumF('feeType'), field('date', 'date', { label: '적용일' }), boolF('active')],
  columns: ['name', 'feeType', 'chargeUnit', { key: 'holeBasis', render: (v) => (v ? `${v}홀` : '무관') }, 'amount', 'validFrom', 'validTo', 'active'],
  create: { schema: 'BillingServiceFeeCreateRequest', overrides: { holeBasis: { type: 'enum', options: HOLE_OPTIONS } }, initial: () => ({ chargeUnit: 'TEAM', active: true }) },
  update: { schema: 'BillingServiceFeeUpdateRequest', overrides: { holeBasis: { type: 'enum', options: HOLE_OPTIONS } } },
  remove: { label: '사용 중지', visible: (r) => r.active },
}

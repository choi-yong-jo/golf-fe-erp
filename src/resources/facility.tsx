import type { ActionDef, ResourceDef } from '@/components/CrudPage'
import { boolF, enumF, fromTo, kw, lookupF, statusAction } from './helpers'

/** 시설·숙박 예약 공통 처리 */
function bookingActions(base: string, paymentSchema: string, cancelSchema: string): ActionDef[] {
  return [
    { key: 'confirm', label: '예약 확정', visible: (r) => r.status === 'PENDING', path: (r) => `${base}/${r.id}/confirm` },
    { key: 'checkin', label: '입실', visible: (r) => r.status === 'CONFIRMED', path: (r) => `${base}/${r.id}/check-in` },
    { key: 'checkout', label: '퇴실', visible: (r) => r.status === 'CHECKED_IN', path: (r) => `${base}/${r.id}/check-out` },
    {
      key: 'payment',
      label: '수납 상태 변경',
      method: 'patch',
      visible: (r) => r.status !== 'CANCELLED',
      path: (r) => `${base}/${r.id}/payment-status`,
      schema: paymentSchema,
      overrides: { paymentStatus: { enumScope: 'booking' } },
      initial: (r) => ({ paymentStatus: r.paymentStatus }),
    },
    { key: 'noshow', label: '노쇼', danger: true, visible: (r) => r.status === 'CONFIRMED', path: (r) => `${base}/${r.id}/no-show` },
    { key: 'cancel', label: '예약 취소', danger: true, visible: (r) => ['PENDING', 'CONFIRMED'].includes(r.status), path: (r) => `${base}/${r.id}/cancel`, schema: cancelSchema },
  ]
}

/* 회의실·연회장 --------------------------------------------------------- */
export const facilities: ResourceDef = {
  title: '시설',
  description: '회의실·연회장 시설 마스터',
  module: 'FACILITY',
  basePath: '/api/facilities',
  byGolfCourse: true,
  schema: 'FacilityResponse',
  filters: [kw, enumF('type'), boolF('active')],
  columns: ['code', 'name', 'type', 'active', 'roomTypeCount', 'unitCount', 'updatedAt'],
  create: { schema: 'FacilityCreateRequest', initial: () => ({ active: true }) },
  update: { schema: 'FacilityUpdateRequest' },
  actions: [
    { key: 'deactivate', label: '비활성화', danger: true, visible: (r) => r.active, path: (r) => `/api/facilities/${r.id}/deactivate`, schema: 'FacilityReasonRequest' },
    { key: 'activate', label: '운영 재개', visible: (r) => !r.active, path: (r) => `/api/facilities/${r.id}/activate` },
    { key: 'calendar', label: '예약 달력', readOnly: true, onClick: (r, ctx) => ctx.navigate(`/facility-bookings/calendar?facilityId=${r.id}`) },
  ],
}

export const facilityRoomTypes: ResourceDef = {
  title: '공간 종류',
  description: '시설 안의 공간 종류와 시간당 기본 요금',
  module: 'FACILITY',
  basePath: '/api/facility-room-types',
  paged: false,
  byGolfCourse: true,
  schema: 'FacilityRoomTypeResponse',
  filters: [lookupF('facilityId'), boolF('active')],
  columns: ['facilityName', 'roomTypeCode', 'roomTypeName', 'defaultCapacity', 'hourlyBaseRate', 'unitCount', 'active'],
  create: { schema: 'FacilityRoomTypeCreateRequest', initial: () => ({ active: true, defaultCapacity: 10 }) },
  update: { schema: 'FacilityRoomTypeUpdateRequest' },
  actions: [
    { key: 'off', label: '사용 중지', danger: true, method: 'patch', visible: (r) => r.active, path: (r) => `/api/facility-room-types/${r.id}/active`, schema: 'FacilityActiveRequest', overrides: { active: { hidden: true } }, initial: () => ({ active: false }) },
    { key: 'on', label: '사용', method: 'patch', visible: (r) => !r.active, path: (r) => `/api/facility-room-types/${r.id}/active`, transform: () => ({ active: true }) },
  ],
}

const unitRoomType = { facilityRoomTypeId: { lookupParams: (v: any) => (v.facilityId ? { facilityId: v.facilityId } : null) } }

export const facilityUnits: ResourceDef = {
  title: '공간',
  description: '실제 예약 대상 공간(요금은 공간 종류의 기본 요금)',
  module: 'FACILITY',
  basePath: '/api/facility-units',
  byGolfCourse: true,
  schema: 'FacilityUnitResponse',
  enumScope: 'facilityUnit',
  filters: [kw, lookupF('facilityId'), enumF('status'), enumF('type', { options: [{ value: 'MEETING_ROOM', label: 'MEETING_ROOM' }, { value: 'BANQUET_HALL', label: 'BANQUET_HALL' }] })],
  columns: ['facilityName', 'roomTypeName', 'unitCode', 'unitName', 'capacity', 'hourlyRate', 'status', 'updatedAt'],
  create: { schema: 'FacilityUnitCreateRequest', overrides: unitRoomType },
  update: { schema: 'FacilityUnitUpdateRequest', overrides: unitRoomType },
  actions: [
    statusAction((r) => `/api/facility-units/${r.id}/status`, 'FacilityUnitStatusRequest', {
      overrides: { status: { enumScope: 'facilityUnit' } },
      onResult: (res, _r, ctx) => (res?.warning ? ctx.showResult('상태 변경 결과', res, 'FacilityUnitStatusResponse') : undefined),
    }),
  ],
}

export const facilityBookings: ResourceDef = {
  title: '시설 예약',
  module: 'FACILITY',
  basePath: '/api/facility-bookings',
  byGolfCourse: true,
  schema: 'FacilityBookingResponse',
  enumScope: 'booking',
  filters: [kw, lookupF('facilityId'), enumF('status'), enumF('paymentStatus'), ...fromTo],
  columns: ['bookingNo', 'facilityName', 'unitName', 'guestName', 'guestPhone', 'startAt', 'endAt', 'bookingHours', 'guestCount', 'totalAmount', 'status', 'paymentStatus'],
  create: { schema: 'FacilityBookingCreateRequest', label: '예약 등록', initial: () => ({ guestCount: 1 }), overrides: { tentative: { label: '가예약(확정 전)' } } },
  update: { schema: 'FacilityBookingUpdateRequest', visible: (r) => ['PENDING', 'CONFIRMED'].includes(r.status) },
  actions: bookingActions('/api/facility-bookings', 'FacilityPaymentStatusRequest', 'FacilityReasonRequest'),
}

/* 숙박 ----------------------------------------------------------------- */
export const lodgingRoomTypes: ResourceDef = {
  title: '객실 타입',
  description: '객실 종류별 정원·대실 시간·요금',
  module: 'LODGING',
  basePath: '/api/lodging-room-types',
  paged: false,
  byGolfCourse: true,
  schema: 'LodgingRoomTypeResponse',
  filters: [kw, boolF('active')],
  columns: ['roomTypeCode', 'roomTypeName', 'capacity', 'dayUseHours', 'dayUseBaseFee', 'overnightBaseFee', 'roomCount', 'active'],
  create: { schema: 'LodgingRoomTypeCreateRequest', initial: () => ({ capacity: 2, dayUseHours: 3 }) },
  update: { schema: 'LodgingRoomTypeUpdateRequest' },
  actions: [
    { key: 'deactivate', label: '비활성화', danger: true, visible: (r) => r.active, path: (r) => `/api/lodging-room-types/${r.id}/deactivate` },
    { key: 'activate', label: '활성화', visible: (r) => !r.active, path: (r) => `/api/lodging-room-types/${r.id}/activate` },
  ],
  detail: { schema: 'LodgingRoomTypeDetailResponse' },
}

export const lodgingRooms: ResourceDef = {
  title: '객실',
  module: 'LODGING',
  basePath: '/api/lodging-rooms',
  byGolfCourse: true,
  schema: 'LodgingRoomResponse',
  enumScope: 'lodgingRoom',
  filters: [kw, lookupF('roomTypeId'), enumF('status')],
  columns: ['roomCode', 'roomName', 'roomTypeName', 'capacity', 'status', 'updatedAt'],
  create: { schema: 'LodgingRoomCreateRequest' },
  update: { schema: 'LodgingRoomUpdateRequest' },
  actions: [
    { key: 'cleaned', label: '청소 완료', visible: (r) => r.status === 'CLEANING', path: (r) => `/api/lodging-rooms/${r.id}/cleaned` },
    statusAction((r) => `/api/lodging-rooms/${r.id}/status`, 'LodgingRoomStatusRequest', { overrides: { status: { enumScope: 'lodgingRoom' } } }),
  ],
  detail: { schema: 'LodgingRoomDetailResponse' },
}

export const lodgingBookings: ResourceDef = {
  title: '숙박 예약',
  description: '대실(기본 3시간)·1박(16:00 입실, 익일 11:00 퇴실)',
  module: 'LODGING',
  basePath: '/api/lodging-bookings',
  byGolfCourse: true,
  schema: 'LodgingBookingResponse',
  enumScope: 'booking',
  filters: [kw, lookupF('roomTypeId'), enumF('bookingType'), enumF('status'), enumF('paymentStatus'), ...fromTo],
  columns: ['bookingNo', 'roomTypeName', 'roomCode', 'guestName', 'guestPhone', 'bookingType', 'scheduledCheckInAt', 'scheduledCheckOutAt', 'totalAmount', 'status', 'paymentStatus'],
  create: {
    schema: 'LodgingBookingCreateRequest',
    label: '예약 등록',
    initial: () => ({ bookingType: 'OVERNIGHT', nights: 1, guestCount: 2 }),
    overrides: {
      checkInTime: { visible: (v) => v.bookingType === 'DAY_USE', help: '대실 입실 시각' },
      dayUseHours: { visible: (v) => v.bookingType === 'DAY_USE' },
      nights: { visible: (v) => v.bookingType === 'OVERNIGHT', help: '여러 박이면 1박씩 예약이 나뉘어 생성됩니다', min: 1 },
      tentative: { label: '가예약(확정 전)' },
    },
  },
  update: {
    schema: 'LodgingBookingUpdateRequest',
    visible: (r) => ['PENDING', 'CONFIRMED'].includes(r.status),
    fromRow: (r) => ({ ...r, date: r.scheduledCheckInAt?.slice(0, 10), checkInTime: r.bookingType === 'DAY_USE' ? r.scheduledCheckInAt?.slice(11, 19) : undefined }),
    overrides: {
      checkInTime: { visible: (v) => v.bookingType === 'DAY_USE' },
      dayUseHours: { visible: (v) => v.bookingType === 'DAY_USE' },
    },
  },
  actions: bookingActions('/api/lodging-bookings', 'LodgingPaymentStatusRequest', 'LodgingCancelRequest'),
}

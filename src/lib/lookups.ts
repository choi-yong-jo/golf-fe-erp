/**
 * 외래 키 필드(…Id)를 선택 상자로 보여 줄 때 쓰는 조회 정의.
 * 키는 요청 DTO 의 필드명과 같다(golfCourseId, memberId …).
 */
export interface LookupDef {
  /** 목록 API */
  url: string
  /** PageResult({items}) 로 오면 true */
  paged?: boolean
  /** 서버 검색 파라미터(없으면 받아온 목록에서 거른다) */
  search?: string
  /** 현재 골프장으로 거른다 */
  byGolfCourse?: boolean
  params?: Record<string, unknown>
  value?: string
  label: (row: any) => string
}

const named = (code: string, name: string) => (r: any) => [r[code], r[name]].filter(Boolean).join(' · ')

export const LOOKUPS = {
  golfCourseId: { url: '/api/golf-courses', label: (r: any) => r.courseName },
  courseId: { url: '/api/courses', byGolfCourse: true, label: named('courseCode', 'courseName') },
  currentCourseId: { url: '/api/courses', byGolfCourse: true, label: named('courseCode', 'courseName') },
  memberId: {
    url: '/api/members',
    paged: true,
    search: 'keyword',
    label: (r: any) => `${r.name}${r.memberNo ? ` (${r.memberNo})` : ''}${r.phone ? ` ${r.phone}` : ''}`,
  },
  staffId: { url: '/api/staff', paged: true, search: 'keyword', label: named('staffNo', 'name') },
  adminUserId: { url: '/api/admin-users', paged: true, search: 'keyword', label: (r: any) => `${r.displayName} (${r.username})` },
  facilityId: { url: '/api/facilities', paged: true, search: 'keyword', byGolfCourse: true, label: named('code', 'name') },
  facilityRoomTypeId: { url: '/api/facility-room-types', byGolfCourse: true, label: (r: any) => `${r.facilityName} · ${r.roomTypeName}` },
  facilityUnitId: { url: '/api/facility-units', paged: true, search: 'keyword', byGolfCourse: true, label: (r: any) => `${r.facilityName} · ${r.unitName}` },
  roomTypeId: { url: '/api/lodging-room-types', byGolfCourse: true, label: named('roomTypeCode', 'roomTypeName') },
  lodgingRoomId: { url: '/api/lodging-rooms', paged: true, search: 'keyword', byGolfCourse: true, label: (r: any) => `${r.roomCode}${r.roomName ? ` ${r.roomName}` : ''} (${r.roomTypeName})` },
  storeBrandId: { url: '/api/store-brands', paged: true, search: 'keyword', label: named('brandCode', 'brandName') },
  storeId: { url: '/api/tenant-stores', paged: true, search: 'keyword', byGolfCourse: true, label: named('storeCode', 'storeName') },
  inventoryItemId: { url: '/api/inventory-items', paged: true, search: 'keyword', params: { active: true }, label: named('itemCode', 'itemName') },
  accountId: { url: '/api/accounts', params: { active: true }, label: named('code', 'name') },
  parentAccountId: { url: '/api/accounts', label: named('code', 'name') },
  equipmentId: { url: '/api/equipment', paged: true, search: 'keyword', label: named('code', 'name') },
  rentalEquipmentId: { url: '/api/rental-equipment', paged: true, search: 'keyword', params: { active: true }, label: (r: any) => `${r.code} · ${r.name}${r.sizeLabel ? ` (${r.sizeLabel})` : ''}` },
  serviceFeeId: { url: '/api/service-fees', paged: true, byGolfCourse: true, params: { active: true }, label: (r: any) => `${r.name} (${Number(r.amount).toLocaleString()}원)` },
  reservationId: { url: '/api/reservations', paged: true, search: 'keyword', label: (r: any) => `${r.reservationNo ?? r.id} · ${r.memberName ?? ''}` },
  roundId: { url: '/api/rounds', paged: true, search: 'keyword', label: (r: any) => `${r.roundNo ?? r.id} · ${(r.playerNames ?? []).join(', ')}` },
  promotionId: { url: '/api/promotions', paged: true, search: 'keyword', label: named('code', 'name') },
  /** 티타임 목록 응답은 {items} 형태라 paged 로 읽는다. lookupParams 로 from/to 를 넘긴다 */
  teeTimeId: {
    url: '/api/tee-times',
    paged: true,
    byGolfCourse: true,
    label: (r: any) => `${r.playDate} ${String(r.startTime).slice(0, 5)}${r.course ? ` ${r.course}` : ''} · ${r.holeType} · ${r.greenFee != null ? `${Number(r.greenFee).toLocaleString()}원` : '그린피 미정'}`,
  },
  caddieId: { url: '/api/caddies', paged: true, search: 'keyword', byGolfCourse: true, params: { status: 'ACTIVE' }, label: (r: any) => `${r.caddieNo} · ${r.name}${r.grade ? ` (${r.grade})` : ''}${r.assignedRoundId ? ' - 배정 중' : ''}` },
  cartId: { url: '/api/carts', paged: true, search: 'keyword', byGolfCourse: true, params: { status: 'ACTIVE' }, label: (r: any) => `${r.cartNo} (${r.seatCount}인승)${r.assignedRoundId ? ' - 배정 중' : ''}` },
  /** URL 의 {storeId} 는 lookupParams 의 storeId 로 채운다 */
  menuItemId: { url: '/api/tenant-stores/{storeId}/menu-items', params: { available: true }, label: (r: any) => `${r.menuName} (${Number(r.salePrice).toLocaleString()}원)` },
  menuCategoryId: { url: '/api/tenant-stores/{storeId}/menu-categories', label: (r: any) => r.categoryName },
  roles: { url: '/api/roles', label: (r: any) => `${r.name} (${r.code})` },
  permissions: { url: '/api/permissions', value: 'code', label: (r: any) => `[${r.moduleCode}] ${r.name}` },
} satisfies Record<string, LookupDef>

export type LookupKey = keyof typeof LOOKUPS

/**
 * 코드값(enum) -> 화면 표시명·태그 색.
 * 같은 값이 화면마다 다른 뜻을 가지면(예: OPEN = 골프장 운영 / 정산 미마감) scope 로 덮어쓴다.
 */
type EnumInfo = { label: string; color?: string }

const G: Record<string, EnumInfo> = {
  // 성별·요일 구분
  MALE: { label: '남성' },
  FEMALE: { label: '여성' },
  WEEKDAY: { label: '주중' },
  WEEKEND: { label: '주말' },
  HOLIDAY: { label: '공휴일' },

  // 공통 상태
  ACTIVE: { label: '정상', color: 'green' },
  INACTIVE: { label: '미사용', color: 'default' },
  SUSPENDED: { label: '정지', color: 'orange' },
  WITHDRAWN: { label: '탈퇴', color: 'default' },
  OPEN: { label: '오픈', color: 'green' },
  CLOSED: { label: '마감', color: 'default' },
  PENDING: { label: '대기', color: 'gold' },
  CONFIRMED: { label: '확정', color: 'blue' },
  CANCELLED: { label: '취소', color: 'default' },
  COMPLETED: { label: '완료', color: 'green' },
  FAILED: { label: '실패', color: 'red' },
  NO_SHOW: { label: '노쇼', color: 'volcano' },
  MAINTENANCE: { label: '정비', color: 'orange' },
  RETIRED: { label: '폐기', color: 'default' },
  AVAILABLE: { label: '사용 가능', color: 'green' },
  IN_USE: { label: '사용 중', color: 'blue' },
  IN_PROGRESS: { label: '진행 중', color: 'processing' },
  DRAFT: { label: '작성 중', color: 'default' },
  APPROVED: { label: '승인', color: 'blue' },
  REJECTED: { label: '반려', color: 'red' },
  PAID: { label: '지급 완료', color: 'green' },
  UNPAID: { label: '미수', color: 'red' },
  PARTIAL: { label: '일부', color: 'orange' },
  REFUNDED: { label: '환불', color: 'purple' },

  // 예약·결제
  PENDING_PAYMENT: { label: '결제 대기', color: 'gold' },
  PAYING: { label: '결제 중', color: 'processing' },
  REFUND_PENDING: { label: '환불 대기', color: 'purple' },
  READY: { label: '준비', color: 'cyan' },
  SUCCEEDED: { label: '성공', color: 'green' },
  PAYMENT: { label: '결제', color: 'blue' },
  REFUND: { label: '환불', color: 'purple' },

  // 티타임
  BOOKED: { label: '예약됨', color: 'blue' },
  BLOCKED: { label: '블록', color: 'orange' },

  // 라운드
  CHECKED_IN: { label: '체크인', color: 'gold' },
  PLAYING: { label: '플레이 중', color: 'processing' },
  FINISHED: { label: '종료', color: 'green' },
  CHECKED_OUT: { label: '퇴실', color: 'default' },
  CADDIE: { label: '캐디' },
  CART: { label: '카트' },
  CHECK_IN: { label: '체크인', color: 'gold' },
  PLAYER_ADDED: { label: '참가자 추가' },
  PLAYER_REMOVED: { label: '참가자 제외' },
  START: { label: '출발', color: 'processing' },
  COURSE_CHANGED: { label: '코스 이동', color: 'cyan' },
  CADDIE_ASSIGNED: { label: '캐디 배정', color: 'blue' },
  CADDIE_RELEASED: { label: '캐디 해제' },
  CART_ASSIGNED: { label: '카트 배정', color: 'blue' },
  CART_RELEASED: { label: '카트 해제' },
  SCORE_RECORDED: { label: '스코어', color: 'geekblue' },
  CHARGE_ADDED: { label: '요금 추가', color: 'orange' },
  CHARGE_VOIDED: { label: '요금 취소' },
  PAYMENT_RECEIVED: { label: '수납', color: 'green' },
  PAYMENT_CANCELLED: { label: '수납 취소', color: 'red' },
  FINISH: { label: '종료', color: 'green' },
  CANCEL: { label: '취소', color: 'red' },

  // 요금
  GREEN_FEE: { label: '그린피' },
  CADDIE_FEE: { label: '캐디피' },
  CART_FEE: { label: '카트비' },
  RENTAL: { label: '대여료' },
  LOCKER: { label: '락커' },
  FNB: { label: '식음' },
  ETC: { label: '기타' },
  TEAM: { label: '팀당' },
  PLAYER: { label: '1인당' },
  CHARGE: { label: '요금' },

  // 결제 수단
  CASH: { label: '현금' },
  CARD: { label: '카드' },
  BANK_TRANSFER: { label: '계좌이체' },
  KAKAO_PAY: { label: '카카오페이' },
  NAVER_PAY: { label: '네이버페이' },
  PREPAID: { label: '선결제' },

  // 인사
  ON_LEAVE: { label: '휴직', color: 'orange' },
  RESIGNED: { label: '퇴사', color: 'default' },
  SCHEDULED: { label: '예정', color: 'blue' },
  WORKED: { label: '근무', color: 'green' },
  ABSENT: { label: '결근', color: 'red' },

  // 시설·숙박
  MEETING_ROOM: { label: '회의실' },
  BANQUET_HALL: { label: '연회장' },
  CLEANING: { label: '청소 중', color: 'cyan' },
  DAY_USE: { label: '대실' },
  OVERNIGHT: { label: '숙박' },

  // 매장
  RESTAURANT: { label: '레스토랑' },
  CAFE: { label: '카페' },
  PLACED: { label: '주문', color: 'gold' },
  ACCEPTED: { label: '접수', color: 'blue' },
  PREPARING: { label: '조리 중', color: 'processing' },
  SERVED: { label: '서빙 완료', color: 'green' },
  ORDERED: { label: '주문', color: 'gold' },
  DINE_IN: { label: '매장' },
  TAKEOUT: { label: '포장' },

  // 재고·발주
  RECEIPT: { label: '입고', color: 'green' },
  ISSUE: { label: '출고', color: 'blue' },
  ADJUSTMENT: { label: '조정', color: 'orange' },
  RETURN: { label: '반품/반납', color: 'cyan' },
  INCREASE: { label: '증가' },
  DECREASE: { label: '감소' },
  RECEIVED: { label: '입고 완료', color: 'green' },

  // 렌탈
  CLUB: { label: '클럽' },
  SHOES: { label: '골프화' },
  WEAR: { label: '의류' },
  BAG: { label: '가방' },
  UMBRELLA: { label: '우산' },
  GPS: { label: 'GPS' },
  OTHER: { label: '기타' },
  RESERVED: { label: '예약', color: 'gold' },
  RENTED: { label: '대여 중', color: 'blue' },
  PARTIALLY_RETURNED: { label: '부분 반납', color: 'orange' },
  RETURNED: { label: '반납', color: 'green' },
  OVERDUE: { label: '연체', color: 'red' },
  LOST: { label: '분실', color: 'red' },
  DAMAGED: { label: '파손', color: 'volcano' },
  ISSUED: { label: '출고', color: 'blue' },
  EXTENDED: { label: '연장', color: 'cyan' },
  FEE_CHANGED: { label: '요금 정정' },
  STOCK_IN: { label: '입고', color: 'green' },
  RENT_OUT: { label: '대여 출고', color: 'blue' },
  MAINTENANCE_OUT: { label: '정비 보냄', color: 'orange' },
  MAINTENANCE_IN: { label: '정비 복귀', color: 'cyan' },
  LOSS: { label: '분실', color: 'red' },
  RENTAL_FEE: { label: '대여료' },
  DEPOSIT: { label: '보증금' },
  DAMAGE_FEE: { label: '파손비' },

  // CRM
  SMS: { label: 'SMS' },
  EMAIL: { label: '이메일' },
  PUSH: { label: '푸시' },
  KAKAO: { label: '카카오톡' },
  QUEUED: { label: '대기', color: 'gold' },
  SENT: { label: '발송', color: 'green' },
  AMOUNT: { label: '정액' },
  PERCENT: { label: '정률(%)' },

  // 회계
  ASSET: { label: '자산', color: 'blue' },
  LIABILITY: { label: '부채', color: 'orange' },
  EQUITY: { label: '자본', color: 'purple' },
  REVENUE: { label: '수익', color: 'green' },
  EXPENSE: { label: '비용', color: 'red' },
  POSTED: { label: '전기', color: 'green' },
  VOID: { label: '무효', color: 'default' },

  // 게시판·파일
  NOTICE: { label: '공지', color: 'blue' },
  EVENT: { label: '이벤트', color: 'magenta' },
  FAQ: { label: 'FAQ', color: 'cyan' },
  INQUIRY: { label: '문의', color: 'orange' },
  PUBLISHED: { label: '게시', color: 'green' },
  HIDDEN: { label: '숨김', color: 'default' },
  PUBLIC: { label: '전체 공개' },
  PRIVATE: { label: '비공개' },
  ADMIN_ONLY: { label: '관리자만' },
  NOT_REQUIRED: { label: '불필요', color: 'default' },
  WAITING: { label: '답변 대기', color: 'gold' },
  ANSWERED: { label: '답변 완료', color: 'green' },
  IMAGE: { label: '이미지' },
  DOCUMENT: { label: '문서' },
  QUARANTINED: { label: '격리', color: 'red' },
  DELETED: { label: '삭제', color: 'default' },
}

/** 화면(scope)별로 뜻이 다른 값 */
const SCOPES: Record<string, Record<string, EnumInfo>> = {
  golfCourse: { OPEN: { label: '운영', color: 'green' }, CLOSED: { label: '휴장', color: 'red' } },
  course: { OPEN: { label: '운영', color: 'green' }, CLOSED: { label: '폐쇄', color: 'red' } },
  teeTime: { OPEN: { label: '예약 가능', color: 'green' }, CLOSED: { label: '마감', color: 'default' } },
  staff: { ACTIVE: { label: '재직', color: 'green' } },
  caddie: { ACTIVE: { label: '근무', color: 'green' }, RETIRED: { label: '퇴직', color: 'default' } },
  cart: { ACTIVE: { label: '운행', color: 'green' } },
  settlement: { OPEN: { label: '미마감', color: 'gold' }, CLOSED: { label: '마감', color: 'green' } },
  maintenance: { OPEN: { label: '접수', color: 'gold' } },
  roundBilling: { PAID: { label: '완납', color: 'green' }, PARTIAL: { label: '일부 수납', color: 'orange' } },
  booking: { PAID: { label: '완납', color: 'green' }, PARTIAL: { label: '일부 수납', color: 'orange' } },
  order: { PAID: { label: '결제 완료', color: 'green' }, UNPAID: { label: '미결제', color: 'red' }, READY: { label: '준비 완료', color: 'cyan' }, COMPLETED: { label: '완료', color: 'green' } },
  store: { ACTIVE: { label: '영업', color: 'green' }, INACTIVE: { label: '휴업', color: 'default' }, CLOSED: { label: '폐점', color: 'default' } },
  inquiry: { RECEIVED: { label: '접수', color: 'gold' }, ANSWERED: { label: '답변 완료', color: 'green' }, CLOSED: { label: '종료', color: 'default' } },
  po: { RECEIVED: { label: '입고 완료', color: 'green' }, PARTIAL: { label: '부분 입고', color: 'orange' }, ORDERED: { label: '발주', color: 'blue' } },
  expense: { PENDING: { label: '승인 대기', color: 'gold' }, PAID: { label: '지급 완료', color: 'green' } },
  facilityUnit: { CLOSED: { label: '운영 중지', color: 'default' } },
  lodgingRoom: { CLOSED: { label: '운영 중지', color: 'default' } },
  payment: { PAID: { label: '결제 완료', color: 'green' }, CANCELLED: { label: '취소', color: 'default' } },
  rentalPayment: { PAID: { label: '결제 완료', color: 'green' } },
}

export function enumInfo(value: string | null | undefined, scope?: string): EnumInfo {
  if (value == null || value === '') return { label: '-' }
  return (scope && SCOPES[scope]?.[value]) || G[value] || { label: value }
}

export function enumLabel(value: string | null | undefined, scope?: string): string {
  return enumInfo(value, scope).label
}

export function enumOptions(values: readonly string[], scope?: string) {
  return values.map((v) => ({ value: v, label: enumLabel(v, scope) }))
}

export const DAYS_OF_WEEK = [
  { value: 1, label: '월' },
  { value: 2, label: '화' },
  { value: 3, label: '수' },
  { value: 4, label: '목' },
  { value: 5, label: '금' },
  { value: 6, label: '토' },
  { value: 7, label: '일' },
]

/** 직원 계정 역할(admin_user.role) — DB 에 CHECK 가 없어 자유 값이지만 이 목록을 쓴다 */
export const ADMIN_ROLES = ['ADMIN', 'MANAGER', 'FRONT', 'STARTER', 'CADDIE_MASTER', 'STAFF']
export const ADMIN_ROLE_LABELS: Record<string, string> = {
  ADMIN: '관리자',
  MANAGER: '매니저',
  FRONT: '프런트',
  STARTER: '스타터',
  CADDIE_MASTER: '캐디 마스터',
  STAFF: '직원',
}

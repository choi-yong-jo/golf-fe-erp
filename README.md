# golf-fe-erp

골프장 관리자(ERP) 웹 화면. `golf-be-erp`(Golf ERP API, 기본 `http://localhost:8081`)를 사용한다.

- React 18 + TypeScript + Vite 6
- Ant Design 5(한국어 로케일), TanStack Query 5, React Router 6, axios, dayjs

## 실행

```sh
npm install
npm run dev        # http://localhost:5173 (/api 는 8081 로 프록시)
npm run build      # 타입 검사 + dist/ 빌드
npm run lint
```

dev 프로필 기본 관리자 계정은 `admin / admin1234!`(백엔드 `ERP_ADMIN_PASSWORD`)이다.

환경 변수는 `.env.example` 참고.

| 변수 | 설명 |
|---|---|
| `VITE_PROXY_TARGET` | 개발 서버 프록시 대상(기본 `http://localhost:8081`) |
| `VITE_API_BASE_URL` | 배포 시 API 주소. 비우면 같은 출처의 `/api` |

## API 스키마 동기화

백엔드 DTO 가 바뀌면 다시 생성한다(백엔드가 떠 있어야 한다).

```sh
npm run gen:api                       # http://localhost:8081/v3/api-docs
npm run gen:api -- http://host/v3/api-docs
```

- `src/api/schema.d.ts` : TypeScript 타입 (`Schema<'MemberResponse'>`)
- `src/api/openapi.json` : 폼 자동 생성용 스키마. 요청 DTO 필드·필수 여부·enum 이 바뀌면 폼이 그대로 따라간다.

## 구조

```
src/
  api/          axios 클라이언트(토큰 자동 갱신), 생성된 타입·스키마
  auth/         로그인 사용자·권한(AuthContext), 현재 골프장(GolfCourseContext)
  lib/          필드 라벨(labels), 코드값 표시(enums), 외래 키 선택(lookups), 스키마 → 폼 필드(schema), 포맷
  components/   CrudPage(목록·검색·상세·등록·수정·처리), SchemaForm, FormModal, DataView, LookupSelect, SubList, BookingCalendar
  resources/    화면 정의(ResourceDef). 메뉴 대부분은 여기 설정만으로 만들어진다
  pages/        전용 화면(대시보드, 티타임, 라운드 현황판·상세, 달력, 시산표, 역할·권한 등)
  routes.tsx    메뉴 트리와 라우트(메뉴별 권한 모듈)
```

### 새 목록 화면 추가

`resources/*.tsx` 에 `ResourceDef` 를 만들고 `routes.tsx` 의 `MENU` 에 `crud('/경로', def)` 로 넣는다.

```tsx
export const caddies: ResourceDef = {
  title: '캐디',
  module: 'RESOURCE',                 // 권한 모듈(쓰기 권한이 없으면 등록·수정 버튼 숨김)
  basePath: '/api/caddies',
  byGolfCourse: true,                 // 헤더에서 고른 골프장으로 거른다
  schema: 'ResourceCaddieResponse',   // 컬럼 표시 형식 추론
  filters: [kw, enumF('status')],
  columns: ['caddieNo', 'name', 'status'],
  create: { schema: 'ResourceCaddieCreateRequest' },   // 요청 DTO 로 폼 자동 생성
  update: { schema: 'ResourceCaddieUpdateRequest' },
  actions: [statusAction((r) => `/api/caddies/${r.id}/status`, 'ResourceCaddieStatusRequest')],
}
```

- 필드 라벨은 `lib/labels.ts`, 코드값 표시명·색은 `lib/enums.ts` 에 추가한다.
- `…Id` 필드는 `lib/lookups.ts` 에 정의가 있으면 자동으로 원격 선택 상자가 된다.

## 메뉴

| 메뉴 | 화면 |
|---|---|
| 운영 | 라운드 현황판·상세(참가자·캐디/카트 배정·스코어·요금/수납·타임라인), 라운드 목록, 티타임(일괄 생성), 예약, 예약 결제 |
| 회원 | 회원, 예약 제한, 회원별 예약 내역 |
| 골프장·자원 | 골프장·휴장, 코스·홀(스코어카드), 캐디, 카트 |
| 요금·정산 | 그린피 정책(요금 조회), 부대 요금표, 일 마감 정산, 예약 결제 일별 정산 |
| 회의실·연회장 / 숙박 | 시설·공간 종류·공간·예약·달력 / 객실 타입·객실·예약·달력 |
| 입점 매장 | 브랜드, 매장·메뉴, 매장 주문, 매장 매출 |
| 장비 렌탈 / 장비·정비 | 렌탈 접수~반납·결제, 렌탈 품목·재고·변동 / 장비, 정비 |
| 재고·구매 / 인사·급여 / 회계 | 재고 품목·수불·발주 / 직원·근무·급여 / 전표·운영비·계정과목·시산표 |
| 고객관리 / 게시판 / 시스템 | 알림·프로모션 / 공지·이벤트·FAQ·문의·파일 / 직원 계정·역할 권한·감사 로그 |

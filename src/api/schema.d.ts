/* eslint-disable */
// npm run gen:api 로 생성한다. 직접 고치지 않는다.
export interface paths {
    "/api/tenant-stores/{storeId}/menu-items/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 메뉴 상세 */
        get: operations["item"];
        /**
         * 메뉴 수정
         * @description 메뉴 코드는 바꿀 수 없다. 판매가 변경은 감사 로그에 남고, 이미 접수된 주문 금액은 그대로
         */
        put: operations["updateItem"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/tenant-stores/{storeId}/menu-categories/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * 메뉴 분류 수정
         * @description 분류명·표시 순서
         */
        put: operations["updateCategory"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/tenant-stores/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 입점 매장 상세
         * @description 골프장 이름·브랜드 이름 포함
         */
        get: operations["store"];
        /**
         * 입점 매장 수정
         * @description 임대 정보(기간·월 임대료) 포함. 폐점 매장은 수정 불가(409)
         */
        put: operations["updateStore"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/tee-times/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["get"];
        /**
         * 티타임 수정
         * @description 홀 유형·정원·그린피. 활성 예약 인원보다 정원을 줄이면 409
         */
        put: operations["update"];
        post?: never;
        /**
         * 티타임 삭제
         * @description 예약·라운드 이력이 있으면 409(대신 CLOSED 로 변경)
         */
        delete: operations["delete"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/store-brands/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 입점 브랜드 상세
         * @description 상태별 매장 수(storeCounts) 포함
         */
        get: operations["brand"];
        /**
         * 입점 브랜드 수정
         * @description 브랜드 코드는 바꿀 수 없다
         */
        put: operations["updateBrand"];
        post?: never;
        /**
         * 입점 브랜드 사용 중지
         * @description 물리 삭제하지 않고 is_active=false 로 바꾼다
         */
        delete: operations["deactivateBrand"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/staff/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["staff"];
        put: operations["updateStaff"];
        post?: never;
        /**
         * 직원 삭제
         * @description 잘못 등록한 직원만. 근무·급여 이력이 있으면 409(퇴직 처리 사용)
         */
        delete: operations["deleteStaff"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/staff-shifts/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["shift"];
        /**
         * 근무 일정 수정
         * @description 출근 전인 예정(SCHEDULED) 근무만
         */
        put: operations["updateShift"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/service-fees/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["get_1"];
        put: operations["update_1"];
        post?: never;
        /**
         * 부대 요금 사용 중지
         * @description 물리 삭제하지 않고 is_active=false 로 바꾼다
         */
        delete: operations["delete_1"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/rounds/{id}/scores": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * 홀 스코어 입력·수정
         * @description 한 홀의 여러 참가자 스코어. roundCourseId 를 비우면 지금 사용 중인 구간. PLAYING·FINISHED 라운드만. 저장 후 참가자 합계를 다시 계산한다
         */
        put: operations["saveScores"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/rounds/{id}/players/{playerId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * 참가자 수정
         * @description 이름·전화·핸디캡·락커 번호
         */
        put: operations["updatePlayer"];
        post?: never;
        /**
         * 참가자 제외
         * @description 스코어·수납이 있으면 409. 그 참가자의 요금은 취소된다
         */
        delete: operations["removePlayer"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/roles/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["get_2"];
        put: operations["update_2"];
        post?: never;
        delete: operations["delete_2"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/roles/{id}/permissions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * 역할 권한 지정(전체 교체)
         * @description permissionCodes 예: ["MEMBER_READ", "RESERVATION_WRITE"]
         */
        put: operations["replacePermissions"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/rental-equipment/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["get_3"];
        /**
         * 렌탈 품목 수정
         * @description 코드는 바꿀 수 없다. 요금 변경은 이후 접수분부터 적용
         */
        put: operations["update_3"];
        post?: never;
        /**
         * 렌탈 품목 비활성화
         * @description 물리 삭제 대신 is_active=false, is_rentable=false
         */
        delete: operations["deactivate"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/purchase-orders/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 발주 상세(품목 포함) */
        get: operations["get_4"];
        /**
         * 발주서 수정
         * @description DRAFT 상태에서만. 품목 목록 전체를 요청 내용으로 바꾼다
         */
        put: operations["update_4"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/promotions/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["get_5"];
        put: operations["update_5"];
        post?: never;
        /**
         * 프로모션 비활성화
         * @description 물리 삭제하지 않고 is_active=false 로 바꾼다
         */
        delete: operations["deactivate_1"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/payrolls/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["payroll"];
        /**
         * 급여 금액 수정
         * @description DRAFT 만. 실수령액 = 기본급 + 초과근무수당 - 공제액(음수 불가)
         */
        put: operations["updatePayroll"];
        post?: never;
        /**
         * 급여 삭제
         * @description DRAFT 만
         */
        delete: operations["deletePayroll"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/operating-expenses/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["expense"];
        /**
         * 운영비 수정
         * @description PENDING 만
         */
        put: operations["updateExpense"];
        post?: never;
        /**
         * 운영비 삭제
         * @description PENDING 만
         */
        delete: operations["deleteExpense"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/members/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["get_6"];
        /**
         * 회원 수정
         * @description memberNo 를 비우면 기존 번호 유지
         */
        put: operations["update_6"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/lodging-rooms/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 객실 상세
         * @description 입실 중인 예약 번호, 입실 전 예약 수 포함
         */
        get: operations["get_7"];
        /**
         * 객실 수정
         * @description 객실 타입은 같은 골프장의 타입으로만, 이 객실에 입실 중이거나 예정된 예약이 없을 때만 바꿀 수 있다(409)
         */
        put: operations["update_7"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/lodging-room-types/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 객실 타입 상세
         * @description 상태별 객실 수 포함
         */
        get: operations["get_8"];
        /**
         * 객실 타입 수정
         * @description 이름·정원·대실 시간·요금. 이미 받은 예약의 시간·금액은 바뀌지 않는다
         */
        put: operations["update_8"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/lodging-bookings/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["get_9"];
        /**
         * 숙박 예약 수정
         * @description 입실 전(PENDING·CONFIRMED)만. 날짜·입실 시각·대실 시간·손님·할인·요청 사항. 객실·유형·요금은 바꾸지 않는다(취소 후 재예약)
         */
        put: operations["update_9"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/journal-entries/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["journal"];
        /**
         * 전표 수정
         * @description DRAFT 만. 줄은 요청 내용으로 모두 교체
         */
        put: operations["updateJournal"];
        post?: never;
        /**
         * 전표 삭제
         * @description DRAFT 만. 전기된 전표는 무효 처리
         */
        delete: operations["deleteJournal"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/inventory-items/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["item_1"];
        put: operations["updateItem_1"];
        post?: never;
        /**
         * 재고 품목 비활성화
         * @description 물리 삭제하지 않고 is_active=false 로 바꾼다
         */
        delete: operations["deactivateItem"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/holes/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put: operations["updateHole"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/golf-courses/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["get_10"];
        put: operations["update_10"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/fee-policies/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["get_11"];
        put: operations["update_11"];
        post?: never;
        /**
         * 그린피 정책 비활성
         * @description 물리 삭제 대신 is_active=false
         */
        delete: operations["deactivate_2"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/facility-units/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["unit"];
        /**
         * 공간 수정
         * @description 시설은 바꿀 수 없고 공간 종류는 같은 시설의 것으로만 바꿀 수 있다(400). 사용 중지된 종류로는 바꿀 수 없다(409). 이미 받은 예약은 요금 스냅샷을 유지한다. capacity 생략 시 공간 종류의 기본 수용 인원. 끝나지 않은 예약 인원보다 수용 인원을 줄이면 409
         */
        put: operations["updateUnit"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/facility-room-types/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["get_12"];
        /**
         * 공간 종류 수정
         * @description 코드·이름·기본 수용 인원·시간당 기본요금. hourlyBaseRate 는 원 단위 정수(소수 불가, 예: 50000)여야 하며 아니면 400. 예약 금액 = 시간당 요금 × 이용 시간(15분 단위, 예: 1.25시간). 요금 변경은 새 예약부터 적용되고 이미 받은 예약의 요금 스냅샷은 그대로다. 기존 공간의 수용 인원은 바뀌지 않는다
         */
        put: operations["update_12"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/facility-bookings/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["get_13"];
        /**
         * 시설 예약 수정
         * @description PENDING·CONFIRMED 만. startAt/endAt 은 15분 단위(분 0·15·30·45, 초 0, 예: 2026-11-26T14:15:00)여야 하며 아니면 400. 최대 90일. 기간이 바뀌면 시설·공간 종류·공간 상태와 겹침을 다시 확인한다. 금액은 서버가 계산한다: bookingHours = 이용 분 / 60(예: 1시간 15분 → 1.25), hourlyRate = 예약 등록 시점 공간 종류의 시간당 기본요금 스냅샷(원 단위 정수), baseAmount = hourlyRate × bookingHours (반올림 없음), discountAmount(생략 시 0, 소수 둘째 자리까지) ≤ baseAmount, totalAmount = baseAmount − discountAmount. 요금 조정은 discountAmount 로만 한다. 수정 시 hourlyRate 는 등록 때 스냅샷을 유지하고 bookingHours·baseAmount·totalAmount 만 다시 계산한다
         */
        put: operations["update_13"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/facilities/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 시설 상세
         * @description roomTypeCount·unitCount: 소속 공간 종류·공간 수
         */
        get: operations["get_14"];
        /**
         * 시설 수정
         * @description 코드·이름·유형. 코드 중복 409
         */
        put: operations["update_14"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/equipment/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["get_15"];
        /**
         * 장비 수정
         * @description 폐기(RETIRED)된 장비는 수정 불가(409)
         */
        put: operations["update_15"];
        post?: never;
        /**
         * 장비 삭제
         * @description 잘못 등록한 장비만. 정비·렌탈 이력이 있으면 409(폐기 처리 사용)
         */
        delete: operations["delete_3"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/equipment/maintenances/{maintenanceId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["maintenance"];
        /**
         * 정비 내용 수정
         * @description 끝나지 않은 정비만
         */
        put: operations["updateMaintenance"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/courses/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["get_16"];
        /**
         * 코스 수정
         * @description 티타임에 쓰이는 코스 코드는 바꿀 수 없다(409)
         */
        put: operations["update_16"];
        post?: never;
        /**
         * 코스 비활성
         * @description 물리 삭제 대신 is_active=false
         */
        delete: operations["deactivate_3"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/courses/{id}/holes": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 코스 스코어카드(홀 목록) */
        get: operations["holes"];
        /**
         * 스코어카드 일괄 저장
         * @description 홀 번호 기준 등록·수정. 보내지 않은 기존 홀은 유지. 홀 번호 ≤ 코스 홀 수
         */
        put: operations["saveHoles"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/carts/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["cart"];
        put: operations["updateCart"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/caddies/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["caddie"];
        put: operations["updateCaddie"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/boards/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 게시글 상세
         * @description 첨부·답변 포함. ERP 조회는 조회수를 올리지 않는다
         */
        get: operations["get_17"];
        /**
         * 게시글 수정
         * @description visibility·pinned·displayOrder 는 null 이면 유지, 기간·분류는 null 이면 삭제. 고객 문의(INQUIRY)는 inquiryCategory 만 변경 가능. 삭제된 글은 409
         */
        put: operations["update_17"];
        post?: never;
        /**
         * 게시글 삭제
         * @description 삭제 표시(deleted_at) + 게시 상태 CLOSED. 첨부·답변은 남긴다
         */
        delete: operations["delete_4"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/boards/{id}/files": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /**
         * 첨부 교체
         * @description {files: [{fileId, displayOrder, caption}]} 로 첨부 전체를 바꾼다. 파일은 ACTIVE 여야 한다. 빈 목록이면 첨부 모두 해제
         */
        put: operations["replaceFiles"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin-users/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["get_18"];
        put: operations["update_18"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin-users/{id}/roles": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        /** 역할 지정(전체 교체) */
        put: operations["replaceRoles"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/accounts/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["account"];
        /**
         * 계정과목 수정
         * @description 사용된 계정·하위 계정이 있는 계정은 유형 변경 불가(409). 순환 상위 지정 불가(400)
         */
        put: operations["updateAccount"];
        post?: never;
        /**
         * 계정과목 삭제
         * @description 사용 이력·하위 계정이 없는 계정만. 그 외는 비활성화
         */
        delete: operations["deleteAccount"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/tenant-stores": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 입점 매장 목록
         * @description keyword: 매장 코드·매장명·담당자명. leaseExpiringWithinDays=N: 임대 종료일이 오늘~오늘+N 인 매장
         */
        get: operations["stores"];
        put?: never;
        /**
         * 입점 매장 등록
         * @description 매장 코드는 골프장 안에서 유일(409). 브랜드는 사용 중이어야 한다
         */
        post: operations["createStore"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/tenant-stores/{storeId}/menu-items": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 메뉴 목록
         * @description 분류 표시 순서 → 메뉴 표시 순서 순(분류 없는 메뉴는 맨 뒤). keyword: 메뉴 코드·메뉴명, available: 판매 가능 여부
         */
        get: operations["items"];
        put?: never;
        /**
         * 메뉴 등록
         * @description menuCode 는 대문자로 저장, 매장 안에서 유일(409). 판매가는 0 이상 원 단위. 분류는 같은 매장의 사용 중인 분류, 이미지는 ACTIVE 파일
         */
        post: operations["createItem"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/tenant-stores/{storeId}/menu-categories": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 메뉴 분류 목록
         * @description 표시 순서·분류명 순. activeOnly=true 면 사용 중인 분류만. 분류별 메뉴 수 포함
         */
        get: operations["categories"];
        put?: never;
        /**
         * 메뉴 분류 등록
         * @description 분류명은 매장 안에서 유일(409). 폐점 매장 불가(409)
         */
        post: operations["createCategory"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/tee-times": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 티타임 예약 현황
         * @description 기간(최대 31일)의 티타임과 각 티타임의 활성 예약(예약자). to 생략 시 from 하루. course: 코스 코드(OUT, IN ...)
         */
        get: operations["board"];
        put?: never;
        /**
         * 티타임 등록
         * @description greenFee 생략 시 요금 정책으로 채운다. 휴장·중복 슬롯이면 409
         */
        post: operations["create"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/tee-times/generate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 티타임 일괄 생성
         * @description 기간(최대 62일)·시간대·간격으로 생성. 이미 있는 슬롯, 휴장 구간, 지난 시각은 건너뛰고 건수를 돌려준다
         */
        post: operations["generate"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/store-orders": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 매장 주문 목록
         * @description 접수 시각 최근 순. from/to: 접수일(ordered_at). golfCourseId: 매장이 속한 골프장. keyword: 주문번호·고객명·고객 연락처
         */
        get: operations["list"];
        put?: never;
        /**
         * 매장 주문 접수
         * @description 매장은 영업 중(ACTIVE), 메뉴는 같은 매장의 판매 가능 메뉴. 단가는 주문 시점 판매가. 수량은 1 이상 정수, 금액은 원 단위(소수면 400). 주문번호 SO-yyyyMMdd-id
         */
        post: operations["create_1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/store-orders/{id}/refund": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 주문 환불
         * @description PAID → REFUNDED. 주문 진행 상태는 그대로
         */
        post: operations["refund"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/store-orders/{id}/pay": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 주문 결제
         * @description UNPAID → PAID. 취소된 주문은 불가(409)
         */
        post: operations["pay"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/store-orders/{id}/items": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 주문 항목 추가
         * @description 접수·확인·준비 중(PLACED/ACCEPTED/PREPARING)이고 미결제일 때만
         */
        post: operations["addItem"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/store-orders/{id}/items/{itemId}/cancel": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 주문 항목 취소
         * @description 접수·확인·준비 중이고 미결제일 때만. 제공 완료 항목·마지막 남은 항목은 불가(409). 취소 후 소계가 주문 할인보다 작아지면 orderDiscountAmount 로 할인을 함께 조정
         */
        post: operations["cancelItem"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/store-orders/{id}/cancel": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 주문 취소
         * @description 완료(COMPLETED)가 아닌 주문, 사유 필수. 결제된 주문은 같은 처리에서 환불(REFUNDED)된다
         */
        post: operations["cancel"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/store-brands": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 입점 브랜드 목록
         * @description keyword: 브랜드 코드·브랜드명·사업자명. 상태별 매장 수 포함
         */
        get: operations["brands"];
        put?: never;
        /**
         * 입점 브랜드 등록
         * @description brandCode 는 대문자로 저장, 중복이면 409
         */
        post: operations["createBrand"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/staff": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 직원 목록
         * @description keyword: 이름·사번·연락처·이메일, department: 부서(정확히 일치)
         */
        get: operations["staffList"];
        put?: never;
        /**
         * 직원 등록
         * @description 사번 중복·로그인 계정 중복 연결이면 409
         */
        post: operations["createStaff"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/staff-shifts": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 근무 일정 목록
         * @description from/to: 근무일 범위(포함)
         */
        get: operations["shiftList"];
        put?: never;
        /**
         * 근무 일정 등록
         * @description 종료 < 시작이면 야간 근무(다음 날 종료). 퇴직 직원·시간 겹침이면 409
         */
        post: operations["createShift"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/staff-shifts/{id}/clock-out": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 퇴근
         * @description at 을 비우면 현재 시각. 근무 완료(WORKED)로 바뀐다
         */
        post: operations["clockOut"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/staff-shifts/{id}/clock-in": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 출근
         * @description at 을 비우면 현재 시각
         */
        post: operations["clockIn"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/staff-shifts/{id}/cancel": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 근무 일정 취소
         * @description 출근 전인 예정 근무만
         */
        post: operations["cancelShift"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/staff-shifts/{id}/absent": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 결근 처리
         * @description 출근 전인 예정 근무만
         */
        post: operations["markAbsent"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/settlements/{date}/reopen": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 정산 마감 해제 */
        post: operations["reopen"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/settlements/{date}/close": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 정산 마감
         * @description 재계산 후 마감. 지난 날짜만 가능
         */
        post: operations["close"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/settlements/{date}/calculate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 정산 생성·재계산
         * @description 예약 결제 기준으로 그날 금액을 다시 집계. 마감된 날짜는 409
         */
        post: operations["calculate"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/service-fees": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 부대 요금 목록
         * @description date: 그날 적용 기간에 걸친 요금만. active: 사용 여부
         */
        get: operations["list_1"];
        put?: never;
        /**
         * 부대 요금 등록
         * @description 같은 골프장·종류·이름·홀 기준의 사용 중인 요금과 기간이 겹치면 409
         */
        post: operations["create_2"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/rounds/{roundId}/payments": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["payments"];
        put?: never;
        /**
         * 수납
         * @description 일 마감된 날이면 409
         */
        post: operations["addPayment"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/rounds/{roundId}/payments/{paymentId}/cancel": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 수납 취소
         * @description 일 마감된 날이면 409
         */
        post: operations["cancelPayment"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/rounds/{roundId}/charges": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["charges"];
        put?: never;
        /**
         * 요금 추가
         * @description serviceFeeId 로 부대 요금표에서, 또는 chargeType·unitPrice 직접 입력. 1인당 요금을 참가자 지정 없이 고르면 참가자마다 한 건씩 만든다. 일 마감된 날이면 409
         */
        post: operations["addCharge"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/rounds/{roundId}/charges/{chargeId}/void": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 요금 취소
         * @description 지우지 않고 is_void 로 표시. 일 마감된 날이면 409
         */
        post: operations["voidCharge"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/rounds/{id}/start": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 출발
         * @description CHECKED_IN → PLAYING, 첫 코스 사용 시작
         */
        post: operations["start"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/rounds/{id}/players": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 참가자 추가
         * @description 최대 8명. 그린피 자동 부과(같은 라운드 그린피 단가)
         */
        post: operations["addPlayer"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/rounds/{id}/players/{playerId}/check-out": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 참가자 개별 체크아웃 */
        post: operations["checkOutPlayer"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/rounds/{id}/finish": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 종료
         * @description PLAYING → FINISHED. 배정 해제, 참가자 체크아웃, 예약 이용 완료 처리
         */
        post: operations["finish"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/rounds/{id}/change-course": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 코스 이동
         * @description 지금 코스 구간을 닫고 다음 코스 구간을 연다(최대 4구간)
         */
        post: operations["changeCourse"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/rounds/{id}/cancel": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 취소
         * @description 종료 전만. 수납이 남아 있으면 409(먼저 수납 취소). 요금은 모두 취소된다
         */
        post: operations["cancel_1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/rounds/{id}/assignments": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 캐디·카트 배정
         * @description 근무 중(ACTIVE)이고 다른 라운드에 배정되지 않은 것만. 체크인·플레이 중 라운드만
         */
        post: operations["assign"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/rounds/{id}/assignments/{assignmentId}/swap": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 배정 교체
         * @description 기존 배정을 해제하고 같은 종류의 다른 캐디·카트를 배정한다
         */
        post: operations["swap"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/rounds/{id}/assignments/{assignmentId}/release": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 배정 해제 */
        post: operations["release"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/rounds/check-in": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 체크인
         * @description 워크인(golfCourseId·players) 또는 예약(reservationId). 참가자별 그린피 자동 부과, 예약 선결제는 PREPAID 수납으로 기록. 일 마감된 날이면 409
         */
        post: operations["checkIn"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/roles": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["list_2"];
        put?: never;
        post: operations["create_3"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/reservations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 예약 목록
         * @description 예약 앱 예약 포함. keyword: 예약번호·회원 이름·전화. from/to: 플레이 날짜(양 끝 포함)
         */
        get: operations["list_3"];
        put?: never;
        /**
         * 예약 등록(ERP)
         * @description PENDING 으로 생성, 티타임은 BOOKED. 예약자는 1번 플레이어로 자동 등록
         */
        post: operations["create_4"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/reservations/{id}/payments": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 현장 결제
         * @description 예약 총액을 PAID 로 기록(pg_provider=ERP). PENDING 이면 함께 확정
         */
        post: operations["pay_1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/reservations/{id}/no-show": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 노쇼
         * @description CONFIRMED → NO_SHOW (플레이 시작 시각 이후, 체크인하지 않은 예약)
         */
        post: operations["noShow"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/reservations/{id}/confirm": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 예약 확정
         * @description PENDING → CONFIRMED (결제 없이 확정)
         */
        post: operations["confirm"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/reservations/{id}/complete": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 플레이 완료
         * @description CONFIRMED → COMPLETED (플레이 시작 시각 이후)
         */
        post: operations["complete"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/reservations/{id}/cancel": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 예약 취소
         * @description ERP 결제는 REFUNDED 로 환불, 티타임은 OPEN. 온라인 결제·PAYING·REFUND_PENDING 은 예약 앱에서 처리(409)
         */
        post: operations["cancel_2"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/rentals": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 렌탈 목록
         * @description from/to: 접수일. keyword: 대여자 이름·전화번호·렌탈 번호. overdue=true: 대여 중이면서 반납 기한이 지난 것
         */
        get: operations["list_4"];
        put?: never;
        /**
         * 렌탈 접수
         * @description RESERVED 로 만든다. 요금·보증금 생략 시 품목 마스터 값 복사. 재고는 출고 때 확인
         */
        post: operations["create_5"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/rentals/{id}/return": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 반납(전체·부분)
         * @description 품목별 returnedQuantity(정상→가용), damagedQuantity(파손→정비 중), lostQuantity(분실→총 수량 차감), damageFee(추가 변상금)
         */
        post: operations["returnItems"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/rentals/{id}/payments": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 결제·환불 기록
         * @description RENTAL_FEE, DEPOSIT, DAMAGE_FEE, REFUND(보증금 반환 등). 한도 초과 시 409
         */
        post: operations["addPayment_1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/rentals/{id}/payments/{paymentId}/cancel": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 결제 취소 */
        post: operations["cancelPayment_1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/rentals/{id}/issue": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 출고
         * @description RESERVED → RENTED, 가용 → 대여 중. dueAt 생략 시 오늘 + (최대 대여 일수 - 1)일 23:59:59
         */
        post: operations["issue"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/rentals/{id}/extend": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 반납 기한 연장
         * @description addRentalDays 를 주면 미반납 품목 대여 일수 증가·대여료 재계산
         */
        post: operations["extend"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/rentals/{id}/cancel": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 렌탈 취소
         * @description 출고 전(RESERVED)만 가능. 받은 돈은 REFUND 결제로 돌려준다
         */
        post: operations["cancel_3"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/rentals/mark-overdue": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 연체 표시
         * @description 반납 기한이 지난 RENTED·PARTIALLY_RETURNED → OVERDUE. golfCourseId 생략 시 전체
         */
        post: operations["markOverdue"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/rental-equipment": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 렌탈 품목 목록
         * @description keyword: 코드·이름·브랜드·모델명
         */
        get: operations["list_5"];
        put?: never;
        /**
         * 렌탈 품목 등록
         * @description equipment_code 중복이면 409
         */
        post: operations["create_6"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/rental-equipment/{id}/stocks/{golfCourseId}/transactions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 재고 처리
         * @description STOCK_IN(총·가용+), MAINTENANCE_OUT(가용→정비), MAINTENANCE_IN(정비→가용), LOSS(lossFrom=AVAILABLE|MAINTENANCE 에서 차감, 총-), ADJUSTMENT(targetAvailable 로 가용 맞춤, 차이만큼 총 증감). 수량이 모자라면 409
         */
        post: operations["transact"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/purchase-orders": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 발주 목록
         * @description keyword: 발주번호·거래처, from/to: 발주일(양 끝 포함)
         */
        get: operations["list_6"];
        put?: never;
        /**
         * 발주서 작성
         * @description DRAFT 로 만든다. total_amount = Σ 발주 수량 × 단가
         */
        post: operations["create_7"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/purchase-orders/{id}/receive": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 입고
         * @description 줄마다 입고 수량(남은 발주 수량 이하)을 받아 RECEIPT 수불을 발주 단가로 만든다. 전량 입고 시 RECEIVED, 아니면 PARTIAL
         */
        post: operations["receive"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/purchase-orders/{id}/order": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 발주
         * @description DRAFT → ORDERED, 발주일을 오늘로 기록
         */
        post: operations["order"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/purchase-orders/{id}/cancel": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 발주 취소
         * @description DRAFT·ORDERED 이고 입고가 없을 때만
         */
        post: operations["cancel_4"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/promotions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 프로모션 목록
         * @description keyword: 코드·이름, current=true: 지금 사용 가능(활성 + 기간 안)
         */
        get: operations["list_7"];
        put?: never;
        /**
         * 프로모션 등록
         * @description 코드는 대문자로 저장. PERCENT 는 100 이하, 기간 [startsAt, endsAt)
         */
        post: operations["create_8"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/promotions/{id}/redemptions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 프로모션 사용 이력 */
        get: operations["redemptions"];
        put?: never;
        /**
         * 프로모션 사용 등록
         * @description 회원 필수, 예약 선택. 활성·기간 안이어야 하고 같은 예약에는 한 번만. 할인액은 baseAmount 로 서버가 계산
         */
        post: operations["redeem"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/payrolls": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 급여 목록
         * @description period: 급여 월(yyyy-MM)
         */
        get: operations["payrollList"];
        put?: never;
        /**
         * 급여 등록
         * @description payPeriod 는 해당 월 1일로 저장. 같은 직원·같은 월이 이미 있으면 409
         */
        post: operations["createPayroll"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/payrolls/{id}/pay": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 급여 지급
         * @description APPROVED → PAID
         */
        post: operations["payPayroll"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/payrolls/{id}/approve": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 급여 승인
         * @description DRAFT → APPROVED
         */
        post: operations["approvePayroll"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/payrolls/generate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 월 급여 일괄 생성
         * @description period(yyyy-MM) 급여가 없는 재직(ACTIVE) 직원 모두에게 DRAFT 생성. 기본급은 직전 급여의 기본급을 이어받고(없으면 0), 수당·공제는 0
         */
        post: operations["generatePayrolls"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/operating-expenses": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 운영비 목록
         * @description from/to: 지출일 범위(포함). category: 정확히 일치. keyword: 거래처·내용
         */
        get: operations["expenseList"];
        put?: never;
        /**
         * 운영비 등록
         * @description PENDING 으로 저장. 계정은 선택(활성 비용 계정)
         */
        post: operations["createExpense"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/operating-expenses/{id}/reject": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 운영비 반려
         * @description PENDING → REJECTED. 본인 등록 건은 ADMIN 만 가능(409)
         */
        post: operations["rejectExpense"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/operating-expenses/{id}/pay": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 운영비 지급
         * @description APPROVED → PAID. paymentMethod 를 비우면 등록 시 값 유지
         */
        post: operations["payExpense"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/operating-expenses/{id}/approve": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 운영비 승인
         * @description PENDING → APPROVED. 본인 등록 건은 ADMIN 만 가능(409)
         */
        post: operations["approveExpense"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/notifications": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 알림 목록
         * @description from/to: 예약 발송 시각 또는 발송 시각이 그 일자 범위 안(양 끝 포함)
         */
        get: operations["list_8"];
        put?: never;
        /**
         * 알림 등록
         * @description QUEUED 로 만든다. scheduledAt 을 비우면 즉시 발송 대상
         */
        post: operations["create_9"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/notifications/{id}/retry": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 재시도
         * @description FAILED → QUEUED. scheduledAt 을 비우면 즉시
         */
        post: operations["retry"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/notifications/{id}/mark-sent": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 발송 완료 기록(외부 발송기)
         * @description QUEUED → SENT, sent_at 기록
         */
        post: operations["markSent"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/notifications/{id}/mark-failed": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 발송 실패 기록(외부 발송기)
         * @description QUEUED → FAILED, 오류 메시지 필수
         */
        post: operations["markFailed"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/notifications/{id}/cancel": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 알림 취소
         * @description QUEUED 에서만
         */
        post: operations["cancel_5"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/members": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 회원 목록
         * @description keyword: 이름·회원번호·전화·이메일·로그인 ID. grade: 회원 등급(예: GENERAL)
         */
        get: operations["list_9"];
        put?: never;
        /**
         * 회원 등록(오프라인 회원)
         * @description 로그인 계정 없이 등록한다. memberNo 생략 시 MB-yyyyMMdd-{id} 자동 발급
         */
        post: operations["create_10"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/members/{id}/restrictions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 회원 예약 제한 목록 */
        get: operations["restrictions"];
        put?: never;
        /**
         * 예약 제한 등록
         * @description startsAt 생략 시 지금부터, endsAt 생략 시 무기한
         */
        post: operations["createRestriction"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/members/{id}/restrictions/{restrictionId}/end": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 예약 제한 종료
         * @description 진행 중이면 지금 종료, 시작 전이면 삭제. 이미 끝난 제한이면 409
         */
        post: operations["endRestriction"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/lodging-rooms": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 객실 목록
         * @description keyword: 객실 번호·이름. 타입 코드·객실 번호 순
         */
        get: operations["list_10"];
        put?: never;
        /**
         * 객실 등록
         * @description roomCode 는 객실 타입 안에서 유일. 처음 상태는 AVAILABLE
         */
        post: operations["create_11"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/lodging-rooms/{id}/cleaned": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 청소 완료
         * @description CLEANING → AVAILABLE. 퇴실 처리 시 객실은 자동으로 CLEANING 이 된다
         */
        post: operations["cleaned"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/lodging-room-types": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 객실 타입 목록
         * @description keyword: 타입 코드·이름. 전체 목록(페이지 없음)
         */
        get: operations["list_11"];
        put?: never;
        /**
         * 객실 타입 등록
         * @description roomTypeCode 는 골프장 안에서 유일, 대문자로 저장. 생략 시 정원 2명, 대실 3시간, 요금 0. 요금은 원 단위
         */
        post: operations["create_12"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/lodging-room-types/{id}/deactivate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 객실 타입 비활성화
         * @description 이 타입 객실에 입실 중이거나 예정된 예약이 있으면 409. 비활성 타입의 객실은 새 예약을 받지 않는다
         */
        post: operations["deactivate_4"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/lodging-room-types/{id}/activate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post: operations["activate"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/lodging-bookings": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 숙박 예약 목록
         * @description from/to: 예약 기간이 이 날짜 범위와 겹치는 것. keyword: 손님 이름·전화번호·예약 번호. 입실 예정 최근 순
         */
        get: operations["list_12"];
        put?: never;
        /**
         * 숙박 예약 등록
         * @description DAY_USE: date checkInTime 입실 → + dayUseHours(생략 시 객실 타입 값), 요금 = 대실 요금. OVERNIGHT: date 16:00 → 다음 날 11:00, 요금 = 1박 요금. nights(1~14)를 주면 박마다 예약 한 건씩 연속으로 만든다(DDL 상 한 건 = 1박). discountAmount 는 건마다 적용. 객실이 MAINTENANCE·CLOSED 이거나 타입이 비활성이면 409, 같은 객실의 PENDING·CONFIRMED·CHECKED_IN 예약과 겹치면 409. guestCount 는 정원 확인에만 쓰고 저장하지 않는다. memberId 가 있으면 비어 있는 이름·전화는 회원 정보로 채운다. tentative=true 면 PENDING
         */
        post: operations["create_13"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/lodging-bookings/{id}/no-show": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 노쇼
         * @description CONFIRMED 이고 입실 예정 시각이 지난 예약만
         */
        post: operations["noShow_1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/lodging-bookings/{id}/confirm": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 예약 확정
         * @description PENDING → CONFIRMED
         */
        post: operations["confirm_1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/lodging-bookings/{id}/check-out": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 퇴실
         * @description CHECKED_IN → CHECKED_OUT. 객실은 CLEANING 으로 바뀐다
         */
        post: operations["checkOut"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/lodging-bookings/{id}/check-in": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 입실
         * @description CONFIRMED → CHECKED_IN. 예약일부터 퇴실 예정 시각 전까지. 객실이 청소 중·보수·운영 중지이거나 이전 손님이 퇴실하지 않았으면 409
         */
        post: operations["checkIn_1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/lodging-bookings/{id}/cancel": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 예약 취소
         * @description PENDING·CONFIRMED 만. 환불은 수납 상태(REFUNDED)로 따로 기록
         */
        post: operations["cancel_6"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/journal-entries": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 전표 목록
         * @description from/to: 회계일 범위(포함). keyword: 전표 번호·적요. 줄 없이 차변·대변 합계만
         */
        get: operations["journalList"];
        put?: never;
        /**
         * 전표 작성
         * @description DRAFT 로 저장. 줄마다 차변·대변 중 한쪽만 금액 입력
         */
        post: operations["createJournal"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/journal-entries/{id}/void": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 전표 무효
         * @description POSTED → VOID (시산표에서 빠진다)
         */
        post: operations["voidJournal"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/journal-entries/{id}/post": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 전표 전기
         * @description DRAFT → POSTED. 두 줄 이상, 차변 합계 = 대변 합계 > 0, 모든 계정 활성
         */
        post: operations["postJournal"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/inventory-transactions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 재고 수불 목록
         * @description from/to: 발생 일자(양 끝 포함). adjustmentOnly=true: 실사 조정 거래만(ADJUSTMENT + memo 가 '[조정]' 으로 시작하는 ISSUE)
         */
        get: operations["transactions"];
        put?: never;
        /**
         * 재고 수불 등록
         * @description RECEIPT(입고, +), RETURN(영업장 반납, +), ISSUE(출고, −), ADJUSTMENT(실사 조정).
         *     ADJUSTMENT 는 direction 필수: INCREASE 는 ADJUSTMENT(+)로, DECREASE 는 ISSUE(−) + memo '[조정] ...' 로 저장된다.
         *     재고가 줄어드는 거래로 현재고가 음수가 되면 409. 등록한 수불은 수정·삭제할 수 없다(반대 거래로 정정).
         */
        post: operations["createTransaction"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/inventory-items": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 재고 품목 목록
         * @description keyword: 코드·이름. 현재고(currentStock)와 재주문 필요 여부(belowReorder) 포함
         */
        get: operations["items_1"];
        put?: never;
        post: operations["createItem_1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/golf-courses": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 골프장 목록
         * @description 건수가 적어 페이지 없이 전체를 돌려준다. keyword: 코드·이름
         */
        get: operations["list_13"];
        put?: never;
        post: operations["create_14"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/golf-courses/{id}/closures": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 휴장 목록
         * @description activeOnly=true 면 해제되지 않은 휴장만. 시작 시각 내림차순
         */
        get: operations["closures"];
        put?: never;
        /**
         * 휴장 등록
         * @description [closureStart, closureEnd). 활성 휴장과 겹치면 409. 응답의 activeReservationCount 는 구간에 걸린 활성 예약 수(자동 취소하지 않음)
         */
        post: operations["addClosure"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/files": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 파일 목록
         * @description uploadStatus 를 생략하면 DELETED 를 뺀 파일. from/to: 업로드 일자. keyword: 원본 파일명
         */
        get: operations["list_14"];
        put?: never;
        /**
         * 파일 업로드
         * @description multipart/form-data. files: 파일 1개 이상(최대 20개, 파일당 20MB). 허용 확장자: jpg, jpeg, png, gif, webp / pdf, doc, docx, xls, xlsx, ppt, pptx, hwp, hwpx, txt, csv / zip. category: 분류 직접 지정(선택, IMAGE 는 이미지 확장자만)
         */
        post: operations["upload"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/fee-policies": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 그린피 정책 목록
         * @description golfCourseId 지정 시 해당 골프장 정책 + 공통 정책. onDate: 그 날짜에 유효한 정책만. 건수가 적어 페이지 없음
         */
        get: operations["list_15"];
        put?: never;
        post: operations["create_15"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/facility-units": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 공간 목록
         * @description type: 시설 유형. status: AVAILABLE, MAINTENANCE, CLOSED. facilityRoomTypeId: 공간 종류. keyword: 공간 코드·이름
         */
        get: operations["units"];
        put?: never;
        /**
         * 공간 등록
         * @description facilityRoomTypeId 는 같은 시설의 공간 종류(다른 시설 400, 없음 404, 사용 중지 409). 공간 코드는 시설 안에서 유일(중복 409). capacity 생략 시 공간 종류의 기본 수용 인원. 요금은 공간 종류의 시간당 기본요금을 쓴다
         */
        post: operations["createUnit"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/facility-room-types": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 공간 종류 목록
         * @description facilityId·active·golfCourseId 로 거른다. 시설·종류 코드 순, 페이지 없음. unitCount: 이 종류의 공간 수
         */
        get: operations["list_16"];
        put?: never;
        /**
         * 공간 종류 등록
         * @description roomTypeCode 는 시설 안에서 유일(대문자로 저장, 중복 409). defaultCapacity 생략 시 1. hourlyBaseRate 는 원 단위 정수(소수 불가, 예: 50000)여야 하며 아니면 400. 예약 금액 = 시간당 요금 × 이용 시간(15분 단위, 예: 1.25시간). active 생략 시 사용 중
         */
        post: operations["create_16"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/facility-bookings": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 시설 예약 목록
         * @description from/to: 예약 기간이 이 날짜 범위와 겹치는 것. facilityRoomTypeId: 공간의 현재 종류. keyword: 손님 이름·전화번호·예약 번호. 최근 시작 순
         */
        get: operations["list_17"];
        put?: never;
        /**
         * 시설 예약 등록
         * @description startAt/endAt 은 15분 단위(분 0·15·30·45, 초 0, 예: 2026-11-26T14:15:00)여야 하며 아니면 400. 최대 90일. 기간은 [startAt, endAt). 시설 활성·공간 종류 사용 중·공간 AVAILABLE 이어야 하며(아니면 409), guestCount ≤ 수용 인원, 같은 공간의 PENDING·CONFIRMED·CHECKED_IN 예약과 겹치면 409. memberId 가 있으면 guestName·guestPhone 생략 시 회원 정보 사용. tentative=true 면 PENDING(가예약), 아니면 CONFIRMED. 금액은 서버가 계산한다: bookingHours = 이용 분 / 60(예: 1시간 15분 → 1.25), hourlyRate = 예약 등록 시점 공간 종류의 시간당 기본요금 스냅샷(원 단위 정수), baseAmount = hourlyRate × bookingHours (반올림 없음), discountAmount(생략 시 0, 소수 둘째 자리까지) ≤ baseAmount, totalAmount = baseAmount − discountAmount. 요금 조정은 discountAmount 로만 한다. 번호: FB-yyyyMMdd-000123
         */
        post: operations["create_17"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/facility-bookings/{id}/no-show": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 노쇼 처리
         * @description CONFIRMED 이고 예약 시작 시각이 지난 경우만
         */
        post: operations["noShow_2"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/facility-bookings/{id}/confirm": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 예약 확정
         * @description PENDING → CONFIRMED
         */
        post: operations["confirm_2"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/facility-bookings/{id}/check-out": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 퇴실(체크아웃)
         * @description CHECKED_IN → CHECKED_OUT
         */
        post: operations["checkOut_1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/facility-bookings/{id}/check-in": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 입실(체크인)
         * @description CONFIRMED → CHECKED_IN. 예약 시작일 전이나 예약 기간이 끝난 뒤에는 409
         */
        post: operations["checkIn_2"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/facility-bookings/{id}/cancel": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 예약 취소
         * @description PENDING·CONFIRMED 만. 수납 상태는 바뀌지 않으므로 환불했으면 수납 상태를 REFUNDED 로 기록
         */
        post: operations["cancel_7"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/facilities": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 시설 목록
         * @description type: MEETING_ROOM, BANQUET_HALL. keyword: 시설 코드·이름. roomTypeCount·unitCount: 소속 공간 종류·공간 수
         */
        get: operations["list_18"];
        put?: never;
        /**
         * 시설 등록
         * @description type: MEETING_ROOM, BANQUET_HALL. 시설 코드는 골프장 안에서 유일(중복 409). active 생략 시 운영 중
         */
        post: operations["create_18"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/facilities/{id}/deactivate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 시설 비활성화
         * @description 소속 공간에 끝나지 않은 예약(입실 전이면서 종료 전, 또는 입실 중)이 있으면 409. 비활성 시설의 공간은 새 예약을 받지 않는다
         */
        post: operations["deactivate_5"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/facilities/{id}/activate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 시설 운영 재개 */
        post: operations["activate_1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/equipment": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 장비 목록
         * @description type: 장비 분류(정확히 일치), keyword: 코드·이름·시리얼 번호·위치
         */
        get: operations["list_19"];
        put?: never;
        /**
         * 장비 등록
         * @description 장비 코드 중복이면 409. golfCourseId 를 비우면 공용 장비
         */
        post: operations["create_19"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/equipment/{id}/maintenances": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 장비별 정비 이력 */
        get: operations["maintenancesOf"];
        put?: never;
        /**
         * 정비 등록
         * @description 장비가 MAINTENANCE 로 바뀐다. 폐기·사용 중·렌탈 중 장비는 409
         */
        post: operations["createMaintenance"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/equipment/maintenances/{maintenanceId}/start": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 정비 시작
         * @description OPEN → IN_PROGRESS
         */
        post: operations["startMaintenance"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/equipment/maintenances/{maintenanceId}/complete": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 정비 완료
         * @description 비용·업체 기록. 장비의 끝나지 않은 정비가 더 없으면 장비가 AVAILABLE 로 돌아온다
         */
        post: operations["completeMaintenance"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/equipment/maintenances/{maintenanceId}/cancel": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 정비 취소
         * @description 장비의 끝나지 않은 정비가 더 없으면 장비가 AVAILABLE 로 돌아온다
         */
        post: operations["cancelMaintenance"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/daily-settlements/{id}/reopen": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 마감 해제
         * @description OPEN 으로 돌리고 다시 계산한다
         */
        post: operations["reopen_1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/daily-settlements/{id}/close": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 마감
         * @description 다시 계산한 값을 스냅샷으로 남긴다. 체크인·플레이 중인 라운드가 있으면 409. 마감 뒤에는 그날 라운드의 요금·수납을 바꿀 수 없다
         */
        post: operations["close_1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/daily-settlements/calculate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 일 마감 계산
         * @description 골프장·영업일의 정산을 만들거나(없으면) 다시 계산한다. 마감(CLOSED) 상태면 409
         */
        post: operations["calculate_1"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/courses": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 코스 목록
         * @description 골프장 안의 9홀 단위 코스(OUT, IN ...). 표시 순서순, 페이지 없음. 파 합계 포함
         */
        get: operations["list_20"];
        put?: never;
        /**
         * 코스 등록
         * @description courseCode 는 대문자로 저장되며 티타임의 course 값으로 쓰인다
         */
        post: operations["create_20"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/carts": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 카트 목록
         * @description available=true: ACTIVE 이고 지금 배정되지 않은 카트
         */
        get: operations["carts"];
        put?: never;
        post: operations["createCart"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/caddies": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 캐디 목록
         * @description available=true: 근무 중이고 지금 배정되지 않은 캐디(배정 후보). keyword: 이름·번호
         */
        get: operations["caddies"];
        put?: never;
        post: operations["createCaddie"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/boards": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 게시글 목록
         * @description 정렬: 상단 고정 → displayOrder → 최신순. keyword: 제목·내용, from/to: 등록일, includeDeleted=true 면 삭제된 글 포함
         */
        get: operations["list_21"];
        put?: never;
        /**
         * 게시글 등록
         * @description NOTICE/EVENT/FAQ: 직원 작성(FAQ 는 answerContent 로 답변까지 등록 가능). INQUIRY: 고객 문의 대리 등록 — memberId 또는 guestName(+연락처) 필요, 항상 비공개(PRIVATE). postStatus: DRAFT 또는 PUBLISHED(기본). files: 업로드한 파일 첨부(선택)
         */
        post: operations["create_21"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/boards/{id}/answer": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 답변 등록·수정
         * @description FAQ·INQUIRY 만. answer_status ANSWERED, 문의는 inquiry_status ANSWERED. 이미 답변이 있으면 수정. 종료(CLOSED)된 문의는 409
         */
        post: operations["answer"];
        /**
         * 답변 삭제
         * @description 답변 대기(WAITING)로 되돌림. 문의는 처리 중(IN_PROGRESS)
         */
        delete: operations["deleteAnswer"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/auth/refresh": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 토큰 재발급
         * @description refreshToken 으로 새 토큰 쌍을 받는다.
         */
        post: operations["refresh"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/auth/password": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 내 비밀번호 변경 */
        post: operations["changePassword"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/auth/login": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 로그인
         * @description accessToken(기본 2시간)과 refreshToken(기본 14일)을 발급한다.
         */
        post: operations["login"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin-users": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 직원 계정 목록
         * @description keyword: 아이디·이름 부분 일치
         */
        get: operations["list_22"];
        put?: never;
        post: operations["create_22"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/admin-users/{id}/reset-password": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** 비밀번호 초기화(관리자) */
        post: operations["resetPassword"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/accounts": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 계정과목 목록
         * @description 코드순 전체. keyword: 코드·이름
         */
        get: operations["accountList"];
        put?: never;
        /**
         * 계정과목 등록
         * @description 코드 중복이면 409. 상위 계정은 활성이고 같은 유형이어야 한다
         */
        post: operations["createAccount"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/accounts/{id}/deactivate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 계정과목 비활성화
         * @description 활성 하위 계정이 있으면 409
         */
        post: operations["deactivateAccount"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/accounts/{id}/activate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /**
         * 계정과목 활성화
         * @description 상위 계정이 비활성이면 409
         */
        post: operations["activateAccount"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/tenant-stores/{storeId}/menu-items/{id}/availability": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /**
         * 메뉴 판매 가능/품절
         * @description available=false 품절(판매 중지). 메뉴는 주문이 참조하므로 삭제하지 않는다
         */
        patch: operations["changeAvailability"];
        trace?: never;
    };
    "/api/tenant-stores/{storeId}/menu-categories/{id}/active": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /**
         * 메뉴 분류 사용/사용 중지
         * @description 사용 중지한 분류의 메뉴는 주문 화면 메뉴판에서 빠진다
         */
        patch: operations["changeCategoryActive"];
        trace?: never;
    };
    "/api/tenant-stores/{id}/status": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /**
         * 입점 매장 상태 변경
         * @description ACTIVE, INACTIVE, SUSPENDED, CLOSED. CLOSED 는 최종 상태(이후 변경 409)
         */
        patch: operations["changeStoreStatus"];
        trace?: never;
    };
    "/api/tee-times/{id}/status": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /**
         * 티타임 상태 변경
         * @description OPEN, BLOCKED, CLOSED (BOOKED 는 예약으로만). 활성 예약이 있으면 409
         */
        patch: operations["changeStatus"];
        trace?: never;
    };
    "/api/store-orders/{id}/status": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /**
         * 주문 상태 변경
         * @description 다음 단계로만: PLACED → ACCEPTED → PREPARING → READY → COMPLETED. 취소는 cancel API
         */
        patch: operations["changeStatus_1"];
        trace?: never;
    };
    "/api/store-orders/{id}/items/{itemId}/status": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /**
         * 주문 항목 상태 변경
         * @description ORDERED → PREPARING → READY → SERVED (앞으로만). 완료·취소 주문은 불가
         */
        patch: operations["changeItemStatus"];
        trace?: never;
    };
    "/api/store-brands/{id}/active": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /**
         * 입점 브랜드 사용/사용 중지
         * @description 영업 중(ACTIVE) 매장이 있으면 사용 중지 불가(409)
         */
        patch: operations["changeBrandActive"];
        trace?: never;
    };
    "/api/staff/{id}/status": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /**
         * 직원 재직 상태 변경
         * @description ACTIVE, ON_LEAVE, RESIGNED. 오늘 이후 예정 근무가 남아 있으면 퇴직 처리 불가(409)
         */
        patch: operations["changeStaffStatus"];
        trace?: never;
    };
    "/api/reservations/{id}/memo": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch: operations["memo"];
        trace?: never;
    };
    "/api/rentals/{id}/items/{itemId}/fees": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /**
         * 품목 요금 정정
         * @description 일 대여료·대여 일수·파손료(누적값 대체)
         */
        patch: operations["changeItemFees"];
        trace?: never;
    };
    "/api/rental-equipment/{id}/status": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /**
         * 활성·대여 가능 여부 변경
         * @description active=false 면 rentable 도 false
         */
        patch: operations["changeFlags"];
        trace?: never;
    };
    "/api/promotions/{id}/active": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch: operations["changeActive"];
        trace?: never;
    };
    "/api/members/{id}/status": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /**
         * 회원 상태 변경
         * @description ACTIVE, SUSPENDED, WITHDRAWN (삭제 대신 사용)
         */
        patch: operations["changeStatus_2"];
        trace?: never;
    };
    "/api/lodging-rooms/{id}/status": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /**
         * 객실 상태 변경
         * @description AVAILABLE, CLEANING, MAINTENANCE, CLOSED. MAINTENANCE·CLOSED 는 입실 중인 예약이 있으면 409. 응답의 upcomingBookingCount 로 남은 예약 수를 알려 준다
         */
        patch: operations["changeStatus_3"];
        trace?: never;
    };
    "/api/lodging-bookings/{id}/payment-status": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /**
         * 수납 상태 변경
         * @description UNPAID, PARTIAL, PAID, REFUNDED. REFUNDED 는 PARTIAL·PAID 에서만
         */
        patch: operations["changePaymentStatus"];
        trace?: never;
    };
    "/api/inventory-items/{id}/active": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch: operations["changeItemActive"];
        trace?: never;
    };
    "/api/golf-courses/{id}/status": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /**
         * 골프장 운영 상태 변경
         * @description status: OPEN/CLOSED, active=false 면 비활성(미사용)
         */
        patch: operations["changeStatus_4"];
        trace?: never;
    };
    "/api/facility-units/{id}/status": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /**
         * 공간 운영 상태 변경
         * @description AVAILABLE, MAINTENANCE, CLOSED. 입실 중(CHECKED_IN) 예약이 있으면 MAINTENANCE·CLOSED 로 바꿀 수 없다(409). 입실 전 예약은 취소되지 않고 upcomingBookingCount·warning 으로 알려 준다
         */
        patch: operations["changeUnitStatus"];
        trace?: never;
    };
    "/api/facility-room-types/{id}/active": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /**
         * 공간 종류 사용·중지
         * @description active=false 는 이 종류의 공간에 끝나지 않은 예약(입실 전이면서 종료 전, 또는 입실 중)이 있으면 409. 사용 중지된 종류로는 새 공간 등록·새 예약을 받지 않는다
         */
        patch: operations["changeActive_1"];
        trace?: never;
    };
    "/api/facility-bookings/{id}/payment-status": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /**
         * 수납 상태 변경
         * @description UNPAID, PARTIAL, PAID, REFUNDED. 결제 테이블이 없어 직원이 수납 결과를 기록한다. REFUNDED 는 PARTIAL·PAID 에서만
         */
        patch: operations["changePaymentStatus_1"];
        trace?: never;
    };
    "/api/equipment/{id}/status": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /**
         * 장비 상태 변경
         * @description AVAILABLE, IN_USE, MAINTENANCE, RETIRED. RETIRED 는 되돌릴 수 없음. 끝나지 않은 정비가 있으면 MAINTENANCE 외로 변경 불가, 렌탈 중이면 정비·폐기 불가
         */
        patch: operations["changeStatus_5"];
        trace?: never;
    };
    "/api/courses/{id}/status": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /**
         * 코스 상태 변경
         * @description OPEN, MAINTENANCE, CLOSED. active 를 주면 활성 여부도 바꾼다
         */
        patch: operations["changeStatus_6"];
        trace?: never;
    };
    "/api/carts/{id}/status": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /**
         * 카트 상태 변경
         * @description ACTIVE, MAINTENANCE, RETIRED. MAINTENANCE→ACTIVE 시 마지막 정비 시각 기록
         */
        patch: operations["changeCartStatus"];
        trace?: never;
    };
    "/api/caddies/{id}/status": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /**
         * 캐디 근무 상태 변경
         * @description ACTIVE, ON_LEAVE, RETIRED. 배정 중이면 409
         */
        patch: operations["changeCaddieStatus"];
        trace?: never;
    };
    "/api/boards/{id}/status": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /**
         * 게시 상태 변경
         * @description DRAFT, PUBLISHED, HIDDEN, CLOSED (고객 문의는 DRAFT 불가)
         */
        patch: operations["changeStatus_7"];
        trace?: never;
    };
    "/api/boards/{id}/inquiry-status": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /**
         * 문의 처리 상태 변경
         * @description INQUIRY 만. RECEIVED → IN_PROGRESS/ANSWERED/CLOSED, IN_PROGRESS → ANSWERED/CLOSED, ANSWERED → IN_PROGRESS/CLOSED, CLOSED → IN_PROGRESS/ANSWERED. ANSWERED 는 답변이 있어야 한다
         */
        patch: operations["changeInquiryStatus"];
        trace?: never;
    };
    "/api/admin-users/{id}/active": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /**
         * 계정 활성/비활성
         * @description 비활성 계정은 즉시 모든 API 호출이 거부된다.
         */
        patch: operations["changeActive_2"];
        trace?: never;
    };
    "/api/tenant-stores/{storeId}/menu": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 주문 화면 메뉴판
         * @description 사용 중인 분류별 판매 가능 메뉴. 분류 없는 메뉴는 맨 뒤 묶음(categoryId=null)
         */
        get: operations["menuBoard"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/tenant-stores/lease-expiring": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 임대 만료 예정 매장
         * @description 임대 종료일이 오늘~오늘+days 인 매장(폐점 제외), 종료일 빠른 순
         */
        get: operations["leaseExpiring"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/store-orders/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 매장 주문 상세
         * @description 항목 포함(취소된 항목도 CANCELLED 로 포함)
         */
        get: operations["get_19"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/store-orders/summary": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 매장 매출 요약
         * @description 매장별·날짜별. from/to 생략 시 오늘, 최대 366일. 주문 수는 접수일, 결제·환불 금액은 결제일(paid_at) 기준. paidTotal: 현재 결제 상태 주문 합계(순매출)
         */
        get: operations["summary"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/settlements": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 일별 정산 목록
         * @description month=yyyy-MM 또는 from/to(양 끝 포함, 최대 1년). 생략 시 이번 달
         */
        get: operations["list_23"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/settlements/{date}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["get_20"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/rounds": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 라운드 목록
         * @description date: 플레이 날짜, keyword: 참가자 이름 또는 라운드 번호
         */
        get: operations["list_24"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/rounds/{roundId}/bill": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 계산서
         * @description 요금·수납 목록, 참가자별·팀 공통 합계, 잔액(요금 - 수납)
         */
        get: operations["bill"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/rounds/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 라운드 상세
         * @description 참가자, 코스 사용 구간, 배정 이력(현재·과거), 요금·수납 합계
         */
        get: operations["get_21"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/rounds/{id}/scorecard": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 스코어카드
         * @description 코스 구간별 홀 정보와 참가자별 홀 스코어·합계
         */
        get: operations["scorecard"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/rounds/{id}/events": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 라운드 이용 내역(타임라인) */
        get: operations["events"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/rounds/board": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 라운드 현황판
         * @description 그날(기본 오늘) 골프장의 취소되지 않은 라운드. 현재 코스·경과 시간·배정 중인 캐디/카트
         */
        get: operations["board_1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/reservations/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 예약 상세
         * @description 플레이어, 결제, 변경 이력, 체크인한 라운드 포함
         */
        get: operations["detail"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/rentals/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 렌탈 상세
         * @description 품목·결제·이력·수납 현황 포함
         */
        get: operations["get_22"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/rental-equipment/{id}/stocks": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 품목의 골프장별 재고 */
        get: operations["equipmentStocks"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/rental-equipment/stocks": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 골프장 재고 현황
         * @description 품목별 총·가용·대여 중·정비 중 수량. 입고 전 활성 품목은 0 으로 표시
         */
        get: operations["courseStocks"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/rental-equipment/stock-transactions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 재고 변동 기록
         * @description from/to: 발생일. referenceType=EQUIPMENT_RENTAL 이면 렌탈 출고·반납분
         */
        get: operations["transactions_1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/promotions/validate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 코드 검증·할인액 계산
         * @description AMOUNT: min(할인값, amount), PERCENT: amount × 할인율 원 단위 절사. 쓸 수 없는 코드면 valid=false 와 사유(200)
         */
        get: operations["validate"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/permissions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 권한 목록
         * @description 모듈마다 _READ(조회), _WRITE(등록·수정·처리) 두 가지
         */
        get: operations["permissions"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/payments": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 결제 내역 목록
         * @description 예약 앱 온라인 결제 포함. from/to: 결제 요청일(양 끝 포함). pgProvider=ERP 면 현장 결제만
         */
        get: operations["list_25"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/payments/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["get_23"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/notifications/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["get_24"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/notifications/queue": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 발송 대기열
         * @description 외부 발송기용. QUEUED 이면서 예약 시각이 없거나 지난 알림(등록 순, 최대 limit 건, limit 1~500)
         */
        get: operations["queue"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/members/{id}/reservations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 회원 예약 내역
         * @description 예약 앱에서 만든 예약 포함, 플레이 일시 최근 순
         */
        get: operations["reservations"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/lodging-rooms/availability": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 예약 가능 객실
         * @description OVERNIGHT: date 16:00 입실 → 다음 날 11:00 퇴실(nights 박 모두 비어 있어야 함). DAY_USE: date checkInTime 입실 → + dayUseHours(생략 시 객실 타입의 대실 시간). 타입이 활성이고 객실이 AVAILABLE·CLEANING 이며 정원 ≥ guestCount, 겹치는 예약(PENDING·CONFIRMED·CHECKED_IN)이 없는 객실과 할인 전 금액(요금 × 박 수). golfCourseId 또는 roomTypeId 필수
         */
        get: operations["availability"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/lodging-bookings/calendar": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 숙박 예약 달력
         * @description 객실별 예약(취소·노쇼 제외). golfCourseId 또는 roomTypeId 필수, from~to(포함) 최대 62일
         */
        get: operations["calendar"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/journal-entries/trial-balance": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 시산표
         * @description 전기(POSTED) 전표만 계정별 차변·대변 합계와 잔액. 모든 조건 선택
         */
        get: operations["trialBalance"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/inventory-transactions/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["transaction"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/inventory-items/low-stock": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 재주문 필요 품목
         * @description 사용 중이고 재주문 기준(>0)이 있으며 현재고가 기준 이하인 품목
         */
        get: operations["lowStock"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/files/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["get_25"];
        put?: never;
        post?: never;
        /**
         * 파일 삭제
         * @description 삭제 표시만 한다(실제 파일은 정리 배치가 지움). 올린 사람이나 ADMIN 만 가능, 게시글에 첨부돼 있으면 409
         */
        delete: operations["delete_5"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/files/{id}/download": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 파일 내려받기
         * @description inline=true 이고 이미지면 브라우저에서 바로 표시, 그 밖에는 첨부 파일로 내려받는다. 삭제됐거나 저장소에 파일이 없으면 404
         */
        get: operations["download"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/fee-policies/quote": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 그린피 조회
         * @description 골프장·날짜·시각에 적용되는 1인 요금. 우선순위: 특정 골프장 > 공통, 요일 지정 > 미지정, 평일/주말 지정 > 미지정, 시간대 지정 > 미지정, 최근 시작일 > 최근 등록. 정책이 없으면 policyId=null
         */
        get: operations["quote"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/facility-units/availability": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 예약 가능 공간 조회
         * @description from/to 는 15분 단위(분 0·15·30·45, 초 0, 예: 2026-11-26T14:15:00), 아니면 400. 최대 90일. 시설 활성·공간 종류 사용 중·공간 AVAILABLE, 수용 인원 ≥ guestCount(기본 1)이고 [from, to) 와 겹치는 PENDING·CONFIRMED·CHECKED_IN 예약이 없는 공간. hourlyRate: 공간 종류의 시간당 기본요금(원 단위 정수), bookingHours: 이용 시간(예: 1.25), estimatedBaseAmount = hourlyRate × bookingHours
         */
        get: operations["availability_1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/facility-bookings/calendar": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 시설 예약 달력
         * @description 시설 한 곳의 공간별 점유 예약(PENDING·CONFIRMED·CHECKED_IN). from~to(포함) 최대 62일
         */
        get: operations["calendar_1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/facilities/{id}/units": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 시설의 공간 목록
         * @description 공간 코드 순, 페이지 없음
         */
        get: operations["unitsOf"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/facilities/{id}/room-types": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 시설의 공간 종류 목록
         * @description 종류 코드 순. 시설이 없으면 404
         */
        get: operations["ofFacility"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/equipment/maintenances": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 정비 목록(전체)
         * @description from/to: 접수일 범위(포함)
         */
        get: operations["maintenanceList"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/dashboard/summary": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 운영 현황 요약
         * @description date 생략 시 오늘. 그날 예약(상태별)·티타임 점유·라운드·매출 + 최근 예약
         */
        get: operations["summary_1"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/dashboard/recent-reservations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 최근 예약
         * @description 등록 순 최근 예약(limit 1~50)
         */
        get: operations["recent"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/daily-settlements": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 일 마감 목록
         * @description from~to: 영업일 범위
         */
        get: operations["list_26"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/daily-settlements/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 일 마감 상세
         * @description 요금 종류별·수납 수단별 항목 포함
         */
        get: operations["get_26"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/daily-settlements/preview": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 일 마감 미리보기
         * @description 저장하지 않고 지금 기준으로 집계한다
         */
        get: operations["preview"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/boards/inquiries/summary": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 고객 문의 현황
         * @description 삭제되지 않은 문의의 처리 상태별 건수(대시보드용)
         */
        get: operations["inquirySummary"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/auth/me": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** 내 정보와 권한 */
        get: operations["me"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/audit-logs": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 감사 로그 목록
         * @description entityType: 테이블 이름(예: reservation), actor: 직원 아이디 부분 일치, from/to: 기록일(양 끝 포함)
         */
        get: operations["list_27"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/audit-logs/{id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get: operations["get_27"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/accounts/tree": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /**
         * 계정과목 트리
         * @description activeOnly=true 면 비활성 계정(과 그 하위)을 뺀다
         */
        get: operations["accountTree"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/golf-courses/{id}/closures/{closureId}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /**
         * 휴장 해제
         * @description is_active=false 로 바꾸고 행은 이력으로 남긴다
         */
        delete: operations["deactivateClosure"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        StoreMenuItemUpdateRequest: {
            /** Format: int64 */
            categoryId?: number;
            menuName: string;
            description?: string;
            salePrice: number;
            /** Format: int64 */
            menuImageFileId?: number;
            /** Format: int32 */
            displayOrder?: number;
        };
        StoreMenuItemResponse: {
            /** Format: int64 */
            id?: number;
            /** Format: int64 */
            storeId?: number;
            /** Format: int64 */
            categoryId?: number;
            categoryName?: string;
            menuCode?: string;
            menuName?: string;
            description?: string;
            salePrice?: number;
            /** Format: int64 */
            menuImageFileId?: number;
            available?: boolean;
            /** Format: int32 */
            displayOrder?: number;
            /** Format: int64 */
            createdBy?: number;
            /** Format: int64 */
            updatedBy?: number;
            /** Format: date-time */
            createdAt?: string;
            /** Format: date-time */
            updatedAt?: string;
        };
        StoreMenuCategoryRequest: {
            categoryName: string;
            /** Format: int32 */
            displayOrder?: number;
        };
        StoreMenuCategoryResponse: {
            /** Format: int64 */
            id?: number;
            /** Format: int64 */
            storeId?: number;
            categoryName?: string;
            /** Format: int32 */
            displayOrder?: number;
            active?: boolean;
            /** Format: int64 */
            itemCount?: number;
            /** Format: int64 */
            createdBy?: number;
            /** Format: int64 */
            updatedBy?: number;
            /** Format: date-time */
            createdAt?: string;
            /** Format: date-time */
            updatedAt?: string;
        };
        StoreTenantStoreUpdateRequest: {
            /** Format: int64 */
            storeBrandId?: number;
            storeName: string;
            /** @enum {string} */
            storeType: "RESTAURANT" | "CAFE";
            location?: string;
            /** Format: date */
            leaseStartDate?: string;
            /** Format: date */
            leaseEndDate?: string;
            monthlyRent?: number;
            externalTenant: boolean;
            managerName?: string;
            managerPhone?: string;
            memo?: string;
        };
        StoreTenantStoreResponse: {
            /** Format: int64 */
            id?: number;
            /** Format: int64 */
            golfCourseId?: number;
            golfCourseName?: string;
            /** Format: int64 */
            storeBrandId?: number;
            storeBrandName?: string;
            storeCode?: string;
            storeName?: string;
            /** @enum {string} */
            storeType?: "RESTAURANT" | "CAFE";
            location?: string;
            /** Format: date */
            leaseStartDate?: string;
            /** Format: date */
            leaseEndDate?: string;
            /** Format: int64 */
            leaseDaysRemaining?: number;
            monthlyRent?: number;
            /** @enum {string} */
            status?: "ACTIVE" | "INACTIVE" | "SUSPENDED" | "CLOSED";
            externalTenant?: boolean;
            managerName?: string;
            managerPhone?: string;
            memo?: string;
            /** Format: int64 */
            createdBy?: number;
            /** Format: int64 */
            updatedBy?: number;
            /** Format: date-time */
            createdAt?: string;
            /** Format: date-time */
            updatedAt?: string;
        };
        TeeTimeUpdateRequest: {
            holeType: string;
            /** Format: int32 */
            capacity: number;
            greenFee?: number;
        };
        TeeTimeReservationSummary: {
            /** Format: int64 */
            reservationId?: number;
            reservationNo?: string;
            status?: string;
            /** Format: int32 */
            playerCount?: number;
            /** Format: int64 */
            memberId?: number;
            memberName?: string;
            memberPhone?: string;
        };
        TeeTimeResponse: {
            /** Format: int64 */
            id?: number;
            /** Format: int64 */
            golfCourseId?: number;
            golfCourseName?: string;
            course?: string;
            /** Format: date */
            playDate?: string;
            startTime?: string;
            holeType?: string;
            /** Format: int32 */
            capacity?: number;
            greenFee?: number;
            /** @enum {string} */
            status?: "OPEN" | "BOOKED" | "BLOCKED" | "CLOSED";
            /** Format: int64 */
            version?: number;
            reservation?: components["schemas"]["TeeTimeReservationSummary"];
        };
        StoreBrandUpdateRequest: {
            brandName: string;
            businessName?: string;
            businessRegistrationNo?: string;
            contactName?: string;
            contactPhone?: string;
            /** Format: email */
            contactEmail?: string;
        };
        StoreBrandResponse: {
            /** Format: int64 */
            id?: number;
            brandCode?: string;
            brandName?: string;
            businessName?: string;
            businessRegistrationNo?: string;
            contactName?: string;
            contactPhone?: string;
            contactEmail?: string;
            active?: boolean;
            storeCounts?: {
                [key: string]: number;
            };
            /** Format: int64 */
            totalStores?: number;
            /** Format: int64 */
            createdBy?: number;
            /** Format: int64 */
            updatedBy?: number;
            /** Format: date-time */
            createdAt?: string;
            /** Format: date-time */
            updatedAt?: string;
        };
        HrStaffRequest: {
            staffNo: string;
            name: string;
            /** Format: int64 */
            adminUserId?: number;
            department?: string;
            positionName?: string;
            phone?: string;
            /** Format: email */
            email?: string;
            /** Format: date */
            hireDate?: string;
        };
        HrStaffResponse: {
            /** Format: int64 */
            id?: number;
            staffNo?: string;
            name?: string;
            /** Format: int64 */
            adminUserId?: number;
            department?: string;
            positionName?: string;
            phone?: string;
            email?: string;
            /** Format: date */
            hireDate?: string;
            /** @enum {string} */
            status?: "ACTIVE" | "ON_LEAVE" | "RESIGNED";
            /** Format: date-time */
            createdAt?: string;
            /** Format: date-time */
            updatedAt?: string;
        };
        HrShiftUpdateRequest: {
            /** Format: date */
            workDate: string;
            scheduledStart: string;
            scheduledEnd: string;
            memo?: string;
        };
        HrShiftResponse: {
            /** Format: int64 */
            id?: number;
            /** Format: int64 */
            staffId?: number;
            staffNo?: string;
            staffName?: string;
            /** Format: date */
            workDate?: string;
            scheduledStart?: string;
            scheduledEnd?: string;
            overnight?: boolean;
            /** Format: date-time */
            actualStart?: string;
            /** Format: date-time */
            actualEnd?: string;
            /** @enum {string} */
            status?: "SCHEDULED" | "WORKED" | "ABSENT" | "CANCELLED";
            memo?: string;
        };
        BillingServiceFeeUpdateRequest: {
            /** @enum {string} */
            feeType: "CADDIE_FEE" | "CART_FEE" | "RENTAL" | "LOCKER" | "ETC";
            name: string;
            /** @enum {string} */
            chargeUnit: "TEAM" | "PLAYER";
            /** Format: int32 */
            holeBasis?: number;
            amount: number;
            /** Format: date */
            validFrom: string;
            /** Format: date */
            validTo: string;
            active: boolean;
        };
        BillingServiceFeeResponse: {
            /** Format: int64 */
            id?: number;
            /** Format: int64 */
            golfCourseId?: number;
            /** @enum {string} */
            feeType?: "CADDIE_FEE" | "CART_FEE" | "RENTAL" | "LOCKER" | "ETC";
            name?: string;
            /** @enum {string} */
            chargeUnit?: "TEAM" | "PLAYER";
            /** Format: int32 */
            holeBasis?: number;
            amount?: number;
            /** Format: date */
            validFrom?: string;
            /** Format: date */
            validTo?: string;
            active?: boolean;
            /** Format: date-time */
            createdAt?: string;
            /** Format: date-time */
            updatedAt?: string;
        };
        RoundScoreEntry: {
            /** Format: int64 */
            roundPlayerId: number;
            /** Format: int32 */
            strokes: number;
            /** Format: int32 */
            putts?: number;
            /** Format: int32 */
            penalties?: number;
            fairwayHit?: boolean;
        };
        RoundScoreSaveRequest: {
            /** Format: int64 */
            roundCourseId?: number;
            /** Format: int64 */
            holeId: number;
            entries: components["schemas"]["RoundScoreEntry"][];
        };
        RoundHoleResponse: {
            /** Format: int64 */
            holeId?: number;
            /** Format: int32 */
            holeNo?: number;
            /** Format: int32 */
            par?: number;
            /** Format: int32 */
            handicap?: number;
        };
        RoundPlayerScorecard: {
            /** Format: int64 */
            roundPlayerId?: number;
            /** Format: int32 */
            playerOrder?: number;
            name?: string;
            /** Format: int32 */
            holesPlayed?: number;
            /** Format: int32 */
            totalStrokes?: number;
            /** Format: int32 */
            totalPutts?: number;
            /** Format: int32 */
            parPlayed?: number;
            /** Format: int32 */
            scoreToPar?: number;
            scores?: components["schemas"]["RoundScoreResponse"][];
        };
        RoundScoreResponse: {
            /** Format: int64 */
            scoreId?: number;
            /** Format: int64 */
            roundCourseId?: number;
            /** Format: int64 */
            holeId?: number;
            /** Format: int32 */
            strokes?: number;
            /** Format: int32 */
            putts?: number;
            /** Format: int32 */
            penalties?: number;
            fairwayHit?: boolean;
        };
        RoundScorecard: {
            /** Format: int64 */
            roundId?: number;
            roundNo?: string;
            /** @enum {string} */
            status?: "CHECKED_IN" | "PLAYING" | "FINISHED" | "CANCELLED";
            segments?: components["schemas"]["RoundScorecardSegment"][];
            players?: components["schemas"]["RoundPlayerScorecard"][];
        };
        RoundScorecardSegment: {
            /** Format: int64 */
            roundCourseId?: number;
            /** Format: int32 */
            seqNo?: number;
            /** Format: int64 */
            courseId?: number;
            courseName?: string;
            /** Format: int32 */
            par?: number;
            holes?: components["schemas"]["RoundHoleResponse"][];
        };
        RoundPlayerUpdateRequest: {
            name: string;
            phone?: string;
            /** Format: int32 */
            handicap?: number;
            lockerNo?: string;
        };
        RoundPlayerResponse: {
            /** Format: int64 */
            id?: number;
            /** Format: int32 */
            playerOrder?: number;
            /** Format: int64 */
            memberId?: number;
            name?: string;
            phone?: string;
            /** Format: int32 */
            handicap?: number;
            lockerNo?: string;
            /** Format: date-time */
            checkedInAt?: string;
            /** Format: date-time */
            checkedOutAt?: string;
            /** Format: int32 */
            holesPlayed?: number;
            /** Format: int32 */
            totalStrokes?: number;
            /** Format: int32 */
            totalPutts?: number;
            /** Format: int32 */
            parPlayed?: number;
            /** Format: int32 */
            scoreToPar?: number;
        };
        SystemRoleUpdateRequest: {
            name: string;
            description?: string;
            active: boolean;
        };
        SystemRoleResponse: {
            /** Format: int64 */
            id?: number;
            code?: string;
            name?: string;
            description?: string;
            active?: boolean;
            permissionCodes?: string[];
        };
        SystemPermissionCodesRequest: {
            permissionCodes: string[];
        };
        RentalEquipmentUpdateRequest: {
            name: string;
            /** @enum {string} */
            category: "CLUB" | "SHOES" | "WEAR" | "BAG" | "UMBRELLA" | "GPS" | "OTHER";
            brand?: string;
            modelName?: string;
            sizeLabel?: string;
            description?: string;
            dailyRentalFee: number;
            depositAmount: number;
            rentable: boolean;
        };
        RentalEquipmentResponse: {
            /** Format: int64 */
            id?: number;
            code?: string;
            name?: string;
            /** @enum {string} */
            category?: "CLUB" | "SHOES" | "WEAR" | "BAG" | "UMBRELLA" | "GPS" | "OTHER";
            brand?: string;
            modelName?: string;
            sizeLabel?: string;
            description?: string;
            dailyRentalFee?: number;
            depositAmount?: number;
            rentable?: boolean;
            active?: boolean;
        };
        InventoryPoLineRequest: {
            /** Format: int64 */
            inventoryItemId: number;
            orderedQuantity: number;
            unitCost: number;
        };
        InventoryPoRequest: {
            vendorName: string;
            /** Format: date */
            expectedAt?: string;
            memo?: string;
            items: components["schemas"]["InventoryPoLineRequest"][];
        };
        InventoryPoItemResponse: {
            /** Format: int64 */
            id?: number;
            /** Format: int64 */
            inventoryItemId?: number;
            itemCode?: string;
            itemName?: string;
            unitName?: string;
            orderedQuantity?: number;
            receivedQuantity?: number;
            remainingQuantity?: number;
            unitCost?: number;
            amount?: number;
        };
        InventoryPoResponse: {
            /** Format: int64 */
            id?: number;
            poNo?: string;
            vendorName?: string;
            /** Format: date */
            orderedAt?: string;
            /** Format: date */
            expectedAt?: string;
            /** @enum {string} */
            status?: "DRAFT" | "ORDERED" | "PARTIAL" | "RECEIVED" | "CANCELLED";
            totalAmount?: number;
            /** Format: int64 */
            createdBy?: number;
            memo?: string;
            items?: components["schemas"]["InventoryPoItemResponse"][];
        };
        CrmPromotionRequest: {
            code: string;
            name: string;
            /** @enum {string} */
            discountType: "AMOUNT" | "PERCENT";
            discountValue: number;
            /** Format: date-time */
            startsAt: string;
            /** Format: date-time */
            endsAt: string;
        };
        CrmPromotionResponse: {
            /** Format: int64 */
            id?: number;
            code?: string;
            name?: string;
            /** @enum {string} */
            discountType?: "AMOUNT" | "PERCENT";
            discountValue?: number;
            /** Format: date-time */
            startsAt?: string;
            /** Format: date-time */
            endsAt?: string;
            active?: boolean;
            current?: boolean;
        };
        HrPayrollUpdateRequest: {
            baseAmount: number;
            overtimeAmount?: number;
            deductionAmount?: number;
            memo?: string;
        };
        HrPayrollResponse: {
            /** Format: int64 */
            id?: number;
            /** Format: int64 */
            staffId?: number;
            staffNo?: string;
            staffName?: string;
            /** Format: date */
            payPeriod?: string;
            baseAmount?: number;
            overtimeAmount?: number;
            deductionAmount?: number;
            netAmount?: number;
            /** @enum {string} */
            status?: "DRAFT" | "APPROVED" | "PAID";
            /** Format: date-time */
            paidAt?: string;
            memo?: string;
        };
        AccountingExpenseRequest: {
            /** Format: int64 */
            golfCourseId: number;
            /** Format: int64 */
            accountId?: number;
            /** Format: date */
            expenseDate: string;
            category: string;
            vendorName?: string;
            description?: string;
            amount: number;
            paymentMethod?: string;
        };
        AccountingExpenseResponse: {
            /** Format: int64 */
            id?: number;
            /** Format: int64 */
            golfCourseId?: number;
            /** Format: int64 */
            accountId?: number;
            /** Format: date */
            expenseDate?: string;
            category?: string;
            vendorName?: string;
            description?: string;
            amount?: number;
            paymentMethod?: string;
            /** @enum {string} */
            status?: "PENDING" | "APPROVED" | "REJECTED" | "PAID";
            /** Format: int64 */
            createdBy?: number;
            /** Format: int64 */
            approvedBy?: number;
            /** Format: date-time */
            createdAt?: string;
        };
        MemberRequest: {
            memberNo?: string;
            name: string;
            phone?: string;
            /** Format: email */
            email?: string;
            /** Format: date */
            birthDate?: string;
            gender?: string;
            address?: string;
            grade?: string;
            marketingConsent?: boolean;
        };
        MemberResponse: {
            /** Format: int64 */
            id?: number;
            memberNo?: string;
            loginId?: string;
            online?: boolean;
            name?: string;
            phone?: string;
            email?: string;
            /** @enum {string} */
            status?: "ACTIVE" | "SUSPENDED" | "WITHDRAWN";
            grade?: string;
            /** Format: date */
            birthDate?: string;
            gender?: string;
            address?: string;
            marketingConsent?: boolean;
            /** Format: date-time */
            createdAt?: string;
            /** Format: date-time */
            updatedAt?: string;
        };
        LodgingRoomUpdateRequest: {
            /** Format: int64 */
            roomTypeId: number;
            roomCode: string;
            roomName?: string;
        };
        LodgingRoomDetailResponse: {
            room?: components["schemas"]["LodgingRoomResponse"];
            checkedInBookingNo?: string;
            /** Format: int64 */
            upcomingBookingCount?: number;
        };
        LodgingRoomResponse: {
            /** Format: int64 */
            id?: number;
            /** Format: int64 */
            golfCourseId?: number;
            /** Format: int64 */
            roomTypeId?: number;
            roomTypeCode?: string;
            roomTypeName?: string;
            roomTypeActive?: boolean;
            /** Format: int32 */
            capacity?: number;
            roomCode?: string;
            roomName?: string;
            /** @enum {string} */
            status?: "AVAILABLE" | "CLEANING" | "MAINTENANCE" | "CLOSED";
            /** Format: date-time */
            createdAt?: string;
            /** Format: date-time */
            updatedAt?: string;
            /** Format: int64 */
            createdBy?: number;
            /** Format: int64 */
            updatedBy?: number;
        };
        LodgingRoomTypeUpdateRequest: {
            roomTypeName: string;
            /** Format: int32 */
            capacity: number;
            /** Format: int32 */
            dayUseHours: number;
            dayUseBaseFee: number;
            overnightBaseFee: number;
        };
        LodgingRoomTypeDetailResponse: {
            roomType?: components["schemas"]["LodgingRoomTypeResponse"];
            roomCountByStatus?: {
                [key: string]: number;
            };
        };
        LodgingRoomTypeResponse: {
            /** Format: int64 */
            id?: number;
            /** Format: int64 */
            golfCourseId?: number;
            roomTypeCode?: string;
            roomTypeName?: string;
            /** Format: int32 */
            capacity?: number;
            /** Format: int32 */
            dayUseHours?: number;
            dayUseBaseFee?: number;
            overnightBaseFee?: number;
            active?: boolean;
            /** Format: int64 */
            roomCount?: number;
            /** Format: date-time */
            createdAt?: string;
            /** Format: date-time */
            updatedAt?: string;
            /** Format: int64 */
            createdBy?: number;
            /** Format: int64 */
            updatedBy?: number;
        };
        LodgingBookingUpdateRequest: {
            /** Format: date */
            date: string;
            checkInTime?: string;
            /** Format: int32 */
            dayUseHours?: number;
            guestName?: string;
            guestPhone?: string;
            /** Format: int32 */
            guestCount?: number;
            discountAmount?: number;
            specialRequest?: string;
        };
        LodgingBookingResponse: {
            /** Format: int64 */
            id?: number;
            bookingNo?: string;
            /** Format: int64 */
            golfCourseId?: number;
            /** Format: int64 */
            roomTypeId?: number;
            roomTypeCode?: string;
            roomTypeName?: string;
            /** Format: int64 */
            lodgingRoomId?: number;
            roomCode?: string;
            roomName?: string;
            /** Format: int64 */
            memberId?: number;
            guestName?: string;
            guestPhone?: string;
            /** @enum {string} */
            bookingType?: "DAY_USE" | "OVERNIGHT";
            /** Format: date-time */
            scheduledCheckInAt?: string;
            /** Format: date-time */
            scheduledCheckOutAt?: string;
            /** Format: date-time */
            actualCheckInAt?: string;
            /** Format: date-time */
            actualCheckOutAt?: string;
            /** Format: int32 */
            stayNights?: number;
            /** Format: int32 */
            dayUseHours?: number;
            rateAmount?: number;
            baseAmount?: number;
            discountAmount?: number;
            totalAmount?: number;
            /** @enum {string} */
            status?: "PENDING" | "CONFIRMED" | "CHECKED_IN" | "CHECKED_OUT" | "CANCELLED" | "NO_SHOW";
            /** @enum {string} */
            paymentStatus?: "UNPAID" | "PARTIAL" | "PAID" | "REFUNDED";
            specialRequest?: string;
            /** Format: date-time */
            cancelledAt?: string;
            cancelReason?: string;
            /** Format: int64 */
            createdBy?: number;
            /** Format: date-time */
            createdAt?: string;
            /** Format: date-time */
            updatedAt?: string;
        };
        AccountingJournalEntryRequest: {
            /** Format: int64 */
            golfCourseId: number;
            /** Format: date */
            businessDate: string;
            description?: string;
            sourceType?: string;
            /** Format: int64 */
            sourceId?: number;
            lines: components["schemas"]["AccountingJournalLineRequest"][];
        };
        AccountingJournalLineRequest: {
            /** Format: int64 */
            accountId: number;
            debitAmount?: number;
            creditAmount?: number;
            memo?: string;
        };
        AccountingJournalEntryResponse: {
            /** Format: int64 */
            id?: number;
            /** Format: int64 */
            golfCourseId?: number;
            entryNo?: string;
            /** Format: date */
            businessDate?: string;
            description?: string;
            sourceType?: string;
            /** Format: int64 */
            sourceId?: number;
            /** @enum {string} */
            status?: "DRAFT" | "POSTED" | "VOID";
            totalDebit?: number;
            totalCredit?: number;
            balanced?: boolean;
            /** Format: int64 */
            createdBy?: number;
            /** Format: date-time */
            postedAt?: string;
            /** Format: date-time */
            createdAt?: string;
            lines?: components["schemas"]["AccountingJournalLineResponse"][];
        };
        AccountingJournalLineResponse: {
            /** Format: int64 */
            id?: number;
            /** Format: int64 */
            accountId?: number;
            accountCode?: string;
            accountName?: string;
            debitAmount?: number;
            creditAmount?: number;
            memo?: string;
        };
        InventoryItemRequest: {
            itemCode: string;
            itemName: string;
            unitName?: string;
            reorderLevel?: number;
        };
        InventoryItemResponse: {
            /** Format: int64 */
            id?: number;
            itemCode?: string;
            itemName?: string;
            unitName?: string;
            reorderLevel?: number;
            active?: boolean;
            currentStock?: number;
            belowReorder?: boolean;
        };
        CourseHoleUpdateRequest: {
            /** Format: int32 */
            par: number;
            /** Format: int32 */
            handicap?: number;
            /** Format: int32 */
            distanceBack?: number;
            /** Format: int32 */
            distanceRegular?: number;
            /** Format: int32 */
            distanceFront?: number;
            memo?: string;
        };
        CourseHoleResponse: {
            /** Format: int64 */
            id?: number;
            /** Format: int64 */
            courseId?: number;
            /** Format: int32 */
            holeNo?: number;
            /** Format: int32 */
            par?: number;
            /** Format: int32 */
            handicap?: number;
            /** Format: int32 */
            distanceBack?: number;
            /** Format: int32 */
            distanceRegular?: number;
            /** Format: int32 */
            distanceFront?: number;
            memo?: string;
            /** Format: date-time */
            updatedAt?: string;
        };
        CourseGolfCourseRequest: {
            courseCode: string;
            courseName: string;
            address?: string;
            phone?: string;
            /** Format: int32 */
            holeCount?: number;
        };
        CourseGolfCourseResponse: {
            /** Format: int64 */
            id?: number;
            courseCode?: string;
            courseName?: string;
            address?: string;
            phone?: string;
            /** Format: int32 */
            holeCount?: number;
            /** @enum {string} */
            status?: "OPEN" | "CLOSED";
            active?: boolean;
            operating?: boolean;
            /** Format: date-time */
            createdAt?: string;
            /** Format: date-time */
            updatedAt?: string;
        };
        FeeGreenFeePolicyRequest: {
            /** Format: int64 */
            golfCourseId?: number;
            policyName: string;
            /** Format: date */
            validFrom?: string;
            /** Format: date */
            validTo?: string;
            dayType?: string;
            /** Format: int32 */
            dayOfWeek?: number;
            timeFrom?: string;
            timeTo?: string;
            baseFee: number;
            discountAmount?: number;
            active?: boolean;
        };
        FeeGreenFeePolicyResponse: {
            /** Format: int64 */
            id?: number;
            /** Format: int64 */
            golfCourseId?: number;
            policyName?: string;
            /** Format: date */
            validFrom?: string;
            /** Format: date */
            validTo?: string;
            dayType?: string;
            /** Format: int32 */
            dayOfWeek?: number;
            timeFrom?: string;
            timeTo?: string;
            baseFee?: number;
            discountAmount?: number;
            netFee?: number;
            active?: boolean;
            /** Format: date-time */
            createdAt?: string;
        };
        FacilityUnitUpdateRequest: {
            /** Format: int64 */
            facilityRoomTypeId: number;
            unitCode: string;
            unitName: string;
            /** Format: int32 */
            capacity?: number;
        };
        FacilityUnitResponse: {
            /** Format: int64 */
            id?: number;
            /** Format: int64 */
            facilityId?: number;
            facilityCode?: string;
            facilityName?: string;
            /** @enum {string} */
            facilityType?: "MEETING_ROOM" | "BANQUET_HALL";
            /** Format: int64 */
            golfCourseId?: number;
            facilityActive?: boolean;
            /** Format: int64 */
            facilityRoomTypeId?: number;
            roomTypeCode?: string;
            roomTypeName?: string;
            roomTypeActive?: boolean;
            hourlyRate?: number;
            unitCode?: string;
            unitName?: string;
            /** Format: int32 */
            capacity?: number;
            /** @enum {string} */
            status?: "AVAILABLE" | "MAINTENANCE" | "CLOSED";
            /** Format: date-time */
            createdAt?: string;
            /** Format: date-time */
            updatedAt?: string;
            /** Format: int64 */
            createdBy?: number;
            /** Format: int64 */
            updatedBy?: number;
        };
        FacilityRoomTypeUpdateRequest: {
            roomTypeCode: string;
            roomTypeName: string;
            /** Format: int32 */
            defaultCapacity: number;
            hourlyBaseRate: number;
        };
        FacilityRoomTypeResponse: {
            /** Format: int64 */
            id?: number;
            /** Format: int64 */
            facilityId?: number;
            facilityCode?: string;
            facilityName?: string;
            /** @enum {string} */
            facilityType?: "MEETING_ROOM" | "BANQUET_HALL";
            /** Format: int64 */
            golfCourseId?: number;
            roomTypeCode?: string;
            roomTypeName?: string;
            /** Format: int32 */
            defaultCapacity?: number;
            hourlyBaseRate?: number;
            active?: boolean;
            /** Format: int64 */
            unitCount?: number;
            /** Format: date-time */
            createdAt?: string;
            /** Format: date-time */
            updatedAt?: string;
            /** Format: int64 */
            createdBy?: number;
            /** Format: int64 */
            updatedBy?: number;
        };
        FacilityBookingUpdateRequest: {
            guestName?: string;
            guestPhone?: string;
            /** Format: date-time */
            startAt: string;
            /** Format: date-time */
            endAt: string;
            /** Format: int32 */
            guestCount: number;
            discountAmount?: number;
            specialRequest?: string;
        };
        FacilityBookingResponse: {
            /** Format: int64 */
            id?: number;
            bookingNo?: string;
            /** Format: int64 */
            golfCourseId?: number;
            /** Format: int64 */
            facilityId?: number;
            facilityName?: string;
            /** @enum {string} */
            facilityType?: "MEETING_ROOM" | "BANQUET_HALL";
            /** Format: int64 */
            facilityRoomTypeId?: number;
            roomTypeName?: string;
            /** Format: int64 */
            facilityUnitId?: number;
            unitCode?: string;
            unitName?: string;
            /** Format: int64 */
            memberId?: number;
            guestName?: string;
            guestPhone?: string;
            /** @enum {string} */
            status?: "PENDING" | "CONFIRMED" | "CHECKED_IN" | "CHECKED_OUT" | "CANCELLED" | "NO_SHOW";
            /** Format: date-time */
            startAt?: string;
            /** Format: date-time */
            endAt?: string;
            bookingHours?: number;
            hourlyRate?: number;
            /** Format: int32 */
            guestCount?: number;
            /** Format: date-time */
            checkInAt?: string;
            /** Format: date-time */
            checkOutAt?: string;
            baseAmount?: number;
            discountAmount?: number;
            totalAmount?: number;
            /** @enum {string} */
            paymentStatus?: "UNPAID" | "PARTIAL" | "PAID" | "REFUNDED";
            specialRequest?: string;
            /** Format: date-time */
            cancelledAt?: string;
            cancelReason?: string;
            /** Format: int64 */
            createdBy?: number;
            /** Format: date-time */
            createdAt?: string;
            /** Format: date-time */
            updatedAt?: string;
        };
        FacilityUpdateRequest: {
            code: string;
            name: string;
            /** @enum {string} */
            type: "MEETING_ROOM" | "BANQUET_HALL";
        };
        FacilityResponse: {
            /** Format: int64 */
            id?: number;
            /** Format: int64 */
            golfCourseId?: number;
            code?: string;
            name?: string;
            /** @enum {string} */
            type?: "MEETING_ROOM" | "BANQUET_HALL";
            active?: boolean;
            /** Format: int64 */
            roomTypeCount?: number;
            /** Format: int64 */
            unitCount?: number;
            /** Format: date-time */
            createdAt?: string;
            /** Format: date-time */
            updatedAt?: string;
            /** Format: int64 */
            createdBy?: number;
            /** Format: int64 */
            updatedBy?: number;
        };
        EquipmentRequest: {
            /** Format: int64 */
            golfCourseId?: number;
            code: string;
            name: string;
            type: string;
            serialNo?: string;
            /** Format: date */
            purchaseDate?: string;
            location?: string;
            memo?: string;
        };
        EquipmentResponse: {
            /** Format: int64 */
            id?: number;
            /** Format: int64 */
            golfCourseId?: number;
            code?: string;
            name?: string;
            type?: string;
            serialNo?: string;
            /** Format: date */
            purchaseDate?: string;
            /** @enum {string} */
            status?: "AVAILABLE" | "IN_USE" | "MAINTENANCE" | "RETIRED";
            location?: string;
            memo?: string;
        };
        EquipmentMaintenanceRequest: {
            type: string;
            vendorName?: string;
            description?: string;
        };
        EquipmentMaintenanceResponse: {
            /** Format: int64 */
            id?: number;
            /** Format: int64 */
            equipmentId?: number;
            equipmentCode?: string;
            equipmentName?: string;
            type?: string;
            /** @enum {string} */
            status?: "OPEN" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED";
            /** Format: date-time */
            reportedAt?: string;
            /** Format: int64 */
            reportedBy?: number;
            /** Format: date-time */
            startedAt?: string;
            /** Format: date-time */
            completedAt?: string;
            cost?: number;
            vendorName?: string;
            description?: string;
        };
        CourseUpdateRequest: {
            courseCode: string;
            courseName: string;
            /** Format: int32 */
            holeCount: number;
            /** Format: int32 */
            sortOrder?: number;
        };
        CourseResponse: {
            /** Format: int64 */
            id?: number;
            /** Format: int64 */
            golfCourseId?: number;
            courseCode?: string;
            courseName?: string;
            /** Format: int32 */
            holeCount?: number;
            /** Format: int32 */
            sortOrder?: number;
            /** @enum {string} */
            status?: "OPEN" | "MAINTENANCE" | "CLOSED";
            active?: boolean;
            /** Format: int32 */
            totalPar?: number;
            /** Format: int32 */
            registeredHoles?: number;
            /** Format: date-time */
            createdAt?: string;
            /** Format: date-time */
            updatedAt?: string;
        };
        CourseHoleBulkRequest: {
            holes: components["schemas"]["CourseHoleRequest"][];
        };
        CourseHoleRequest: {
            /** Format: int32 */
            holeNo: number;
            /** Format: int32 */
            par: number;
            /** Format: int32 */
            handicap?: number;
            /** Format: int32 */
            distanceBack?: number;
            /** Format: int32 */
            distanceRegular?: number;
            /** Format: int32 */
            distanceFront?: number;
            memo?: string;
        };
        CourseScorecardResponse: {
            /** Format: int64 */
            courseId?: number;
            courseCode?: string;
            courseName?: string;
            /** Format: int32 */
            holeCount?: number;
            /** Format: int32 */
            totalPar?: number;
            holes?: components["schemas"]["CourseHoleResponse"][];
        };
        ResourceCartUpdateRequest: {
            /** Format: int32 */
            seatCount: number;
            /** Format: date */
            purchaseDate?: string;
            memo?: string;
        };
        ResourceCartResponse: {
            /** Format: int64 */
            id?: number;
            /** Format: int64 */
            golfCourseId?: number;
            cartNo?: string;
            /** Format: int32 */
            seatCount?: number;
            /** @enum {string} */
            status?: "ACTIVE" | "MAINTENANCE" | "RETIRED";
            /** Format: date */
            purchaseDate?: string;
            /** Format: date-time */
            lastMaintenanceAt?: string;
            memo?: string;
            /** Format: int64 */
            assignedRoundId?: number;
            /** Format: date-time */
            createdAt?: string;
            /** Format: date-time */
            updatedAt?: string;
        };
        ResourceCaddieUpdateRequest: {
            name: string;
            phone?: string;
            grade?: string;
            /** Format: date */
            hiredOn?: string;
            memo?: string;
        };
        ResourceCaddieResponse: {
            /** Format: int64 */
            id?: number;
            /** Format: int64 */
            golfCourseId?: number;
            caddieNo?: string;
            name?: string;
            phone?: string;
            grade?: string;
            /** @enum {string} */
            status?: "ACTIVE" | "ON_LEAVE" | "RETIRED";
            /** Format: date */
            hiredOn?: string;
            memo?: string;
            /** Format: int64 */
            assignedRoundId?: number;
            /** Format: date-time */
            createdAt?: string;
            /** Format: date-time */
            updatedAt?: string;
        };
        BoardUpdateRequest: {
            title?: string;
            content?: string;
            /** @enum {string} */
            visibility?: "PUBLIC" | "PRIVATE" | "ADMIN_ONLY";
            pinned?: boolean;
            /** Format: int32 */
            displayOrder?: number;
            /** Format: date-time */
            publishStartAt?: string;
            /** Format: date-time */
            publishEndAt?: string;
            /** Format: date-time */
            eventStartAt?: string;
            /** Format: date-time */
            eventEndAt?: string;
            inquiryCategory?: string;
        };
        BoardAttachment: {
            /** Format: int64 */
            fileId?: number;
            /** Format: int32 */
            displayOrder?: number;
            caption?: string;
            /** Format: date-time */
            attachedAt?: string;
            originalFilename?: string;
            fileExtension?: string;
            mimeType?: string;
            fileCategory?: string;
            /** Format: int64 */
            fileSizeBytes?: number;
            /** Format: int32 */
            imageWidth?: number;
            /** Format: int32 */
            imageHeight?: number;
            uploadStatus?: string;
            downloadUrl?: string;
        };
        BoardDetail: {
            /** Format: int64 */
            id?: number;
            /** @enum {string} */
            type?: "NOTICE" | "EVENT" | "FAQ" | "INQUIRY";
            title?: string;
            content?: string;
            /** @enum {string} */
            postStatus?: "DRAFT" | "PUBLISHED" | "HIDDEN" | "CLOSED";
            /** @enum {string} */
            visibility?: "PUBLIC" | "PRIVATE" | "ADMIN_ONLY";
            pinned?: boolean;
            /** Format: int32 */
            displayOrder?: number;
            /** Format: int64 */
            viewCount?: number;
            /** Format: date-time */
            publishStartAt?: string;
            /** Format: date-time */
            publishEndAt?: string;
            /** Format: date-time */
            eventStartAt?: string;
            /** Format: date-time */
            eventEndAt?: string;
            authorType?: string;
            authorName?: string;
            /** Format: int64 */
            authorMemberId?: number;
            /** Format: int64 */
            authorAdminUserId?: number;
            authorAdminName?: string;
            guestName?: string;
            guestPhone?: string;
            guestEmail?: string;
            /** Format: int64 */
            reservationId?: number;
            inquiryCategory?: string;
            /** @enum {string} */
            inquiryStatus?: "RECEIVED" | "IN_PROGRESS" | "ANSWERED" | "CLOSED";
            /** @enum {string} */
            answerStatus?: "NOT_REQUIRED" | "WAITING" | "ANSWERED";
            answerContent?: string;
            /** Format: int64 */
            answeredBy?: number;
            answeredByName?: string;
            /** Format: date-time */
            answeredAt?: string;
            attachments?: components["schemas"]["BoardAttachment"][];
            /** Format: date-time */
            createdAt?: string;
            /** Format: date-time */
            updatedAt?: string;
            /** Format: date-time */
            deletedAt?: string;
        };
        BoardAttachmentRequest: {
            /** Format: int64 */
            fileId: number;
            /** Format: int32 */
            displayOrder?: number;
            caption?: string;
        };
        BoardAttachmentsRequest: {
            files: components["schemas"]["BoardAttachmentRequest"][];
        };
        SystemAdminUserUpdateRequest: {
            displayName: string;
            role: string;
            /** Format: email */
            email?: string;
            phone?: string;
            department?: string;
        };
        SystemAdminUserResponse: {
            /** Format: int64 */
            id?: number;
            username?: string;
            displayName?: string;
            role?: string;
            active?: boolean;
            email?: string;
            phone?: string;
            department?: string;
            /** Format: date-time */
            lastLoginAt?: string;
            /** Format: date-time */
            createdAt?: string;
            /** Format: date-time */
            updatedAt?: string;
            roles?: components["schemas"]["SystemRoleSummary"][];
        };
        SystemRoleSummary: {
            /** Format: int64 */
            id?: number;
            code?: string;
            name?: string;
            active?: boolean;
        };
        SystemRoleIdsRequest: {
            roleIds: number[];
        };
        AccountingAccountRequest: {
            code: string;
            name: string;
            /** @enum {string} */
            type: "ASSET" | "LIABILITY" | "EQUITY" | "REVENUE" | "EXPENSE";
            /** Format: int64 */
            parentAccountId?: number;
        };
        AccountingAccountResponse: {
            /** Format: int64 */
            id?: number;
            code?: string;
            name?: string;
            /** @enum {string} */
            type?: "ASSET" | "LIABILITY" | "EQUITY" | "REVENUE" | "EXPENSE";
            /** Format: int64 */
            parentAccountId?: number;
            active?: boolean;
        };
        StoreTenantStoreCreateRequest: {
            /** Format: int64 */
            golfCourseId: number;
            /** Format: int64 */
            storeBrandId?: number;
            storeCode: string;
            storeName: string;
            /** @enum {string} */
            storeType: "RESTAURANT" | "CAFE";
            location?: string;
            /** Format: date */
            leaseStartDate?: string;
            /** Format: date */
            leaseEndDate?: string;
            monthlyRent?: number;
            externalTenant?: boolean;
            managerName?: string;
            managerPhone?: string;
            memo?: string;
        };
        StoreMenuItemCreateRequest: {
            menuCode: string;
            /** Format: int64 */
            categoryId?: number;
            menuName: string;
            description?: string;
            salePrice: number;
            /** Format: int64 */
            menuImageFileId?: number;
            available?: boolean;
            /** Format: int32 */
            displayOrder?: number;
        };
        TeeTimeCreateRequest: {
            /** Format: int64 */
            golfCourseId: number;
            course?: string;
            /** Format: date */
            playDate: string;
            startTime: string;
            holeType?: string;
            /** Format: int32 */
            capacity?: number;
            greenFee?: number;
        };
        TeeTimeGenerateRequest: {
            /** Format: int64 */
            golfCourseId: number;
            course?: string;
            /** Format: date */
            fromDate: string;
            /** Format: date */
            toDate: string;
            firstTime: string;
            lastTime: string;
            /** Format: int32 */
            intervalMinutes: number;
            daysOfWeek?: number[];
            holeType?: string;
            /** Format: int32 */
            capacity?: number;
            greenFee?: number;
        };
        TeeTimeGenerateResult: {
            /** Format: int32 */
            requested?: number;
            /** Format: int32 */
            created?: number;
            /** Format: int32 */
            skippedExisting?: number;
            /** Format: int32 */
            skippedClosure?: number;
            /** Format: int32 */
            skippedPast?: number;
            /** Format: int32 */
            withoutGreenFee?: number;
        };
        StoreOrderCreateRequest: {
            /** Format: int64 */
            storeId: number;
            /** @enum {string} */
            orderType?: "DINE_IN" | "TAKEOUT";
            /** Format: int64 */
            memberId?: number;
            /** Format: int64 */
            roundId?: number;
            customerName?: string;
            customerPhone?: string;
            specialRequest?: string;
            discountAmount?: number;
            items: components["schemas"]["StoreOrderLineRequest"][];
        };
        StoreOrderLineRequest: {
            /** Format: int64 */
            menuItemId: number;
            quantity: number;
            discountAmount?: number;
            itemRequest?: string;
        };
        StoreOrderItemResponse: {
            /** Format: int64 */
            id?: number;
            /** Format: int64 */
            menuItemId?: number;
            menuName?: string;
            quantity?: number;
            unitPrice?: number;
            discountAmount?: number;
            lineAmount?: number;
            /** @enum {string} */
            status?: "ORDERED" | "PREPARING" | "READY" | "SERVED" | "CANCELLED";
            itemRequest?: string;
        };
        StoreOrderResponse: {
            /** Format: int64 */
            id?: number;
            orderNo?: string;
            /** Format: int64 */
            storeId?: number;
            storeName?: string;
            /** Format: int64 */
            golfCourseId?: number;
            /** Format: int64 */
            memberId?: number;
            /** Format: int64 */
            roundId?: number;
            customerName?: string;
            customerPhone?: string;
            /** @enum {string} */
            orderType?: "DINE_IN" | "TAKEOUT";
            /** @enum {string} */
            status?: "PLACED" | "ACCEPTED" | "PREPARING" | "READY" | "COMPLETED" | "CANCELLED";
            /** @enum {string} */
            paymentStatus?: "UNPAID" | "PAID" | "REFUNDED";
            subtotal?: number;
            discountAmount?: number;
            totalAmount?: number;
            /** Format: date-time */
            orderedAt?: string;
            /** Format: date-time */
            acceptedAt?: string;
            /** Format: date-time */
            completedAt?: string;
            /** Format: date-time */
            paidAt?: string;
            specialRequest?: string;
            /** Format: date-time */
            cancelledAt?: string;
            cancelReason?: string;
            items?: components["schemas"]["StoreOrderItemResponse"][];
        };
        StoreOrderRefundRequest: {
            reason?: string;
        };
        StoreOrderCancelItemRequest: {
            reason?: string;
            orderDiscountAmount?: number;
        };
        StoreOrderCancelOrderRequest: {
            reason: string;
        };
        StoreBrandCreateRequest: {
            brandCode: string;
            brandName: string;
            businessName?: string;
            businessRegistrationNo?: string;
            contactName?: string;
            contactPhone?: string;
            /** Format: email */
            contactEmail?: string;
        };
        HrShiftCreateRequest: {
            /** Format: int64 */
            staffId: number;
            /** Format: date */
            workDate: string;
            scheduledStart: string;
            scheduledEnd: string;
            memo?: string;
        };
        HrClockRequest: {
            /** Format: date-time */
            at?: string;
        };
        SettlementResponse: {
            /** Format: int64 */
            id?: number;
            /** Format: date */
            settlementDate?: string;
            grossAmount?: number;
            refundAmount?: number;
            netAmount?: number;
            /** @enum {string} */
            status?: "OPEN" | "CLOSED";
            /** Format: date-time */
            createdAt?: string;
        };
        BillingServiceFeeCreateRequest: {
            /** Format: int64 */
            golfCourseId: number;
            /** @enum {string} */
            feeType: "CADDIE_FEE" | "CART_FEE" | "RENTAL" | "LOCKER" | "ETC";
            name: string;
            /** @enum {string} */
            chargeUnit?: "TEAM" | "PLAYER";
            /** Format: int32 */
            holeBasis?: number;
            amount: number;
            /** Format: date */
            validFrom?: string;
            /** Format: date */
            validTo?: string;
            active?: boolean;
        };
        BillingPaymentCreateRequest: {
            /** Format: int64 */
            roundPlayerId?: number;
            /** @enum {string} */
            method: "CASH" | "CARD" | "BANK_TRANSFER" | "KAKAO_PAY" | "NAVER_PAY" | "PREPAID" | "ETC";
            amount: number;
            approvalNo?: string;
            memo?: string;
        };
        BillingPaymentResponse: {
            /** Format: int64 */
            id?: number;
            /** Format: int64 */
            roundId?: number;
            /** Format: int64 */
            roundPlayerId?: number;
            playerName?: string;
            /** @enum {string} */
            method?: "CASH" | "CARD" | "BANK_TRANSFER" | "KAKAO_PAY" | "NAVER_PAY" | "PREPAID" | "ETC";
            amount?: number;
            /** @enum {string} */
            status?: "PAID" | "CANCELLED";
            approvalNo?: string;
            memo?: string;
            /** Format: date-time */
            paidAt?: string;
            /** Format: date-time */
            cancelledAt?: string;
            cancelReason?: string;
            /** Format: int64 */
            receivedBy?: number;
        };
        BillingReasonRequest: {
            reason: string;
        };
        BillingChargeCreateRequest: {
            /** Format: int64 */
            roundPlayerId?: number;
            /** Format: int64 */
            serviceFeeId?: number;
            /** @enum {string} */
            chargeType?: "GREEN_FEE" | "CADDIE_FEE" | "CART_FEE" | "RENTAL" | "LOCKER" | "FNB" | "ETC";
            description?: string;
            unitPrice?: number;
            /** Format: int32 */
            quantity?: number;
            discountAmount?: number;
        };
        BillingChargeResponse: {
            /** Format: int64 */
            id?: number;
            /** Format: int64 */
            roundId?: number;
            /** Format: int64 */
            roundPlayerId?: number;
            playerName?: string;
            /** @enum {string} */
            chargeType?: "GREEN_FEE" | "CADDIE_FEE" | "CART_FEE" | "RENTAL" | "LOCKER" | "FNB" | "ETC";
            description?: string;
            unitPrice?: number;
            /** Format: int32 */
            quantity?: number;
            discountAmount?: number;
            amount?: number;
            voided?: boolean;
            /** Format: date-time */
            voidedAt?: string;
            voidReason?: string;
            /** Format: int64 */
            createdBy?: number;
            /** Format: date-time */
            createdAt?: string;
        };
        RoundCourseRequest: {
            /** Format: int64 */
            courseId: number;
        };
        BillingBillSummary: {
            chargeTotal?: number;
            discountTotal?: number;
            paidTotal?: number;
            balance?: number;
        };
        RoundAssignmentResponse: {
            /** Format: int64 */
            id?: number;
            /** Format: int64 */
            roundId?: number;
            /** @enum {string} */
            resourceType?: "CADDIE" | "CART";
            /** Format: int64 */
            resourceId?: number;
            label?: string;
            active?: boolean;
            /** Format: date-time */
            assignedAt?: string;
            /** Format: date-time */
            releasedAt?: string;
            /** Format: int64 */
            assignedBy?: number;
            releaseReason?: string;
        };
        RoundCourseResponse: {
            /** Format: int64 */
            id?: number;
            /** Format: int32 */
            seqNo?: number;
            /** Format: int64 */
            courseId?: number;
            courseName?: string;
            /** Format: date-time */
            startedAt?: string;
            /** Format: date-time */
            finishedAt?: string;
        };
        RoundDetail: {
            /** Format: int64 */
            id?: number;
            roundNo?: string;
            /** Format: int64 */
            golfCourseId?: number;
            /** Format: int64 */
            reservationId?: number;
            /** Format: int64 */
            teeTimeId?: number;
            /** Format: date */
            playDate?: string;
            teeOffTime?: string;
            /** Format: int32 */
            plannedHoles?: number;
            /** @enum {string} */
            status?: "CHECKED_IN" | "PLAYING" | "FINISHED" | "CANCELLED";
            /** Format: int64 */
            currentCourseId?: number;
            currentCourseName?: string;
            /** Format: date-time */
            checkedInAt?: string;
            /** Format: date-time */
            startedAt?: string;
            /** Format: date-time */
            finishedAt?: string;
            /** Format: date-time */
            cancelledAt?: string;
            cancelReason?: string;
            /** @enum {string} */
            settlementStatus?: "UNPAID" | "PARTIAL" | "PAID";
            memo?: string;
            /** Format: int64 */
            createdBy?: number;
            /** Format: int64 */
            version?: number;
            /** Format: date-time */
            createdAt?: string;
            /** Format: date-time */
            updatedAt?: string;
            players?: components["schemas"]["RoundPlayerResponse"][];
            courses?: components["schemas"]["RoundCourseResponse"][];
            assignments?: components["schemas"]["RoundAssignmentResponse"][];
            billing?: components["schemas"]["BillingBillSummary"];
        };
        RoundPlayerRequest: {
            /** Format: int64 */
            memberId?: number;
            name?: string;
            phone?: string;
            /** Format: int32 */
            handicap?: number;
            lockerNo?: string;
        };
        RoundCancelRequest: {
            reason: string;
        };
        RoundAssignRequest: {
            /** @enum {string} */
            resourceType: "CADDIE" | "CART";
            /** Format: int64 */
            resourceId: number;
        };
        RoundSwapRequest: {
            /** Format: int64 */
            resourceId: number;
            reason?: string;
        };
        RoundReleaseRequest: {
            reason?: string;
        };
        RoundCheckInRequest: {
            /** Format: int64 */
            reservationId?: number;
            /** Format: int64 */
            golfCourseId?: number;
            /** Format: int64 */
            teeTimeId?: number;
            /** Format: date */
            playDate?: string;
            teeOffTime?: string;
            /** Format: int32 */
            plannedHoles?: number;
            memo?: string;
            players?: components["schemas"]["RoundPlayerRequest"][];
        };
        SystemRoleCreateRequest: {
            code: string;
            name: string;
            description?: string;
            permissionCodes?: string[];
        };
        ReservationCreateRequest: {
            /** Format: int64 */
            teeTimeId: number;
            /** Format: int64 */
            memberId: number;
            /** Format: int32 */
            playerCount: number;
            memo?: string;
            companions?: components["schemas"]["ReservationPlayerRequest"][];
        };
        ReservationPlayerRequest: {
            name: string;
            phone?: string;
            /** Format: int64 */
            memberId?: number;
        };
        ReservationDetail: {
            /** Format: int64 */
            id?: number;
            reservationNo?: string;
            /** @enum {string} */
            status?: "PENDING" | "PENDING_PAYMENT" | "PAYING" | "CONFIRMED" | "REFUND_PENDING" | "CANCELLED" | "COMPLETED" | "NO_SHOW" | "FAILED";
            /** Format: int64 */
            memberId?: number;
            memberName?: string;
            memberPhone?: string;
            /** Format: int64 */
            golfCourseId?: number;
            golfCourseName?: string;
            /** Format: int64 */
            teeTimeId?: number;
            teeTime?: components["schemas"]["ReservationTeeTimeSummary"];
            /** Format: date-time */
            playAt?: string;
            /** Format: int32 */
            playerCount?: number;
            greenFeeAmount?: number;
            discountAmount?: number;
            totalAmount?: number;
            paidAmount?: number;
            memo?: string;
            /** Format: date-time */
            reservedAt?: string;
            /** Format: date-time */
            confirmedAt?: string;
            /** Format: date-time */
            cancelledAt?: string;
            cancelReason?: string;
            /** Format: date-time */
            paymentStartedAt?: string;
            /** Format: date-time */
            updatedAt?: string;
            /** Format: int64 */
            version?: number;
            /** Format: int64 */
            roundId?: number;
            players?: components["schemas"]["ReservationPlayerResponse"][];
            payments?: components["schemas"]["ReservationPaymentResponse"][];
            histories?: components["schemas"]["ReservationHistoryResponse"][];
        };
        ReservationHistoryResponse: {
            /** Format: int64 */
            id?: number;
            actionType?: string;
            beforeStatus?: string;
            afterStatus?: string;
            /** Format: int64 */
            beforeTeeTimeId?: number;
            /** Format: int64 */
            afterTeeTimeId?: number;
            beforeAmount?: number;
            afterAmount?: number;
            reason?: string;
            /** Format: int64 */
            actorMemberId?: number;
            /** Format: date-time */
            createdAt?: string;
        };
        ReservationPaymentResponse: {
            /** Format: int64 */
            id?: number;
            paymentType?: string;
            status?: string;
            method?: string;
            pgProvider?: string;
            pgTransactionId?: string;
            erp?: boolean;
            amount?: number;
            /** Format: date-time */
            requestedAt?: string;
            /** Format: date-time */
            completedAt?: string;
            /** Format: date-time */
            refundedAt?: string;
            failureReason?: string;
        };
        ReservationPlayerResponse: {
            /** Format: int64 */
            id?: number;
            /** Format: int32 */
            order?: number;
            name?: string;
            phone?: string;
            /** Format: int64 */
            memberId?: number;
            bookingMember?: boolean;
        };
        ReservationTeeTimeSummary: {
            /** Format: int64 */
            id?: number;
            /** Format: date */
            playDate?: string;
            startTime?: string;
            course?: string;
            holeType?: string;
            /** Format: int32 */
            capacity?: number;
            greenFee?: number;
            status?: string;
        };
        ReservationPaymentRequest: {
            paymentMethod: string;
        };
        ReservationCancelRequest: {
            reason?: string;
        };
        RentalCreateRequest: {
            /** Format: int64 */
            golfCourseId: number;
            /** Format: int64 */
            reservationId?: number;
            /** Format: int64 */
            roundId?: number;
            /** Format: int64 */
            memberId?: number;
            renterName?: string;
            renterPhone?: string;
            memo?: string;
            items: components["schemas"]["RentalItemRequest"][];
        };
        RentalItemRequest: {
            /** Format: int64 */
            rentalEquipmentId: number;
            /** Format: int64 */
            equipmentId?: number;
            /** Format: int32 */
            quantity: number;
            dailyRentalFee?: number;
            /** Format: int32 */
            rentalDays?: number;
            depositAmount?: number;
            conditionOut?: string;
        };
        RentalBalance: {
            rentalFeeTotal?: number;
            rentalFeePaid?: number;
            damageFeeTotal?: number;
            damageFeePaid?: number;
            feeDue?: number;
            feeUnpaid?: number;
            depositTotal?: number;
            depositPaid?: number;
            refunded?: number;
            depositHeld?: number;
            netReceived?: number;
            settlementAmount?: number;
        };
        RentalDetailResponse: {
            /** Format: int64 */
            id?: number;
            rentalNo?: string;
            /** Format: int64 */
            golfCourseId?: number;
            /** Format: int64 */
            reservationId?: number;
            /** Format: int64 */
            roundId?: number;
            /** Format: int64 */
            memberId?: number;
            renterName?: string;
            renterPhone?: string;
            /** @enum {string} */
            status?: "RESERVED" | "RENTED" | "PARTIALLY_RETURNED" | "RETURNED" | "CANCELLED" | "OVERDUE";
            /** Format: date-time */
            rentedAt?: string;
            /** Format: date-time */
            dueAt?: string;
            /** Format: date-time */
            returnedAt?: string;
            rentalFeeTotal?: number;
            depositTotal?: number;
            damageFeeTotal?: number;
            overdue?: boolean;
            /** Format: int64 */
            receivedBy?: number;
            /** Format: int64 */
            returnedTo?: number;
            memo?: string;
            /** Format: date-time */
            createdAt?: string;
            items?: components["schemas"]["RentalItemResponse"][];
            payments?: components["schemas"]["RentalPaymentResponse"][];
            history?: components["schemas"]["RentalHistoryResponse"][];
            balance?: components["schemas"]["RentalBalance"];
        };
        RentalHistoryResponse: {
            /** Format: int64 */
            id?: number;
            /** Format: int64 */
            itemId?: number;
            /** @enum {string} */
            action?: "RESERVED" | "ISSUED" | "RETURNED" | "EXTENDED" | "DAMAGED" | "LOST" | "CANCELLED" | "FEE_CHANGED";
            /** Format: int32 */
            quantity?: number;
            conditionNote?: string;
            /** Format: int64 */
            actorAdminUserId?: number;
            /** Format: date-time */
            occurredAt?: string;
        };
        RentalItemResponse: {
            /** Format: int64 */
            id?: number;
            /** Format: int64 */
            rentalEquipmentId?: number;
            equipmentCode?: string;
            equipmentName?: string;
            /** Format: int64 */
            equipmentId?: number;
            /** Format: int32 */
            quantity?: number;
            /** Format: int32 */
            returnedQuantity?: number;
            /** Format: int32 */
            outstandingQuantity?: number;
            /** Format: int32 */
            damagedQuantity?: number;
            /** Format: int32 */
            lostQuantity?: number;
            dailyRentalFee?: number;
            /** Format: int32 */
            rentalDays?: number;
            rentalFee?: number;
            depositAmount?: number;
            depositTotal?: number;
            damageFee?: number;
            /** @enum {string} */
            status?: "RESERVED" | "RENTED" | "PARTIALLY_RETURNED" | "RETURNED" | "LOST" | "DAMAGED" | "CANCELLED";
            conditionOut?: string;
            conditionIn?: string;
            /** Format: date-time */
            returnedAt?: string;
        };
        RentalPaymentResponse: {
            /** Format: int64 */
            id?: number;
            /** @enum {string} */
            type?: "RENTAL_FEE" | "DEPOSIT" | "DAMAGE_FEE" | "REFUND";
            /** @enum {string} */
            method?: "CASH" | "CARD" | "BANK_TRANSFER" | "KAKAO_PAY" | "NAVER_PAY" | "ETC";
            amount?: number;
            /** @enum {string} */
            status?: "PAID" | "CANCELLED" | "REFUNDED";
            approvalNo?: string;
            /** Format: date-time */
            paidAt?: string;
            /** Format: date-time */
            cancelledAt?: string;
            /** Format: int64 */
            receivedBy?: number;
        };
        RentalReturnItemRequest: {
            /** Format: int64 */
            itemId: number;
            /** Format: int32 */
            returnedQuantity?: number;
            /** Format: int32 */
            damagedQuantity?: number;
            /** Format: int32 */
            lostQuantity?: number;
            conditionIn?: string;
            damageFee?: number;
        };
        RentalReturnRequest: {
            items: components["schemas"]["RentalReturnItemRequest"][];
        };
        RentalPaymentRequest: {
            /** @enum {string} */
            type: "RENTAL_FEE" | "DEPOSIT" | "DAMAGE_FEE" | "REFUND";
            /** @enum {string} */
            method: "CASH" | "CARD" | "BANK_TRANSFER" | "KAKAO_PAY" | "NAVER_PAY" | "ETC";
            amount: number;
            approvalNo?: string;
        };
        RentalReasonRequest: {
            reason?: string;
        };
        RentalIssueItemRequest: {
            /** Format: int64 */
            itemId: number;
            /** Format: int64 */
            equipmentId?: number;
            conditionOut?: string;
        };
        RentalIssueRequest: {
            /** Format: date-time */
            dueAt?: string;
            items?: components["schemas"]["RentalIssueItemRequest"][];
        };
        RentalExtendRequest: {
            /** Format: date-time */
            dueAt: string;
            /** Format: int32 */
            addRentalDays?: number;
            reason?: string;
        };
        RentalMarkOverdueResult: {
            /** Format: int32 */
            count?: number;
            rentalIds?: number[];
        };
        RentalEquipmentCreateRequest: {
            code: string;
            name: string;
            /** @enum {string} */
            category: "CLUB" | "SHOES" | "WEAR" | "BAG" | "UMBRELLA" | "GPS" | "OTHER";
            brand?: string;
            modelName?: string;
            sizeLabel?: string;
            description?: string;
            dailyRentalFee: number;
            depositAmount: number;
            rentable?: boolean;
        };
        RentalStockTransactionRequest: {
            /** @enum {string} */
            type: "STOCK_IN" | "RENT_OUT" | "RETURN" | "MAINTENANCE_OUT" | "MAINTENANCE_IN" | "LOSS" | "ADJUSTMENT";
            /** Format: int32 */
            quantity?: number;
            /** Format: int32 */
            targetAvailable?: number;
            /** @enum {string} */
            lossFrom?: "AVAILABLE" | "MAINTENANCE";
            reason?: string;
        };
        RentalStockResponse: {
            /** Format: int64 */
            stockId?: number;
            /** Format: int64 */
            rentalEquipmentId?: number;
            equipmentCode?: string;
            equipmentName?: string;
            /** @enum {string} */
            category?: "CLUB" | "SHOES" | "WEAR" | "BAG" | "UMBRELLA" | "GPS" | "OTHER";
            sizeLabel?: string;
            active?: boolean;
            rentable?: boolean;
            /** Format: int64 */
            golfCourseId?: number;
            /** Format: int32 */
            totalQuantity?: number;
            /** Format: int32 */
            availableQuantity?: number;
            /** Format: int32 */
            rentedQuantity?: number;
            /** Format: int32 */
            maintenanceQuantity?: number;
            /** Format: date-time */
            updatedAt?: string;
        };
        RentalStockTransactionResult: {
            stock?: components["schemas"]["RentalStockResponse"];
            transaction?: components["schemas"]["RentalStockTxnResponse"];
        };
        RentalStockTxnResponse: {
            /** Format: int64 */
            id?: number;
            /** Format: int64 */
            rentalEquipmentId?: number;
            equipmentCode?: string;
            equipmentName?: string;
            /** Format: int64 */
            golfCourseId?: number;
            /** @enum {string} */
            type?: "STOCK_IN" | "RENT_OUT" | "RETURN" | "MAINTENANCE_OUT" | "MAINTENANCE_IN" | "LOSS" | "ADJUSTMENT";
            /** Format: int32 */
            quantity?: number;
            referenceType?: string;
            /** Format: int64 */
            referenceId?: number;
            reason?: string;
            /** Format: int64 */
            actorAdminUserId?: number;
            /** Format: date-time */
            occurredAt?: string;
        };
        InventoryReceiveLine: {
            /** Format: int64 */
            purchaseOrderItemId: number;
            quantity: number;
        };
        InventoryReceiveRequest: {
            lines: components["schemas"]["InventoryReceiveLine"][];
            /** Format: int64 */
            facilityId?: number;
            memo?: string;
        };
        CrmRedemptionRequest: {
            /** Format: int64 */
            memberId: number;
            /** Format: int64 */
            reservationId?: number;
            baseAmount: number;
        };
        CrmRedemptionResponse: {
            /** Format: int64 */
            id?: number;
            /** Format: int64 */
            promotionId?: number;
            promotionCode?: string;
            /** Format: int64 */
            memberId?: number;
            /** Format: int64 */
            reservationId?: number;
            /** Format: date-time */
            redeemedAt?: string;
            discountAmount?: number;
        };
        HrPayrollCreateRequest: {
            /** Format: int64 */
            staffId: number;
            /** Format: date */
            payPeriod: string;
            baseAmount: number;
            overtimeAmount?: number;
            deductionAmount?: number;
            memo?: string;
        };
        HrPayrollGenerateResponse: {
            /** Format: date */
            payPeriod?: string;
            /** Format: int32 */
            createdCount?: number;
            /** Format: int32 */
            skippedCount?: number;
            created?: components["schemas"]["HrPayrollResponse"][];
        };
        AccountingExpenseRejectRequest: {
            reason?: string;
        };
        AccountingExpensePayRequest: {
            paymentMethod?: string;
        };
        CrmNotificationCreateRequest: {
            /** Format: int64 */
            memberId?: number;
            /** Format: int64 */
            reservationId?: number;
            /** @enum {string} */
            channel: "SMS" | "EMAIL" | "PUSH" | "KAKAO";
            templateCode?: string;
            destination: string;
            message: string;
            /** Format: date-time */
            scheduledAt?: string;
        };
        CrmNotificationResponse: {
            /** Format: int64 */
            id?: number;
            /** Format: int64 */
            memberId?: number;
            /** Format: int64 */
            reservationId?: number;
            /** @enum {string} */
            channel?: "SMS" | "EMAIL" | "PUSH" | "KAKAO";
            templateCode?: string;
            destination?: string;
            message?: string;
            /** @enum {string} */
            status?: "QUEUED" | "SENT" | "FAILED" | "CANCELLED";
            /** Format: date-time */
            scheduledAt?: string;
            /** Format: date-time */
            sentAt?: string;
            providerMessageId?: string;
            errorMessage?: string;
        };
        CrmRetryRequest: {
            /** Format: date-time */
            scheduledAt?: string;
        };
        CrmMarkSentRequest: {
            providerMessageId?: string;
        };
        CrmMarkFailedRequest: {
            errorMessage: string;
            providerMessageId?: string;
        };
        MemberRestrictionRequest: {
            restrictionType: string;
            /** Format: date-time */
            startsAt?: string;
            /** Format: date-time */
            endsAt?: string;
            reason: string;
        };
        MemberRestrictionResponse: {
            /** Format: int64 */
            id?: number;
            /** Format: int64 */
            memberId?: number;
            restrictionType?: string;
            /** Format: date-time */
            startsAt?: string;
            /** Format: date-time */
            endsAt?: string;
            reason?: string;
            active?: boolean;
            /** Format: int64 */
            createdBy?: number;
            /** Format: date-time */
            createdAt?: string;
        };
        LodgingRoomCreateRequest: {
            /** Format: int64 */
            roomTypeId: number;
            roomCode: string;
            roomName?: string;
        };
        LodgingRoomTypeCreateRequest: {
            /** Format: int64 */
            golfCourseId: number;
            roomTypeCode: string;
            roomTypeName: string;
            /** Format: int32 */
            capacity?: number;
            /** Format: int32 */
            dayUseHours?: number;
            dayUseBaseFee?: number;
            overnightBaseFee?: number;
        };
        LodgingBookingCreateRequest: {
            /** Format: int64 */
            lodgingRoomId: number;
            /** @enum {string} */
            bookingType: "DAY_USE" | "OVERNIGHT";
            /** Format: date */
            date: string;
            checkInTime?: string;
            /** Format: int32 */
            dayUseHours?: number;
            /** Format: int32 */
            nights?: number;
            /** Format: int64 */
            memberId?: number;
            guestName?: string;
            guestPhone?: string;
            /** Format: int32 */
            guestCount?: number;
            discountAmount?: number;
            specialRequest?: string;
            tentative?: boolean;
        };
        LodgingBookingCreateResponse: {
            /** Format: int32 */
            count?: number;
            totalAmount?: number;
            bookings?: components["schemas"]["LodgingBookingResponse"][];
        };
        LodgingCancelRequest: {
            reason?: string;
        };
        AccountingVoidRequest: {
            reason?: string;
        };
        InventoryTransactionRequest: {
            /** Format: int64 */
            inventoryItemId: number;
            /** Format: int64 */
            facilityId?: number;
            /** @enum {string} */
            type: "RECEIPT" | "ISSUE" | "ADJUSTMENT" | "RETURN";
            /** @enum {string} */
            direction?: "INCREASE" | "DECREASE";
            quantity: number;
            unitCost?: number;
            referenceNo?: string;
            /** Format: date-time */
            occurredAt?: string;
            memo?: string;
        };
        InventoryTransactionResponse: {
            /** Format: int64 */
            id?: number;
            /** Format: int64 */
            inventoryItemId?: number;
            itemCode?: string;
            itemName?: string;
            /** Format: int64 */
            facilityId?: number;
            /** @enum {string} */
            type?: "RECEIPT" | "ISSUE" | "ADJUSTMENT" | "RETURN";
            quantity?: number;
            signedQuantity?: number;
            adjustment?: boolean;
            unitCost?: number;
            referenceNo?: string;
            /** Format: date-time */
            occurredAt?: string;
            /** Format: int64 */
            actorAdminUserId?: number;
            memo?: string;
        };
        CourseClosureRequest: {
            /** Format: date-time */
            closureStart: string;
            /** Format: date-time */
            closureEnd: string;
            closureType?: string;
            reason: string;
        };
        CourseClosureResponse: {
            /** Format: int64 */
            id?: number;
            /** Format: int64 */
            golfCourseId?: number;
            /** Format: date-time */
            closureStart?: string;
            /** Format: date-time */
            closureEnd?: string;
            closureType?: string;
            reason?: string;
            active?: boolean;
            /** Format: int32 */
            activeReservationCount?: number;
        };
        FileResponse: {
            /** Format: int64 */
            id?: number;
            originalFilename?: string;
            storedFilename?: string;
            fileExtension?: string;
            mimeType?: string;
            /** @enum {string} */
            fileCategory?: "IMAGE" | "DOCUMENT" | "OTHER";
            /** Format: int64 */
            fileSizeBytes?: number;
            checksumSha256?: string;
            /** Format: int32 */
            imageWidth?: number;
            /** Format: int32 */
            imageHeight?: number;
            /** @enum {string} */
            uploadStatus?: "ACTIVE" | "QUARANTINED" | "DELETED";
            storageProvider?: string;
            /** Format: int64 */
            uploadedByMemberId?: number;
            /** Format: int64 */
            uploadedByAdminUserId?: number;
            /** Format: date-time */
            uploadedAt?: string;
            /** Format: date-time */
            deletedAt?: string;
            downloadUrl?: string;
        };
        FacilityUnitCreateRequest: {
            /** Format: int64 */
            facilityId: number;
            /** Format: int64 */
            facilityRoomTypeId: number;
            unitCode: string;
            unitName: string;
            /** Format: int32 */
            capacity?: number;
        };
        FacilityRoomTypeCreateRequest: {
            /** Format: int64 */
            facilityId: number;
            roomTypeCode: string;
            roomTypeName: string;
            /** Format: int32 */
            defaultCapacity?: number;
            hourlyBaseRate: number;
            active?: boolean;
        };
        FacilityBookingCreateRequest: {
            /** Format: int64 */
            facilityUnitId: number;
            /** Format: int64 */
            memberId?: number;
            guestName?: string;
            guestPhone?: string;
            /** Format: date-time */
            startAt: string;
            /** Format: date-time */
            endAt: string;
            /** Format: int32 */
            guestCount?: number;
            discountAmount?: number;
            specialRequest?: string;
            tentative?: boolean;
        };
        FacilityReasonRequest: {
            reason?: string;
        };
        FacilityCreateRequest: {
            /** Format: int64 */
            golfCourseId: number;
            code: string;
            name: string;
            /** @enum {string} */
            type: "MEETING_ROOM" | "BANQUET_HALL";
            active?: boolean;
        };
        EquipmentMaintenanceCompleteRequest: {
            cost?: number;
            vendorName?: string;
        };
        BillingSettlementReopenRequest: {
            reason: string;
        };
        BillingSettlementItemResponse: {
            /** @enum {string} */
            itemType?: "CHARGE" | "PAYMENT";
            itemCode?: string;
            /** Format: int32 */
            itemCount?: number;
            amount?: number;
        };
        BillingSettlementResponse: {
            /** Format: int64 */
            id?: number;
            /** Format: int64 */
            golfCourseId?: number;
            /** Format: date */
            businessDate?: string;
            /** @enum {string} */
            status?: "OPEN" | "CLOSED";
            /** Format: int32 */
            roundCount?: number;
            /** Format: int32 */
            playerCount?: number;
            chargeTotal?: number;
            discountTotal?: number;
            paymentTotal?: number;
            unpaidTotal?: number;
            /** Format: date-time */
            closedAt?: string;
            /** Format: int64 */
            closedBy?: number;
            memo?: string;
            /** Format: int32 */
            activeRoundCount?: number;
            chargeItems?: components["schemas"]["BillingSettlementItemResponse"][];
            paymentItems?: components["schemas"]["BillingSettlementItemResponse"][];
            /** Format: date-time */
            createdAt?: string;
            /** Format: date-time */
            updatedAt?: string;
        };
        BillingSettlementCloseRequest: {
            memo?: string;
        };
        BillingSettlementCalculateRequest: {
            /** Format: int64 */
            golfCourseId: number;
            /** Format: date */
            businessDate: string;
            memo?: string;
        };
        CourseCreateRequest: {
            /** Format: int64 */
            golfCourseId: number;
            courseCode: string;
            courseName: string;
            /** Format: int32 */
            holeCount?: number;
            /** Format: int32 */
            sortOrder?: number;
        };
        ResourceCartCreateRequest: {
            /** Format: int64 */
            golfCourseId: number;
            cartNo: string;
            /** Format: int32 */
            seatCount?: number;
            /** Format: date */
            purchaseDate?: string;
            memo?: string;
        };
        ResourceCaddieCreateRequest: {
            /** Format: int64 */
            golfCourseId: number;
            caddieNo: string;
            name: string;
            phone?: string;
            grade?: string;
            /** Format: date */
            hiredOn?: string;
            memo?: string;
        };
        BoardCreateRequest: {
            /** @enum {string} */
            type: "NOTICE" | "EVENT" | "FAQ" | "INQUIRY";
            title: string;
            content: string;
            /** @enum {string} */
            visibility?: "PUBLIC" | "PRIVATE" | "ADMIN_ONLY";
            /** @enum {string} */
            postStatus?: "DRAFT" | "PUBLISHED" | "HIDDEN" | "CLOSED";
            pinned?: boolean;
            /** Format: int32 */
            displayOrder?: number;
            /** Format: date-time */
            publishStartAt?: string;
            /** Format: date-time */
            publishEndAt?: string;
            /** Format: date-time */
            eventStartAt?: string;
            /** Format: date-time */
            eventEndAt?: string;
            inquiryCategory?: string;
            /** Format: int64 */
            memberId?: number;
            guestName?: string;
            guestPhone?: string;
            /** Format: email */
            guestEmail?: string;
            /** Format: int64 */
            reservationId?: number;
            answerContent?: string;
            files?: components["schemas"]["BoardAttachmentRequest"][];
        };
        BoardAnswerRequest: {
            answerContent: string;
        };
        SystemRefreshRequest: {
            refreshToken: string;
        };
        SystemMe: {
            /** Format: int64 */
            id?: number;
            username?: string;
            displayName?: string;
            role?: string;
            admin?: boolean;
            permissions?: string[];
        };
        SystemTokenResponse: {
            tokenType?: string;
            accessToken?: string;
            /** Format: int64 */
            accessTokenExpiresIn?: number;
            refreshToken?: string;
            /** Format: int64 */
            refreshTokenExpiresIn?: number;
            user?: components["schemas"]["SystemMe"];
        };
        SystemChangePasswordRequest: {
            currentPassword: string;
            newPassword: string;
        };
        SystemLoginRequest: {
            username: string;
            password: string;
        };
        SystemAdminUserCreateRequest: {
            username: string;
            password: string;
            displayName: string;
            role: string;
            /** Format: email */
            email?: string;
            phone?: string;
            department?: string;
            roleIds?: number[];
        };
        SystemResetPasswordRequest: {
            newPassword: string;
        };
        StoreMenuAvailabilityRequest: {
            available: boolean;
        };
        StoreMenuCategoryActiveRequest: {
            active: boolean;
        };
        StoreStatusRequest: {
            /** @enum {string} */
            status: "ACTIVE" | "INACTIVE" | "SUSPENDED" | "CLOSED";
            reason?: string;
        };
        TeeTimeStatusRequest: {
            /** @enum {string} */
            status: "OPEN" | "BOOKED" | "BLOCKED" | "CLOSED";
        };
        StoreOrderStatusRequest: {
            /** @enum {string} */
            status: "PLACED" | "ACCEPTED" | "PREPARING" | "READY" | "COMPLETED" | "CANCELLED";
        };
        StoreOrderItemStatusRequest: {
            /** @enum {string} */
            status: "ORDERED" | "PREPARING" | "READY" | "SERVED" | "CANCELLED";
        };
        StoreActiveRequest: {
            active: boolean;
        };
        HrStaffStatusRequest: {
            /** @enum {string} */
            status: "ACTIVE" | "ON_LEAVE" | "RESIGNED";
        };
        ReservationMemoRequest: {
            memo?: string;
        };
        RentalItemFeeRequest: {
            dailyRentalFee?: number;
            /** Format: int32 */
            rentalDays?: number;
            damageFee?: number;
            reason?: string;
        };
        RentalEquipmentFlagsRequest: {
            active: boolean;
            rentable: boolean;
        };
        CrmActiveRequest: {
            active: boolean;
        };
        MemberStatusRequest: {
            /** @enum {string} */
            status: "ACTIVE" | "SUSPENDED" | "WITHDRAWN";
            reason?: string;
        };
        LodgingRoomStatusRequest: {
            /** @enum {string} */
            status: "AVAILABLE" | "CLEANING" | "MAINTENANCE" | "CLOSED";
        };
        LodgingPaymentStatusRequest: {
            /** @enum {string} */
            paymentStatus: "UNPAID" | "PARTIAL" | "PAID" | "REFUNDED";
            memo?: string;
        };
        InventoryActiveRequest: {
            active: boolean;
        };
        CourseGolfCourseStatusRequest: {
            /** @enum {string} */
            status: "OPEN" | "CLOSED";
            active?: boolean;
        };
        FacilityUnitStatusRequest: {
            /** @enum {string} */
            status: "AVAILABLE" | "MAINTENANCE" | "CLOSED";
            reason?: string;
        };
        FacilityUnitStatusResponse: {
            unit?: components["schemas"]["FacilityUnitResponse"];
            /** Format: int64 */
            upcomingBookingCount?: number;
            warning?: string;
        };
        FacilityActiveRequest: {
            active: boolean;
            reason?: string;
        };
        FacilityPaymentStatusRequest: {
            /** @enum {string} */
            paymentStatus: "UNPAID" | "PARTIAL" | "PAID" | "REFUNDED";
            memo?: string;
        };
        EquipmentStatusRequest: {
            /** @enum {string} */
            status: "AVAILABLE" | "IN_USE" | "MAINTENANCE" | "RETIRED";
        };
        CourseStatusRequest: {
            /** @enum {string} */
            status: "OPEN" | "MAINTENANCE" | "CLOSED";
            active?: boolean;
        };
        ResourceCartStatusRequest: {
            /** @enum {string} */
            status: "ACTIVE" | "MAINTENANCE" | "RETIRED";
        };
        ResourceCaddieStatusRequest: {
            /** @enum {string} */
            status: "ACTIVE" | "ON_LEAVE" | "RETIRED";
        };
        BoardPostStatusRequest: {
            /** @enum {string} */
            status: "DRAFT" | "PUBLISHED" | "HIDDEN" | "CLOSED";
        };
        BoardInquiryStatusRequest: {
            /** @enum {string} */
            status: "RECEIVED" | "IN_PROGRESS" | "ANSWERED" | "CLOSED";
        };
        SystemActiveRequest: {
            active: boolean;
        };
        PageResultStoreTenantStoreResponse: {
            items?: components["schemas"]["StoreTenantStoreResponse"][];
            /** Format: int32 */
            page?: number;
            /** Format: int32 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        StoreMenuBoardCategory: {
            /** Format: int64 */
            categoryId?: number;
            categoryName?: string;
            items?: components["schemas"]["StoreMenuBoardItem"][];
        };
        StoreMenuBoardItem: {
            /** Format: int64 */
            id?: number;
            menuCode?: string;
            menuName?: string;
            description?: string;
            salePrice?: number;
            /** Format: int64 */
            menuImageFileId?: number;
        };
        StoreMenuBoardResponse: {
            /** Format: int64 */
            storeId?: number;
            storeName?: string;
            /** @enum {string} */
            storeStatus?: "ACTIVE" | "INACTIVE" | "SUSPENDED" | "CLOSED";
            orderable?: boolean;
            categories?: components["schemas"]["StoreMenuBoardCategory"][];
        };
        TeeTimeBoard: {
            /** Format: int64 */
            golfCourseId?: number;
            /** Format: date */
            from?: string;
            /** Format: date */
            to?: string;
            /** Format: int32 */
            total?: number;
            /** Format: int32 */
            open?: number;
            /** Format: int32 */
            booked?: number;
            /** Format: int32 */
            blocked?: number;
            /** Format: int32 */
            closed?: number;
            items?: components["schemas"]["TeeTimeResponse"][];
        };
        PageResultStoreOrderRow: {
            items?: components["schemas"]["StoreOrderRow"][];
            /** Format: int32 */
            page?: number;
            /** Format: int32 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        StoreOrderRow: {
            /** Format: int64 */
            id?: number;
            orderNo?: string;
            /** Format: int64 */
            storeId?: number;
            storeName?: string;
            /** Format: int64 */
            memberId?: number;
            /** Format: int64 */
            roundId?: number;
            customerName?: string;
            customerPhone?: string;
            /** @enum {string} */
            orderType?: "DINE_IN" | "TAKEOUT";
            /** @enum {string} */
            status?: "PLACED" | "ACCEPTED" | "PREPARING" | "READY" | "COMPLETED" | "CANCELLED";
            /** @enum {string} */
            paymentStatus?: "UNPAID" | "PAID" | "REFUNDED";
            subtotal?: number;
            discountAmount?: number;
            totalAmount?: number;
            /** Format: int64 */
            itemCount?: number;
            /** Format: date-time */
            orderedAt?: string;
            /** Format: date-time */
            paidAt?: string;
            /** Format: date-time */
            completedAt?: string;
            /** Format: date-time */
            cancelledAt?: string;
        };
        StoreOrderDailySales: {
            /** Format: date */
            date?: string;
            /** Format: int64 */
            orderCount?: number;
            /** Format: int64 */
            cancelledCount?: number;
            /** Format: int64 */
            paidCount?: number;
            paidTotal?: number;
            /** Format: int64 */
            refundedCount?: number;
            refundedTotal?: number;
        };
        StoreOrderStoreSales: {
            /** Format: int64 */
            storeId?: number;
            storeCode?: string;
            storeName?: string;
            /** Format: int64 */
            golfCourseId?: number;
            /** Format: int64 */
            orderCount?: number;
            /** Format: int64 */
            cancelledCount?: number;
            /** Format: int64 */
            paidCount?: number;
            paidTotal?: number;
            /** Format: int64 */
            refundedCount?: number;
            refundedTotal?: number;
            days?: components["schemas"]["StoreOrderDailySales"][];
        };
        StoreOrderStoreSalesSummaryResponse: {
            /** Format: date */
            from?: string;
            /** Format: date */
            to?: string;
            /** Format: int64 */
            orderCount?: number;
            /** Format: int64 */
            cancelledCount?: number;
            /** Format: int64 */
            paidCount?: number;
            paidTotal?: number;
            /** Format: int64 */
            refundedCount?: number;
            refundedTotal?: number;
            stores?: components["schemas"]["StoreOrderStoreSales"][];
        };
        PageResultStoreBrandResponse: {
            items?: components["schemas"]["StoreBrandResponse"][];
            /** Format: int32 */
            page?: number;
            /** Format: int32 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        PageResultHrStaffResponse: {
            items?: components["schemas"]["HrStaffResponse"][];
            /** Format: int32 */
            page?: number;
            /** Format: int32 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        PageResultHrShiftResponse: {
            items?: components["schemas"]["HrShiftResponse"][];
            /** Format: int32 */
            page?: number;
            /** Format: int32 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        PageResultBillingServiceFeeResponse: {
            items?: components["schemas"]["BillingServiceFeeResponse"][];
            /** Format: int32 */
            page?: number;
            /** Format: int32 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        PageResultRoundSummary: {
            items?: components["schemas"]["RoundSummary"][];
            /** Format: int32 */
            page?: number;
            /** Format: int32 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        RoundSummary: {
            /** Format: int64 */
            id?: number;
            roundNo?: string;
            /** Format: int64 */
            golfCourseId?: number;
            /** Format: int64 */
            reservationId?: number;
            /** Format: date */
            playDate?: string;
            teeOffTime?: string;
            /** Format: int32 */
            plannedHoles?: number;
            /** @enum {string} */
            status?: "CHECKED_IN" | "PLAYING" | "FINISHED" | "CANCELLED";
            /** Format: int64 */
            currentCourseId?: number;
            currentCourseName?: string;
            /** @enum {string} */
            settlementStatus?: "UNPAID" | "PARTIAL" | "PAID";
            /** Format: int32 */
            playerCount?: number;
            playerNames?: string[];
            /** Format: date-time */
            checkedInAt?: string;
            /** Format: date-time */
            startedAt?: string;
            /** Format: date-time */
            finishedAt?: string;
        };
        BillingBillLine: {
            /** Format: int64 */
            roundPlayerId?: number;
            playerName?: string;
            chargeTotal?: number;
            paidTotal?: number;
            balance?: number;
        };
        BillingBillResponse: {
            /** Format: int64 */
            roundId?: number;
            roundNo?: string;
            /** @enum {string} */
            roundStatus?: "CHECKED_IN" | "PLAYING" | "FINISHED" | "CANCELLED";
            /** @enum {string} */
            settlementStatus?: "UNPAID" | "PARTIAL" | "PAID";
            settlementClosed?: boolean;
            summary?: components["schemas"]["BillingBillSummary"];
            lines?: components["schemas"]["BillingBillLine"][];
            charges?: components["schemas"]["BillingChargeResponse"][];
            payments?: components["schemas"]["BillingPaymentResponse"][];
        };
        RoundEventResponse: {
            /** Format: int64 */
            id?: number;
            /** @enum {string} */
            type?: "CHECK_IN" | "PLAYER_ADDED" | "PLAYER_REMOVED" | "START" | "COURSE_CHANGED" | "CADDIE_ASSIGNED" | "CADDIE_RELEASED" | "CART_ASSIGNED" | "CART_RELEASED" | "SCORE_RECORDED" | "CHARGE_ADDED" | "CHARGE_VOIDED" | "PAYMENT_RECEIVED" | "PAYMENT_CANCELLED" | "FINISH" | "CANCEL";
            /** Format: int64 */
            courseId?: number;
            /** Format: int64 */
            roundPlayerId?: number;
            message?: string;
            /** Format: int64 */
            actorAdminUserId?: number;
            /** Format: date-time */
            occurredAt?: string;
        };
        RoundBoardItem: {
            /** Format: int64 */
            roundId?: number;
            roundNo?: string;
            teeOffTime?: string;
            /** Format: int32 */
            plannedHoles?: number;
            /** @enum {string} */
            status?: "CHECKED_IN" | "PLAYING" | "FINISHED" | "CANCELLED";
            /** Format: int64 */
            currentCourseId?: number;
            currentCourseName?: string;
            /** Format: int32 */
            currentSeqNo?: number;
            /** Format: date-time */
            checkedInAt?: string;
            /** Format: date-time */
            startedAt?: string;
            /** Format: date-time */
            finishedAt?: string;
            /** Format: int64 */
            elapsedMinutes?: number;
            playerNames?: string[];
            /** Format: int32 */
            activePlayerCount?: number;
            caddies?: string[];
            carts?: string[];
            /** @enum {string} */
            settlementStatus?: "UNPAID" | "PARTIAL" | "PAID";
        };
        RoundBoardResponse: {
            /** Format: int64 */
            golfCourseId?: number;
            /** Format: date */
            date?: string;
            /** Format: int32 */
            checkedInCount?: number;
            /** Format: int32 */
            playingCount?: number;
            /** Format: int32 */
            finishedCount?: number;
            rounds?: components["schemas"]["RoundBoardItem"][];
        };
        PageResultReservationRow: {
            items?: components["schemas"]["ReservationRow"][];
            /** Format: int32 */
            page?: number;
            /** Format: int32 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        ReservationRow: {
            /** Format: int64 */
            id?: number;
            reservationNo?: string;
            /** Format: int64 */
            memberId?: number;
            memberName?: string;
            memberPhone?: string;
            /** Format: int64 */
            golfCourseId?: number;
            golfCourseName?: string;
            /** Format: int64 */
            teeTimeId?: number;
            course?: string;
            /** Format: date-time */
            playAt?: string;
            /** Format: int32 */
            playerCount?: number;
            /** @enum {string} */
            status?: "PENDING" | "PENDING_PAYMENT" | "PAYING" | "CONFIRMED" | "REFUND_PENDING" | "CANCELLED" | "COMPLETED" | "NO_SHOW" | "FAILED";
            totalAmount?: number;
            /** Format: date-time */
            reservedAt?: string;
        };
        PageResultRentalSummaryResponse: {
            items?: components["schemas"]["RentalSummaryResponse"][];
            /** Format: int32 */
            page?: number;
            /** Format: int32 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        RentalSummaryResponse: {
            /** Format: int64 */
            id?: number;
            rentalNo?: string;
            /** Format: int64 */
            golfCourseId?: number;
            /** Format: int64 */
            reservationId?: number;
            /** Format: int64 */
            roundId?: number;
            /** Format: int64 */
            memberId?: number;
            renterName?: string;
            renterPhone?: string;
            /** @enum {string} */
            status?: "RESERVED" | "RENTED" | "PARTIALLY_RETURNED" | "RETURNED" | "CANCELLED" | "OVERDUE";
            /** Format: date-time */
            rentedAt?: string;
            /** Format: date-time */
            dueAt?: string;
            /** Format: date-time */
            returnedAt?: string;
            rentalFeeTotal?: number;
            depositTotal?: number;
            damageFeeTotal?: number;
            overdue?: boolean;
            memo?: string;
            /** Format: date-time */
            createdAt?: string;
        };
        PageResultRentalEquipmentResponse: {
            items?: components["schemas"]["RentalEquipmentResponse"][];
            /** Format: int32 */
            page?: number;
            /** Format: int32 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        PageResultRentalStockTxnResponse: {
            items?: components["schemas"]["RentalStockTxnResponse"][];
            /** Format: int32 */
            page?: number;
            /** Format: int32 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        InventoryPoSummary: {
            /** Format: int64 */
            id?: number;
            poNo?: string;
            vendorName?: string;
            /** Format: date */
            orderedAt?: string;
            /** Format: date */
            expectedAt?: string;
            /** @enum {string} */
            status?: "DRAFT" | "ORDERED" | "PARTIAL" | "RECEIVED" | "CANCELLED";
            totalAmount?: number;
            /** Format: int64 */
            createdBy?: number;
        };
        PageResultInventoryPoSummary: {
            items?: components["schemas"]["InventoryPoSummary"][];
            /** Format: int32 */
            page?: number;
            /** Format: int32 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        PageResultCrmPromotionResponse: {
            items?: components["schemas"]["CrmPromotionResponse"][];
            /** Format: int32 */
            page?: number;
            /** Format: int32 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        PageResultCrmRedemptionResponse: {
            items?: components["schemas"]["CrmRedemptionResponse"][];
            /** Format: int32 */
            page?: number;
            /** Format: int32 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        CrmPromotionQuote: {
            valid?: boolean;
            message?: string;
            /** Format: int64 */
            promotionId?: number;
            code?: string;
            name?: string;
            /** @enum {string} */
            discountType?: "AMOUNT" | "PERCENT";
            discountValue?: number;
            baseAmount?: number;
            discountAmount?: number;
            finalAmount?: number;
        };
        SystemPermissionResponse: {
            /** Format: int64 */
            id?: number;
            code?: string;
            name?: string;
            moduleCode?: string;
        };
        PageResultHrPayrollResponse: {
            items?: components["schemas"]["HrPayrollResponse"][];
            /** Format: int32 */
            page?: number;
            /** Format: int32 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        PageResultPaymentResponse: {
            items?: components["schemas"]["PaymentResponse"][];
            /** Format: int32 */
            page?: number;
            /** Format: int32 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        PaymentResponse: {
            /** Format: int64 */
            id?: number;
            /** Format: int64 */
            reservationId?: number;
            reservationNo?: string;
            memberName?: string;
            /** @enum {string} */
            type?: "PAYMENT" | "REFUND";
            /** @enum {string} */
            status?: "READY" | "PENDING" | "SUCCEEDED" | "PAID" | "FAILED" | "CANCELLED" | "REFUNDED";
            method?: string;
            pgProvider?: string;
            pgTransactionId?: string;
            erp?: boolean;
            amount?: number;
            /** Format: date-time */
            requestedAt?: string;
            /** Format: date-time */
            completedAt?: string;
            /** Format: date-time */
            refundedAt?: string;
            failureReason?: string;
        };
        PaymentDetail: {
            payment?: components["schemas"]["PaymentResponse"];
            reservation?: components["schemas"]["PaymentReservationSummary"];
        };
        PaymentReservationSummary: {
            /** Format: int64 */
            reservationId?: number;
            reservationNo?: string;
            reservationStatus?: string;
            /** Format: int64 */
            memberId?: number;
            memberName?: string;
            memberPhone?: string;
            totalAmount?: number;
            /** Format: date-time */
            playAt?: string;
        };
        PageResultAccountingExpenseResponse: {
            items?: components["schemas"]["AccountingExpenseResponse"][];
            /** Format: int32 */
            page?: number;
            /** Format: int32 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        PageResultCrmNotificationResponse: {
            items?: components["schemas"]["CrmNotificationResponse"][];
            /** Format: int32 */
            page?: number;
            /** Format: int32 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        PageResultMemberResponse: {
            items?: components["schemas"]["MemberResponse"][];
            /** Format: int32 */
            page?: number;
            /** Format: int32 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        MemberReservationRow: {
            /** Format: int64 */
            reservationId?: number;
            reservationNo?: string;
            /** Format: int64 */
            teeTimeId?: number;
            /** Format: int64 */
            golfCourseId?: number;
            golfCourseName?: string;
            /** Format: date-time */
            playAt?: string;
            /** Format: int32 */
            playerCount?: number;
            status?: string;
            totalAmount?: number;
            /** Format: date-time */
            reservedAt?: string;
            /** Format: date-time */
            cancelledAt?: string;
        };
        PageResultMemberReservationRow: {
            items?: components["schemas"]["MemberReservationRow"][];
            /** Format: int32 */
            page?: number;
            /** Format: int32 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        PageResultLodgingRoomResponse: {
            items?: components["schemas"]["LodgingRoomResponse"][];
            /** Format: int32 */
            page?: number;
            /** Format: int32 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        LodgingAvailableRoomResponse: {
            room?: components["schemas"]["LodgingRoomResponse"];
            /** @enum {string} */
            bookingType?: "DAY_USE" | "OVERNIGHT";
            /** Format: date-time */
            scheduledCheckInAt?: string;
            /** Format: date-time */
            scheduledCheckOutAt?: string;
            /** Format: int32 */
            nights?: number;
            /** Format: int32 */
            dayUseHours?: number;
            rateAmount?: number;
            totalAmount?: number;
        };
        PageResultLodgingBookingResponse: {
            items?: components["schemas"]["LodgingBookingResponse"][];
            /** Format: int32 */
            page?: number;
            /** Format: int32 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        LodgingCalendarBooking: {
            /** Format: int64 */
            id?: number;
            bookingNo?: string;
            /** @enum {string} */
            bookingType?: "DAY_USE" | "OVERNIGHT";
            guestName?: string;
            /** Format: date-time */
            scheduledCheckInAt?: string;
            /** Format: date-time */
            scheduledCheckOutAt?: string;
            /** @enum {string} */
            status?: "PENDING" | "CONFIRMED" | "CHECKED_IN" | "CHECKED_OUT" | "CANCELLED" | "NO_SHOW";
            /** @enum {string} */
            paymentStatus?: "UNPAID" | "PARTIAL" | "PAID" | "REFUNDED";
            totalAmount?: number;
        };
        LodgingCalendarResponse: {
            /** Format: int64 */
            golfCourseId?: number;
            /** Format: int64 */
            roomTypeId?: number;
            /** Format: date */
            from?: string;
            /** Format: date */
            to?: string;
            rooms?: components["schemas"]["LodgingCalendarRoom"][];
        };
        LodgingCalendarRoom: {
            /** Format: int64 */
            lodgingRoomId?: number;
            roomCode?: string;
            roomName?: string;
            /** Format: int64 */
            roomTypeId?: number;
            roomTypeCode?: string;
            roomTypeName?: string;
            /** @enum {string} */
            status?: "AVAILABLE" | "CLEANING" | "MAINTENANCE" | "CLOSED";
            bookings?: components["schemas"]["LodgingCalendarBooking"][];
        };
        AccountingJournalEntrySummary: {
            /** Format: int64 */
            id?: number;
            /** Format: int64 */
            golfCourseId?: number;
            entryNo?: string;
            /** Format: date */
            businessDate?: string;
            description?: string;
            sourceType?: string;
            /** Format: int64 */
            sourceId?: number;
            /** @enum {string} */
            status?: "DRAFT" | "POSTED" | "VOID";
            totalDebit?: number;
            totalCredit?: number;
            /** Format: int64 */
            createdBy?: number;
            /** Format: date-time */
            postedAt?: string;
            /** Format: date-time */
            createdAt?: string;
        };
        PageResultAccountingJournalEntrySummary: {
            items?: components["schemas"]["AccountingJournalEntrySummary"][];
            /** Format: int32 */
            page?: number;
            /** Format: int32 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        AccountingTrialBalanceResponse: {
            /** Format: int64 */
            golfCourseId?: number;
            /** Format: date */
            from?: string;
            /** Format: date */
            to?: string;
            rows?: components["schemas"]["AccountingTrialBalanceRow"][];
            debitTotal?: number;
            creditTotal?: number;
            balanced?: boolean;
        };
        AccountingTrialBalanceRow: {
            /** Format: int64 */
            accountId?: number;
            accountCode?: string;
            accountName?: string;
            /** @enum {string} */
            accountType?: "ASSET" | "LIABILITY" | "EQUITY" | "REVENUE" | "EXPENSE";
            debitTotal?: number;
            creditTotal?: number;
            balance?: number;
        };
        PageResultInventoryTransactionResponse: {
            items?: components["schemas"]["InventoryTransactionResponse"][];
            /** Format: int32 */
            page?: number;
            /** Format: int32 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        PageResultInventoryItemResponse: {
            items?: components["schemas"]["InventoryItemResponse"][];
            /** Format: int32 */
            page?: number;
            /** Format: int32 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        PageResultFileResponse: {
            items?: components["schemas"]["FileResponse"][];
            /** Format: int32 */
            page?: number;
            /** Format: int32 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        FeeQuote: {
            /** Format: int64 */
            golfCourseId?: number;
            /** Format: date */
            date?: string;
            time?: string;
            /** Format: int64 */
            policyId?: number;
            policyName?: string;
            baseFee?: number;
            discountAmount?: number;
            netFee?: number;
        };
        PageResultFacilityUnitResponse: {
            items?: components["schemas"]["FacilityUnitResponse"][];
            /** Format: int32 */
            page?: number;
            /** Format: int32 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        FacilityAvailableUnitResponse: {
            unit?: components["schemas"]["FacilityUnitResponse"];
            /** Format: int64 */
            facilityRoomTypeId?: number;
            roomTypeName?: string;
            hourlyRate?: number;
            bookingHours?: number;
            estimatedBaseAmount?: number;
        };
        PageResultFacilityBookingResponse: {
            items?: components["schemas"]["FacilityBookingResponse"][];
            /** Format: int32 */
            page?: number;
            /** Format: int32 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        FacilityCalendarBooking: {
            /** Format: int64 */
            id?: number;
            bookingNo?: string;
            /** @enum {string} */
            status?: "PENDING" | "CONFIRMED" | "CHECKED_IN" | "CHECKED_OUT" | "CANCELLED" | "NO_SHOW";
            /** Format: date-time */
            startAt?: string;
            /** Format: date-time */
            endAt?: string;
            bookingHours?: number;
            guestName?: string;
            /** Format: int32 */
            guestCount?: number;
            /** @enum {string} */
            paymentStatus?: "UNPAID" | "PARTIAL" | "PAID" | "REFUNDED";
        };
        FacilityCalendarResponse: {
            /** Format: int64 */
            facilityId?: number;
            facilityCode?: string;
            facilityName?: string;
            /** @enum {string} */
            facilityType?: "MEETING_ROOM" | "BANQUET_HALL";
            facilityActive?: boolean;
            /** Format: date */
            from?: string;
            /** Format: date */
            to?: string;
            units?: components["schemas"]["FacilityCalendarUnit"][];
        };
        FacilityCalendarUnit: {
            /** Format: int64 */
            unitId?: number;
            unitCode?: string;
            unitName?: string;
            /** Format: int64 */
            facilityRoomTypeId?: number;
            roomTypeName?: string;
            /** Format: int32 */
            capacity?: number;
            /** @enum {string} */
            status?: "AVAILABLE" | "MAINTENANCE" | "CLOSED";
            bookings?: components["schemas"]["FacilityCalendarBooking"][];
        };
        PageResultFacilityResponse: {
            items?: components["schemas"]["FacilityResponse"][];
            /** Format: int32 */
            page?: number;
            /** Format: int32 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        PageResultEquipmentResponse: {
            items?: components["schemas"]["EquipmentResponse"][];
            /** Format: int32 */
            page?: number;
            /** Format: int32 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        PageResultEquipmentMaintenanceResponse: {
            items?: components["schemas"]["EquipmentMaintenanceResponse"][];
            /** Format: int32 */
            page?: number;
            /** Format: int32 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        DashboardRecentReservation: {
            /** Format: int64 */
            id?: number;
            reservationNo?: string;
            memberName?: string;
            golfCourseName?: string;
            /** Format: date-time */
            playAt?: string;
            /** Format: int32 */
            playerCount?: number;
            status?: string;
            /** Format: date-time */
            reservedAt?: string;
        };
        DashboardReservationStats: {
            /** Format: int64 */
            total?: number;
            /** Format: int64 */
            players?: number;
            byStatus?: {
                [key: string]: number;
            };
        };
        DashboardRevenue: {
            reservationPayments?: number;
            roundPayments?: number;
            total?: number;
        };
        DashboardRoundStats: {
            /** Format: int64 */
            checkedIn?: number;
            /** Format: int64 */
            playing?: number;
            /** Format: int64 */
            finished?: number;
            /** Format: int64 */
            cancelled?: number;
            /** Format: int64 */
            inProgress?: number;
        };
        DashboardSummary: {
            /** Format: date */
            date?: string;
            reservations?: components["schemas"]["DashboardReservationStats"];
            teeTimes?: components["schemas"]["DashboardTeeTimeStats"];
            rounds?: components["schemas"]["DashboardRoundStats"];
            revenue?: components["schemas"]["DashboardRevenue"];
            /** Format: int64 */
            pendingReservations?: number;
            /** Format: int64 */
            activeMembers?: number;
            recentReservations?: components["schemas"]["DashboardRecentReservation"][];
        };
        DashboardTeeTimeStats: {
            /** Format: int64 */
            total?: number;
            /** Format: int64 */
            open?: number;
            /** Format: int64 */
            booked?: number;
            /** Format: int64 */
            blocked?: number;
            /** Format: int64 */
            closed?: number;
            occupancyRate?: number;
        };
        BillingSettlementSummary: {
            /** Format: int64 */
            id?: number;
            /** Format: int64 */
            golfCourseId?: number;
            /** Format: date */
            businessDate?: string;
            /** @enum {string} */
            status?: "OPEN" | "CLOSED";
            /** Format: int32 */
            roundCount?: number;
            /** Format: int32 */
            playerCount?: number;
            chargeTotal?: number;
            discountTotal?: number;
            paymentTotal?: number;
            unpaidTotal?: number;
            /** Format: date-time */
            closedAt?: string;
            /** Format: int64 */
            closedBy?: number;
            memo?: string;
            /** Format: date-time */
            updatedAt?: string;
        };
        PageResultBillingSettlementSummary: {
            items?: components["schemas"]["BillingSettlementSummary"][];
            /** Format: int32 */
            page?: number;
            /** Format: int32 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        PageResultResourceCartResponse: {
            items?: components["schemas"]["ResourceCartResponse"][];
            /** Format: int32 */
            page?: number;
            /** Format: int32 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        PageResultResourceCaddieResponse: {
            items?: components["schemas"]["ResourceCaddieResponse"][];
            /** Format: int32 */
            page?: number;
            /** Format: int32 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        BoardRow: {
            /** Format: int64 */
            id?: number;
            /** @enum {string} */
            type?: "NOTICE" | "EVENT" | "FAQ" | "INQUIRY";
            title?: string;
            /** @enum {string} */
            postStatus?: "DRAFT" | "PUBLISHED" | "HIDDEN" | "CLOSED";
            /** @enum {string} */
            visibility?: "PUBLIC" | "PRIVATE" | "ADMIN_ONLY";
            inquiryCategory?: string;
            /** @enum {string} */
            inquiryStatus?: "RECEIVED" | "IN_PROGRESS" | "ANSWERED" | "CLOSED";
            /** @enum {string} */
            answerStatus?: "NOT_REQUIRED" | "WAITING" | "ANSWERED";
            pinned?: boolean;
            /** Format: int32 */
            displayOrder?: number;
            /** Format: int64 */
            viewCount?: number;
            authorType?: string;
            authorName?: string;
            /** Format: int32 */
            attachmentCount?: number;
            /** Format: date-time */
            publishStartAt?: string;
            /** Format: date-time */
            publishEndAt?: string;
            /** Format: date-time */
            eventStartAt?: string;
            /** Format: date-time */
            eventEndAt?: string;
            /** Format: date-time */
            answeredAt?: string;
            /** Format: date-time */
            createdAt?: string;
            /** Format: date-time */
            updatedAt?: string;
            /** Format: date-time */
            deletedAt?: string;
        };
        PageResultBoardRow: {
            items?: components["schemas"]["BoardRow"][];
            /** Format: int32 */
            page?: number;
            /** Format: int32 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        BoardInquirySummary: {
            /** Format: int64 */
            received?: number;
            /** Format: int64 */
            inProgress?: number;
            /** Format: int64 */
            answered?: number;
            /** Format: int64 */
            closed?: number;
            /** Format: int64 */
            total?: number;
        };
        AuditLogResponse: {
            /** Format: int64 */
            id?: number;
            actorUsername?: string;
            action?: string;
            entityType?: string;
            /** Format: int64 */
            entityId?: number;
            details?: components["schemas"]["JsonNode"];
            /** Format: date-time */
            createdAt?: string;
        };
        JsonNode: unknown;
        PageResultAuditLogResponse: {
            items?: components["schemas"]["AuditLogResponse"][];
            /** Format: int32 */
            page?: number;
            /** Format: int32 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        PageResultSystemAdminUserResponse: {
            items?: components["schemas"]["SystemAdminUserResponse"][];
            /** Format: int32 */
            page?: number;
            /** Format: int32 */
            size?: number;
            /** Format: int64 */
            total?: number;
        };
        AccountingAccountNode: {
            /** Format: int64 */
            id?: number;
            code?: string;
            name?: string;
            /** @enum {string} */
            type?: "ASSET" | "LIABILITY" | "EQUITY" | "REVENUE" | "EXPENSE";
            /** Format: int64 */
            parentAccountId?: number;
            active?: boolean;
            children?: components["schemas"]["AccountingAccountNode"][];
        };
    };
    responses: never;
    parameters: never;
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    item: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                storeId: number;
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["StoreMenuItemResponse"];
                };
            };
        };
    };
    updateItem: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                storeId: number;
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["StoreMenuItemUpdateRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["StoreMenuItemResponse"];
                };
            };
        };
    };
    updateCategory: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                storeId: number;
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["StoreMenuCategoryRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["StoreMenuCategoryResponse"];
                };
            };
        };
    };
    store: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["StoreTenantStoreResponse"];
                };
            };
        };
    };
    updateStore: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["StoreTenantStoreUpdateRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["StoreTenantStoreResponse"];
                };
            };
        };
    };
    get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["TeeTimeResponse"];
                };
            };
        };
    };
    update: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["TeeTimeUpdateRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["TeeTimeResponse"];
                };
            };
        };
    };
    delete: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    brand: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["StoreBrandResponse"];
                };
            };
        };
    };
    updateBrand: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["StoreBrandUpdateRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["StoreBrandResponse"];
                };
            };
        };
    };
    deactivateBrand: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    staff: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["HrStaffResponse"];
                };
            };
        };
    };
    updateStaff: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["HrStaffRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["HrStaffResponse"];
                };
            };
        };
    };
    deleteStaff: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    shift: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["HrShiftResponse"];
                };
            };
        };
    };
    updateShift: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["HrShiftUpdateRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["HrShiftResponse"];
                };
            };
        };
    };
    get_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["BillingServiceFeeResponse"];
                };
            };
        };
    };
    update_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BillingServiceFeeUpdateRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["BillingServiceFeeResponse"];
                };
            };
        };
    };
    delete_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    saveScores: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RoundScoreSaveRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["RoundScorecard"];
                };
            };
        };
    };
    updatePlayer: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
                playerId: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RoundPlayerUpdateRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["RoundPlayerResponse"];
                };
            };
        };
    };
    removePlayer: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
                playerId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    get_2: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["SystemRoleResponse"];
                };
            };
        };
    };
    update_2: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SystemRoleUpdateRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["SystemRoleResponse"];
                };
            };
        };
    };
    delete_2: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    replacePermissions: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SystemPermissionCodesRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["SystemRoleResponse"];
                };
            };
        };
    };
    get_3: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["RentalEquipmentResponse"];
                };
            };
        };
    };
    update_3: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RentalEquipmentUpdateRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["RentalEquipmentResponse"];
                };
            };
        };
    };
    deactivate: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    get_4: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["InventoryPoResponse"];
                };
            };
        };
    };
    update_4: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["InventoryPoRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["InventoryPoResponse"];
                };
            };
        };
    };
    get_5: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["CrmPromotionResponse"];
                };
            };
        };
    };
    update_5: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CrmPromotionRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["CrmPromotionResponse"];
                };
            };
        };
    };
    deactivate_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    payroll: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["HrPayrollResponse"];
                };
            };
        };
    };
    updatePayroll: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["HrPayrollUpdateRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["HrPayrollResponse"];
                };
            };
        };
    };
    deletePayroll: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    expense: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["AccountingExpenseResponse"];
                };
            };
        };
    };
    updateExpense: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AccountingExpenseRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["AccountingExpenseResponse"];
                };
            };
        };
    };
    deleteExpense: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    get_6: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["MemberResponse"];
                };
            };
        };
    };
    update_6: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["MemberRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["MemberResponse"];
                };
            };
        };
    };
    get_7: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["LodgingRoomDetailResponse"];
                };
            };
        };
    };
    update_7: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["LodgingRoomUpdateRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["LodgingRoomDetailResponse"];
                };
            };
        };
    };
    get_8: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["LodgingRoomTypeDetailResponse"];
                };
            };
        };
    };
    update_8: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["LodgingRoomTypeUpdateRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["LodgingRoomTypeDetailResponse"];
                };
            };
        };
    };
    get_9: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["LodgingBookingResponse"];
                };
            };
        };
    };
    update_9: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["LodgingBookingUpdateRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["LodgingBookingResponse"];
                };
            };
        };
    };
    journal: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["AccountingJournalEntryResponse"];
                };
            };
        };
    };
    updateJournal: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AccountingJournalEntryRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["AccountingJournalEntryResponse"];
                };
            };
        };
    };
    deleteJournal: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    item_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["InventoryItemResponse"];
                };
            };
        };
    };
    updateItem_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["InventoryItemRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["InventoryItemResponse"];
                };
            };
        };
    };
    deactivateItem: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    updateHole: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CourseHoleUpdateRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["CourseHoleResponse"];
                };
            };
        };
    };
    get_10: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["CourseGolfCourseResponse"];
                };
            };
        };
    };
    update_10: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CourseGolfCourseRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["CourseGolfCourseResponse"];
                };
            };
        };
    };
    get_11: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["FeeGreenFeePolicyResponse"];
                };
            };
        };
    };
    update_11: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["FeeGreenFeePolicyRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["FeeGreenFeePolicyResponse"];
                };
            };
        };
    };
    deactivate_2: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    unit: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["FacilityUnitResponse"];
                };
            };
        };
    };
    updateUnit: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["FacilityUnitUpdateRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["FacilityUnitResponse"];
                };
            };
        };
    };
    get_12: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["FacilityRoomTypeResponse"];
                };
            };
        };
    };
    update_12: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["FacilityRoomTypeUpdateRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["FacilityRoomTypeResponse"];
                };
            };
        };
    };
    get_13: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["FacilityBookingResponse"];
                };
            };
        };
    };
    update_13: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["FacilityBookingUpdateRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["FacilityBookingResponse"];
                };
            };
        };
    };
    get_14: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["FacilityResponse"];
                };
            };
        };
    };
    update_14: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["FacilityUpdateRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["FacilityResponse"];
                };
            };
        };
    };
    get_15: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["EquipmentResponse"];
                };
            };
        };
    };
    update_15: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["EquipmentRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["EquipmentResponse"];
                };
            };
        };
    };
    delete_3: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    maintenance: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                maintenanceId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["EquipmentMaintenanceResponse"];
                };
            };
        };
    };
    updateMaintenance: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                maintenanceId: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["EquipmentMaintenanceRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["EquipmentMaintenanceResponse"];
                };
            };
        };
    };
    get_16: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["CourseResponse"];
                };
            };
        };
    };
    update_16: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CourseUpdateRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["CourseResponse"];
                };
            };
        };
    };
    deactivate_3: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    holes: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["CourseScorecardResponse"];
                };
            };
        };
    };
    saveHoles: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CourseHoleBulkRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["CourseScorecardResponse"];
                };
            };
        };
    };
    cart: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResourceCartResponse"];
                };
            };
        };
    };
    updateCart: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ResourceCartUpdateRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResourceCartResponse"];
                };
            };
        };
    };
    caddie: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResourceCaddieResponse"];
                };
            };
        };
    };
    updateCaddie: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ResourceCaddieUpdateRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResourceCaddieResponse"];
                };
            };
        };
    };
    get_17: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["BoardDetail"];
                };
            };
        };
    };
    update_17: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BoardUpdateRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["BoardDetail"];
                };
            };
        };
    };
    delete_4: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    replaceFiles: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BoardAttachmentsRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["BoardDetail"];
                };
            };
        };
    };
    get_18: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["SystemAdminUserResponse"];
                };
            };
        };
    };
    update_18: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SystemAdminUserUpdateRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["SystemAdminUserResponse"];
                };
            };
        };
    };
    replaceRoles: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SystemRoleIdsRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["SystemAdminUserResponse"];
                };
            };
        };
    };
    account: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["AccountingAccountResponse"];
                };
            };
        };
    };
    updateAccount: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AccountingAccountRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["AccountingAccountResponse"];
                };
            };
        };
    };
    deleteAccount: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    stores: {
        parameters: {
            query?: {
                golfCourseId?: number;
                storeType?: "RESTAURANT" | "CAFE";
                status?: "ACTIVE" | "INACTIVE" | "SUSPENDED" | "CLOSED";
                storeBrandId?: number;
                externalTenant?: boolean;
                keyword?: string;
                leaseExpiringWithinDays?: number;
                page?: number;
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["PageResultStoreTenantStoreResponse"];
                };
            };
        };
    };
    createStore: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["StoreTenantStoreCreateRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["StoreTenantStoreResponse"];
                };
            };
        };
    };
    items: {
        parameters: {
            query?: {
                categoryId?: number;
                available?: boolean;
                keyword?: string;
            };
            header?: never;
            path: {
                storeId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["StoreMenuItemResponse"][];
                };
            };
        };
    };
    createItem: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                storeId: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["StoreMenuItemCreateRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["StoreMenuItemResponse"];
                };
            };
        };
    };
    categories: {
        parameters: {
            query?: {
                activeOnly?: boolean;
            };
            header?: never;
            path: {
                storeId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["StoreMenuCategoryResponse"][];
                };
            };
        };
    };
    createCategory: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                storeId: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["StoreMenuCategoryRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["StoreMenuCategoryResponse"];
                };
            };
        };
    };
    board: {
        parameters: {
            query: {
                golfCourseId?: number;
                course?: string;
                from: string;
                to?: string;
                status?: "OPEN" | "BOOKED" | "BLOCKED" | "CLOSED";
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["TeeTimeBoard"];
                };
            };
        };
    };
    create: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["TeeTimeCreateRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["TeeTimeResponse"];
                };
            };
        };
    };
    generate: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["TeeTimeGenerateRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["TeeTimeGenerateResult"];
                };
            };
        };
    };
    list: {
        parameters: {
            query?: {
                storeId?: number;
                golfCourseId?: number;
                status?: "PLACED" | "ACCEPTED" | "PREPARING" | "READY" | "COMPLETED" | "CANCELLED";
                paymentStatus?: "UNPAID" | "PAID" | "REFUNDED";
                orderType?: "DINE_IN" | "TAKEOUT";
                from?: string;
                to?: string;
                memberId?: number;
                roundId?: number;
                keyword?: string;
                page?: number;
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["PageResultStoreOrderRow"];
                };
            };
        };
    };
    create_1: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["StoreOrderCreateRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["StoreOrderResponse"];
                };
            };
        };
    };
    refund: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["StoreOrderRefundRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["StoreOrderResponse"];
                };
            };
        };
    };
    pay: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["StoreOrderResponse"];
                };
            };
        };
    };
    addItem: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["StoreOrderLineRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["StoreOrderResponse"];
                };
            };
        };
    };
    cancelItem: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
                itemId: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["StoreOrderCancelItemRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["StoreOrderResponse"];
                };
            };
        };
    };
    cancel: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["StoreOrderCancelOrderRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["StoreOrderResponse"];
                };
            };
        };
    };
    brands: {
        parameters: {
            query?: {
                active?: boolean;
                keyword?: string;
                page?: number;
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["PageResultStoreBrandResponse"];
                };
            };
        };
    };
    createBrand: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["StoreBrandCreateRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["StoreBrandResponse"];
                };
            };
        };
    };
    staffList: {
        parameters: {
            query?: {
                keyword?: string;
                department?: string;
                status?: "ACTIVE" | "ON_LEAVE" | "RESIGNED";
                page?: number;
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["PageResultHrStaffResponse"];
                };
            };
        };
    };
    createStaff: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["HrStaffRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["HrStaffResponse"];
                };
            };
        };
    };
    shiftList: {
        parameters: {
            query?: {
                from?: string;
                to?: string;
                staffId?: number;
                status?: "SCHEDULED" | "WORKED" | "ABSENT" | "CANCELLED";
                page?: number;
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["PageResultHrShiftResponse"];
                };
            };
        };
    };
    createShift: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["HrShiftCreateRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["HrShiftResponse"];
                };
            };
        };
    };
    clockOut: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["HrClockRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["HrShiftResponse"];
                };
            };
        };
    };
    clockIn: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["HrClockRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["HrShiftResponse"];
                };
            };
        };
    };
    cancelShift: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["HrShiftResponse"];
                };
            };
        };
    };
    markAbsent: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["HrShiftResponse"];
                };
            };
        };
    };
    reopen: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                date: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["SettlementResponse"];
                };
            };
        };
    };
    close: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                date: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["SettlementResponse"];
                };
            };
        };
    };
    calculate: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                date: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["SettlementResponse"];
                };
            };
        };
    };
    list_1: {
        parameters: {
            query?: {
                golfCourseId?: number;
                feeType?: "CADDIE_FEE" | "CART_FEE" | "RENTAL" | "LOCKER" | "ETC";
                date?: string;
                active?: boolean;
                page?: number;
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["PageResultBillingServiceFeeResponse"];
                };
            };
        };
    };
    create_2: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BillingServiceFeeCreateRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["BillingServiceFeeResponse"];
                };
            };
        };
    };
    payments: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                roundId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["BillingPaymentResponse"][];
                };
            };
        };
    };
    addPayment: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                roundId: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BillingPaymentCreateRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["BillingPaymentResponse"];
                };
            };
        };
    };
    cancelPayment: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                roundId: number;
                paymentId: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BillingReasonRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["BillingPaymentResponse"];
                };
            };
        };
    };
    charges: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                roundId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["BillingChargeResponse"][];
                };
            };
        };
    };
    addCharge: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                roundId: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BillingChargeCreateRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["BillingChargeResponse"][];
                };
            };
        };
    };
    voidCharge: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                roundId: number;
                chargeId: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BillingReasonRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["BillingChargeResponse"];
                };
            };
        };
    };
    start: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RoundCourseRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["RoundDetail"];
                };
            };
        };
    };
    addPlayer: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RoundPlayerRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["RoundPlayerResponse"];
                };
            };
        };
    };
    checkOutPlayer: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
                playerId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["RoundPlayerResponse"];
                };
            };
        };
    };
    finish: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["RoundDetail"];
                };
            };
        };
    };
    changeCourse: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RoundCourseRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["RoundDetail"];
                };
            };
        };
    };
    cancel_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RoundCancelRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["RoundDetail"];
                };
            };
        };
    };
    assign: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RoundAssignRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["RoundAssignmentResponse"];
                };
            };
        };
    };
    swap: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
                assignmentId: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RoundSwapRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["RoundAssignmentResponse"];
                };
            };
        };
    };
    release: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
                assignmentId: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["RoundReleaseRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["RoundAssignmentResponse"];
                };
            };
        };
    };
    checkIn: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RoundCheckInRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["RoundDetail"];
                };
            };
        };
    };
    list_2: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["SystemRoleResponse"][];
                };
            };
        };
    };
    create_3: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SystemRoleCreateRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["SystemRoleResponse"];
                };
            };
        };
    };
    list_3: {
        parameters: {
            query?: {
                keyword?: string;
                status?: "PENDING" | "PENDING_PAYMENT" | "PAYING" | "CONFIRMED" | "REFUND_PENDING" | "CANCELLED" | "COMPLETED" | "NO_SHOW" | "FAILED";
                golfCourseId?: number;
                memberId?: number;
                teeTimeId?: number;
                from?: string;
                to?: string;
                page?: number;
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["PageResultReservationRow"];
                };
            };
        };
    };
    create_4: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ReservationCreateRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ReservationDetail"];
                };
            };
        };
    };
    pay_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ReservationPaymentRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ReservationDetail"];
                };
            };
        };
    };
    noShow: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ReservationDetail"];
                };
            };
        };
    };
    confirm: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ReservationDetail"];
                };
            };
        };
    };
    complete: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ReservationDetail"];
                };
            };
        };
    };
    cancel_2: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["ReservationCancelRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ReservationDetail"];
                };
            };
        };
    };
    list_4: {
        parameters: {
            query?: {
                golfCourseId?: number;
                status?: "RESERVED" | "RENTED" | "PARTIALLY_RETURNED" | "RETURNED" | "CANCELLED" | "OVERDUE";
                memberId?: number;
                from?: string;
                to?: string;
                keyword?: string;
                overdue?: boolean;
                page?: number;
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["PageResultRentalSummaryResponse"];
                };
            };
        };
    };
    create_5: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RentalCreateRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["RentalDetailResponse"];
                };
            };
        };
    };
    returnItems: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RentalReturnRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["RentalDetailResponse"];
                };
            };
        };
    };
    addPayment_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RentalPaymentRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["RentalDetailResponse"];
                };
            };
        };
    };
    cancelPayment_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
                paymentId: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["RentalReasonRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["RentalDetailResponse"];
                };
            };
        };
    };
    issue: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["RentalIssueRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["RentalDetailResponse"];
                };
            };
        };
    };
    extend: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RentalExtendRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["RentalDetailResponse"];
                };
            };
        };
    };
    cancel_3: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["RentalReasonRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["RentalDetailResponse"];
                };
            };
        };
    };
    markOverdue: {
        parameters: {
            query?: {
                golfCourseId?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["RentalMarkOverdueResult"];
                };
            };
        };
    };
    list_5: {
        parameters: {
            query?: {
                category?: "CLUB" | "SHOES" | "WEAR" | "BAG" | "UMBRELLA" | "GPS" | "OTHER";
                keyword?: string;
                rentable?: boolean;
                active?: boolean;
                page?: number;
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["PageResultRentalEquipmentResponse"];
                };
            };
        };
    };
    create_6: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RentalEquipmentCreateRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["RentalEquipmentResponse"];
                };
            };
        };
    };
    transact: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
                golfCourseId: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RentalStockTransactionRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["RentalStockTransactionResult"];
                };
            };
        };
    };
    list_6: {
        parameters: {
            query?: {
                status?: "DRAFT" | "ORDERED" | "PARTIAL" | "RECEIVED" | "CANCELLED";
                keyword?: string;
                from?: string;
                to?: string;
                page?: number;
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["PageResultInventoryPoSummary"];
                };
            };
        };
    };
    create_7: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["InventoryPoRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["InventoryPoResponse"];
                };
            };
        };
    };
    receive: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["InventoryReceiveRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["InventoryPoResponse"];
                };
            };
        };
    };
    order: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["InventoryPoResponse"];
                };
            };
        };
    };
    cancel_4: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["InventoryPoResponse"];
                };
            };
        };
    };
    list_7: {
        parameters: {
            query?: {
                active?: boolean;
                current?: boolean;
                keyword?: string;
                page?: number;
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["PageResultCrmPromotionResponse"];
                };
            };
        };
    };
    create_8: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CrmPromotionRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["CrmPromotionResponse"];
                };
            };
        };
    };
    redemptions: {
        parameters: {
            query?: {
                memberId?: number;
                page?: number;
                size?: number;
            };
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["PageResultCrmRedemptionResponse"];
                };
            };
        };
    };
    redeem: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CrmRedemptionRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["CrmRedemptionResponse"];
                };
            };
        };
    };
    payrollList: {
        parameters: {
            query?: {
                period?: string;
                staffId?: number;
                status?: "DRAFT" | "APPROVED" | "PAID";
                page?: number;
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["PageResultHrPayrollResponse"];
                };
            };
        };
    };
    createPayroll: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["HrPayrollCreateRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["HrPayrollResponse"];
                };
            };
        };
    };
    payPayroll: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["HrPayrollResponse"];
                };
            };
        };
    };
    approvePayroll: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["HrPayrollResponse"];
                };
            };
        };
    };
    generatePayrolls: {
        parameters: {
            query: {
                period: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["HrPayrollGenerateResponse"];
                };
            };
        };
    };
    expenseList: {
        parameters: {
            query?: {
                golfCourseId?: number;
                from?: string;
                to?: string;
                category?: string;
                status?: "PENDING" | "APPROVED" | "REJECTED" | "PAID";
                accountId?: number;
                keyword?: string;
                page?: number;
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["PageResultAccountingExpenseResponse"];
                };
            };
        };
    };
    createExpense: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AccountingExpenseRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["AccountingExpenseResponse"];
                };
            };
        };
    };
    rejectExpense: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["AccountingExpenseRejectRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["AccountingExpenseResponse"];
                };
            };
        };
    };
    payExpense: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["AccountingExpensePayRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["AccountingExpenseResponse"];
                };
            };
        };
    };
    approveExpense: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["AccountingExpenseResponse"];
                };
            };
        };
    };
    list_8: {
        parameters: {
            query?: {
                status?: "QUEUED" | "SENT" | "FAILED" | "CANCELLED";
                channel?: "SMS" | "EMAIL" | "PUSH" | "KAKAO";
                memberId?: number;
                reservationId?: number;
                from?: string;
                to?: string;
                page?: number;
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["PageResultCrmNotificationResponse"];
                };
            };
        };
    };
    create_9: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CrmNotificationCreateRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["CrmNotificationResponse"];
                };
            };
        };
    };
    retry: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["CrmRetryRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["CrmNotificationResponse"];
                };
            };
        };
    };
    markSent: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["CrmMarkSentRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["CrmNotificationResponse"];
                };
            };
        };
    };
    markFailed: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CrmMarkFailedRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["CrmNotificationResponse"];
                };
            };
        };
    };
    cancel_5: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["CrmNotificationResponse"];
                };
            };
        };
    };
    list_9: {
        parameters: {
            query?: {
                keyword?: string;
                status?: "ACTIVE" | "SUSPENDED" | "WITHDRAWN";
                grade?: string;
                page?: number;
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["PageResultMemberResponse"];
                };
            };
        };
    };
    create_10: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["MemberRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["MemberResponse"];
                };
            };
        };
    };
    restrictions: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["MemberRestrictionResponse"][];
                };
            };
        };
    };
    createRestriction: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["MemberRestrictionRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["MemberRestrictionResponse"];
                };
            };
        };
    };
    endRestriction: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
                restrictionId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    list_10: {
        parameters: {
            query?: {
                golfCourseId?: number;
                roomTypeId?: number;
                status?: "AVAILABLE" | "CLEANING" | "MAINTENANCE" | "CLOSED";
                keyword?: string;
                page?: number;
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["PageResultLodgingRoomResponse"];
                };
            };
        };
    };
    create_11: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["LodgingRoomCreateRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["LodgingRoomDetailResponse"];
                };
            };
        };
    };
    cleaned: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["LodgingRoomDetailResponse"];
                };
            };
        };
    };
    list_11: {
        parameters: {
            query?: {
                golfCourseId?: number;
                active?: boolean;
                keyword?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["LodgingRoomTypeResponse"][];
                };
            };
        };
    };
    create_12: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["LodgingRoomTypeCreateRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["LodgingRoomTypeDetailResponse"];
                };
            };
        };
    };
    deactivate_4: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["LodgingRoomTypeDetailResponse"];
                };
            };
        };
    };
    activate: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["LodgingRoomTypeDetailResponse"];
                };
            };
        };
    };
    list_12: {
        parameters: {
            query?: {
                golfCourseId?: number;
                roomTypeId?: number;
                roomId?: number;
                bookingType?: "DAY_USE" | "OVERNIGHT";
                status?: "PENDING" | "CONFIRMED" | "CHECKED_IN" | "CHECKED_OUT" | "CANCELLED" | "NO_SHOW";
                paymentStatus?: "UNPAID" | "PARTIAL" | "PAID" | "REFUNDED";
                memberId?: number;
                from?: string;
                to?: string;
                keyword?: string;
                page?: number;
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["PageResultLodgingBookingResponse"];
                };
            };
        };
    };
    create_13: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["LodgingBookingCreateRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["LodgingBookingCreateResponse"];
                };
            };
        };
    };
    noShow_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["LodgingBookingResponse"];
                };
            };
        };
    };
    confirm_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["LodgingBookingResponse"];
                };
            };
        };
    };
    checkOut: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["LodgingBookingResponse"];
                };
            };
        };
    };
    checkIn_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["LodgingBookingResponse"];
                };
            };
        };
    };
    cancel_6: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["LodgingCancelRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["LodgingBookingResponse"];
                };
            };
        };
    };
    journalList: {
        parameters: {
            query?: {
                golfCourseId?: number;
                from?: string;
                to?: string;
                status?: "DRAFT" | "POSTED" | "VOID";
                sourceType?: string;
                sourceId?: number;
                keyword?: string;
                page?: number;
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["PageResultAccountingJournalEntrySummary"];
                };
            };
        };
    };
    createJournal: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AccountingJournalEntryRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["AccountingJournalEntryResponse"];
                };
            };
        };
    };
    voidJournal: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["AccountingVoidRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["AccountingJournalEntryResponse"];
                };
            };
        };
    };
    postJournal: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["AccountingJournalEntryResponse"];
                };
            };
        };
    };
    transactions: {
        parameters: {
            query?: {
                inventoryItemId?: number;
                facilityId?: number;
                type?: "RECEIPT" | "ISSUE" | "ADJUSTMENT" | "RETURN";
                adjustmentOnly?: boolean;
                from?: string;
                to?: string;
                page?: number;
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["PageResultInventoryTransactionResponse"];
                };
            };
        };
    };
    createTransaction: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["InventoryTransactionRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["InventoryTransactionResponse"];
                };
            };
        };
    };
    items_1: {
        parameters: {
            query?: {
                active?: boolean;
                keyword?: string;
                page?: number;
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["PageResultInventoryItemResponse"];
                };
            };
        };
    };
    createItem_1: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["InventoryItemRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["InventoryItemResponse"];
                };
            };
        };
    };
    list_13: {
        parameters: {
            query?: {
                active?: boolean;
                status?: "OPEN" | "CLOSED";
                keyword?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["CourseGolfCourseResponse"][];
                };
            };
        };
    };
    create_14: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CourseGolfCourseRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["CourseGolfCourseResponse"];
                };
            };
        };
    };
    closures: {
        parameters: {
            query?: {
                activeOnly?: boolean;
            };
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["CourseClosureResponse"][];
                };
            };
        };
    };
    addClosure: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CourseClosureRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["CourseClosureResponse"];
                };
            };
        };
    };
    list_14: {
        parameters: {
            query?: {
                category?: "IMAGE" | "DOCUMENT" | "OTHER";
                uploadStatus?: "ACTIVE" | "QUARANTINED" | "DELETED";
                uploaderAdminUserId?: number;
                from?: string;
                to?: string;
                keyword?: string;
                page?: number;
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["PageResultFileResponse"];
                };
            };
        };
    };
    upload: {
        parameters: {
            query?: {
                category?: "IMAGE" | "DOCUMENT" | "OTHER";
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: {
            content: {
                "multipart/form-data": {
                    files?: string[];
                };
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["FileResponse"][];
                };
            };
        };
    };
    list_15: {
        parameters: {
            query?: {
                golfCourseId?: number;
                activeOnly?: boolean;
                onDate?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["FeeGreenFeePolicyResponse"][];
                };
            };
        };
    };
    create_15: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["FeeGreenFeePolicyRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["FeeGreenFeePolicyResponse"];
                };
            };
        };
    };
    units: {
        parameters: {
            query?: {
                golfCourseId?: number;
                facilityId?: number;
                facilityRoomTypeId?: number;
                status?: "AVAILABLE" | "MAINTENANCE" | "CLOSED";
                type?: "MEETING_ROOM" | "BANQUET_HALL";
                keyword?: string;
                page?: number;
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["PageResultFacilityUnitResponse"];
                };
            };
        };
    };
    createUnit: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["FacilityUnitCreateRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["FacilityUnitResponse"];
                };
            };
        };
    };
    list_16: {
        parameters: {
            query?: {
                golfCourseId?: number;
                facilityId?: number;
                active?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["FacilityRoomTypeResponse"][];
                };
            };
        };
    };
    create_16: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["FacilityRoomTypeCreateRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["FacilityRoomTypeResponse"];
                };
            };
        };
    };
    list_17: {
        parameters: {
            query?: {
                golfCourseId?: number;
                facilityId?: number;
                facilityRoomTypeId?: number;
                unitId?: number;
                status?: "PENDING" | "CONFIRMED" | "CHECKED_IN" | "CHECKED_OUT" | "CANCELLED" | "NO_SHOW";
                paymentStatus?: "UNPAID" | "PARTIAL" | "PAID" | "REFUNDED";
                memberId?: number;
                from?: string;
                to?: string;
                keyword?: string;
                page?: number;
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["PageResultFacilityBookingResponse"];
                };
            };
        };
    };
    create_17: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["FacilityBookingCreateRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["FacilityBookingResponse"];
                };
            };
        };
    };
    noShow_2: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["FacilityBookingResponse"];
                };
            };
        };
    };
    confirm_2: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["FacilityBookingResponse"];
                };
            };
        };
    };
    checkOut_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["FacilityBookingResponse"];
                };
            };
        };
    };
    checkIn_2: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["FacilityBookingResponse"];
                };
            };
        };
    };
    cancel_7: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["FacilityReasonRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["FacilityBookingResponse"];
                };
            };
        };
    };
    list_18: {
        parameters: {
            query?: {
                golfCourseId?: number;
                type?: "MEETING_ROOM" | "BANQUET_HALL";
                active?: boolean;
                keyword?: string;
                page?: number;
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["PageResultFacilityResponse"];
                };
            };
        };
    };
    create_18: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["FacilityCreateRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["FacilityResponse"];
                };
            };
        };
    };
    deactivate_5: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["FacilityReasonRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["FacilityResponse"];
                };
            };
        };
    };
    activate_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["FacilityResponse"];
                };
            };
        };
    };
    list_19: {
        parameters: {
            query?: {
                golfCourseId?: number;
                type?: string;
                status?: "AVAILABLE" | "IN_USE" | "MAINTENANCE" | "RETIRED";
                keyword?: string;
                page?: number;
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["PageResultEquipmentResponse"];
                };
            };
        };
    };
    create_19: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["EquipmentRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["EquipmentResponse"];
                };
            };
        };
    };
    maintenancesOf: {
        parameters: {
            query?: {
                status?: "OPEN" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED";
                page?: number;
                size?: number;
            };
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["PageResultEquipmentMaintenanceResponse"];
                };
            };
        };
    };
    createMaintenance: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["EquipmentMaintenanceRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["EquipmentMaintenanceResponse"];
                };
            };
        };
    };
    startMaintenance: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                maintenanceId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["EquipmentMaintenanceResponse"];
                };
            };
        };
    };
    completeMaintenance: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                maintenanceId: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["EquipmentMaintenanceCompleteRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["EquipmentMaintenanceResponse"];
                };
            };
        };
    };
    cancelMaintenance: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                maintenanceId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["EquipmentMaintenanceResponse"];
                };
            };
        };
    };
    reopen_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BillingSettlementReopenRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["BillingSettlementResponse"];
                };
            };
        };
    };
    close_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: {
            content: {
                "application/json": components["schemas"]["BillingSettlementCloseRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["BillingSettlementResponse"];
                };
            };
        };
    };
    calculate_1: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BillingSettlementCalculateRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["BillingSettlementResponse"];
                };
            };
        };
    };
    list_20: {
        parameters: {
            query?: {
                golfCourseId?: number;
                active?: boolean;
                status?: "OPEN" | "MAINTENANCE" | "CLOSED";
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["CourseResponse"][];
                };
            };
        };
    };
    create_20: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CourseCreateRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["CourseResponse"];
                };
            };
        };
    };
    carts: {
        parameters: {
            query?: {
                golfCourseId?: number;
                status?: "ACTIVE" | "MAINTENANCE" | "RETIRED";
                keyword?: string;
                available?: boolean;
                page?: number;
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["PageResultResourceCartResponse"];
                };
            };
        };
    };
    createCart: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ResourceCartCreateRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResourceCartResponse"];
                };
            };
        };
    };
    caddies: {
        parameters: {
            query?: {
                golfCourseId?: number;
                status?: "ACTIVE" | "ON_LEAVE" | "RETIRED";
                keyword?: string;
                available?: boolean;
                page?: number;
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["PageResultResourceCaddieResponse"];
                };
            };
        };
    };
    createCaddie: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ResourceCaddieCreateRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResourceCaddieResponse"];
                };
            };
        };
    };
    list_21: {
        parameters: {
            query?: {
                type?: "NOTICE" | "EVENT" | "FAQ" | "INQUIRY";
                postStatus?: "DRAFT" | "PUBLISHED" | "HIDDEN" | "CLOSED";
                visibility?: "PUBLIC" | "PRIVATE" | "ADMIN_ONLY";
                inquiryStatus?: "RECEIVED" | "IN_PROGRESS" | "ANSWERED" | "CLOSED";
                answerStatus?: "NOT_REQUIRED" | "WAITING" | "ANSWERED";
                pinned?: boolean;
                keyword?: string;
                from?: string;
                to?: string;
                includeDeleted?: boolean;
                page?: number;
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["PageResultBoardRow"];
                };
            };
        };
    };
    create_21: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BoardCreateRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["BoardDetail"];
                };
            };
        };
    };
    answer: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BoardAnswerRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["BoardDetail"];
                };
            };
        };
    };
    deleteAnswer: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["BoardDetail"];
                };
            };
        };
    };
    refresh: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SystemRefreshRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["SystemTokenResponse"];
                };
            };
        };
    };
    changePassword: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SystemChangePasswordRequest"];
            };
        };
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    login: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SystemLoginRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["SystemTokenResponse"];
                };
            };
        };
    };
    list_22: {
        parameters: {
            query?: {
                keyword?: string;
                role?: string;
                active?: boolean;
                page?: number;
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["PageResultSystemAdminUserResponse"];
                };
            };
        };
    };
    create_22: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SystemAdminUserCreateRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["SystemAdminUserResponse"];
                };
            };
        };
    };
    resetPassword: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SystemResetPasswordRequest"];
            };
        };
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    accountList: {
        parameters: {
            query?: {
                type?: "ASSET" | "LIABILITY" | "EQUITY" | "REVENUE" | "EXPENSE";
                active?: boolean;
                keyword?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["AccountingAccountResponse"][];
                };
            };
        };
    };
    createAccount: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AccountingAccountRequest"];
            };
        };
        responses: {
            /** @description Created */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["AccountingAccountResponse"];
                };
            };
        };
    };
    deactivateAccount: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["AccountingAccountResponse"];
                };
            };
        };
    };
    activateAccount: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["AccountingAccountResponse"];
                };
            };
        };
    };
    changeAvailability: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                storeId: number;
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["StoreMenuAvailabilityRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["StoreMenuItemResponse"];
                };
            };
        };
    };
    changeCategoryActive: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                storeId: number;
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["StoreMenuCategoryActiveRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["StoreMenuCategoryResponse"];
                };
            };
        };
    };
    changeStoreStatus: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["StoreStatusRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["StoreTenantStoreResponse"];
                };
            };
        };
    };
    changeStatus: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["TeeTimeStatusRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["TeeTimeResponse"];
                };
            };
        };
    };
    changeStatus_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["StoreOrderStatusRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["StoreOrderResponse"];
                };
            };
        };
    };
    changeItemStatus: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
                itemId: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["StoreOrderItemStatusRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["StoreOrderResponse"];
                };
            };
        };
    };
    changeBrandActive: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["StoreActiveRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["StoreBrandResponse"];
                };
            };
        };
    };
    changeStaffStatus: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["HrStaffStatusRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["HrStaffResponse"];
                };
            };
        };
    };
    memo: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ReservationMemoRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ReservationDetail"];
                };
            };
        };
    };
    changeItemFees: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
                itemId: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RentalItemFeeRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["RentalDetailResponse"];
                };
            };
        };
    };
    changeFlags: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RentalEquipmentFlagsRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["RentalEquipmentResponse"];
                };
            };
        };
    };
    changeActive: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CrmActiveRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["CrmPromotionResponse"];
                };
            };
        };
    };
    changeStatus_2: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["MemberStatusRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["MemberResponse"];
                };
            };
        };
    };
    changeStatus_3: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["LodgingRoomStatusRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["LodgingRoomDetailResponse"];
                };
            };
        };
    };
    changePaymentStatus: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["LodgingPaymentStatusRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["LodgingBookingResponse"];
                };
            };
        };
    };
    changeItemActive: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["InventoryActiveRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["InventoryItemResponse"];
                };
            };
        };
    };
    changeStatus_4: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CourseGolfCourseStatusRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["CourseGolfCourseResponse"];
                };
            };
        };
    };
    changeUnitStatus: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["FacilityUnitStatusRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["FacilityUnitStatusResponse"];
                };
            };
        };
    };
    changeActive_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["FacilityActiveRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["FacilityRoomTypeResponse"];
                };
            };
        };
    };
    changePaymentStatus_1: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["FacilityPaymentStatusRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["FacilityBookingResponse"];
                };
            };
        };
    };
    changeStatus_5: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["EquipmentStatusRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["EquipmentResponse"];
                };
            };
        };
    };
    changeStatus_6: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CourseStatusRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["CourseResponse"];
                };
            };
        };
    };
    changeCartStatus: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ResourceCartStatusRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResourceCartResponse"];
                };
            };
        };
    };
    changeCaddieStatus: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ResourceCaddieStatusRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ResourceCaddieResponse"];
                };
            };
        };
    };
    changeStatus_7: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BoardPostStatusRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["BoardDetail"];
                };
            };
        };
    };
    changeInquiryStatus: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BoardInquiryStatusRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["BoardDetail"];
                };
            };
        };
    };
    changeActive_2: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SystemActiveRequest"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["SystemAdminUserResponse"];
                };
            };
        };
    };
    menuBoard: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                storeId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["StoreMenuBoardResponse"];
                };
            };
        };
    };
    leaseExpiring: {
        parameters: {
            query?: {
                days?: number;
                golfCourseId?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["StoreTenantStoreResponse"][];
                };
            };
        };
    };
    get_19: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["StoreOrderResponse"];
                };
            };
        };
    };
    summary: {
        parameters: {
            query?: {
                storeId?: number;
                golfCourseId?: number;
                from?: string;
                to?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["StoreOrderStoreSalesSummaryResponse"];
                };
            };
        };
    };
    list_23: {
        parameters: {
            query?: {
                month?: string;
                from?: string;
                to?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["SettlementResponse"][];
                };
            };
        };
    };
    get_20: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                date: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["SettlementResponse"];
                };
            };
        };
    };
    list_24: {
        parameters: {
            query?: {
                golfCourseId?: number;
                date?: string;
                status?: "CHECKED_IN" | "PLAYING" | "FINISHED" | "CANCELLED";
                keyword?: string;
                page?: number;
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["PageResultRoundSummary"];
                };
            };
        };
    };
    bill: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                roundId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["BillingBillResponse"];
                };
            };
        };
    };
    get_21: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["RoundDetail"];
                };
            };
        };
    };
    scorecard: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["RoundScorecard"];
                };
            };
        };
    };
    events: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["RoundEventResponse"][];
                };
            };
        };
    };
    board_1: {
        parameters: {
            query: {
                golfCourseId: number;
                date?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["RoundBoardResponse"];
                };
            };
        };
    };
    detail: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["ReservationDetail"];
                };
            };
        };
    };
    get_22: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["RentalDetailResponse"];
                };
            };
        };
    };
    equipmentStocks: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["RentalStockResponse"][];
                };
            };
        };
    };
    courseStocks: {
        parameters: {
            query: {
                golfCourseId: number;
                category?: "CLUB" | "SHOES" | "WEAR" | "BAG" | "UMBRELLA" | "GPS" | "OTHER";
                includeInactive?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["RentalStockResponse"][];
                };
            };
        };
    };
    transactions_1: {
        parameters: {
            query?: {
                rentalEquipmentId?: number;
                golfCourseId?: number;
                type?: "STOCK_IN" | "RENT_OUT" | "RETURN" | "MAINTENANCE_OUT" | "MAINTENANCE_IN" | "LOSS" | "ADJUSTMENT";
                referenceType?: string;
                referenceId?: number;
                from?: string;
                to?: string;
                page?: number;
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["PageResultRentalStockTxnResponse"];
                };
            };
        };
    };
    validate: {
        parameters: {
            query: {
                code: string;
                amount: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["CrmPromotionQuote"];
                };
            };
        };
    };
    permissions: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["SystemPermissionResponse"][];
                };
            };
        };
    };
    list_25: {
        parameters: {
            query?: {
                status?: "READY" | "PENDING" | "SUCCEEDED" | "PAID" | "FAILED" | "CANCELLED" | "REFUNDED";
                type?: "PAYMENT" | "REFUND";
                method?: string;
                pgProvider?: string;
                reservationId?: number;
                from?: string;
                to?: string;
                page?: number;
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["PageResultPaymentResponse"];
                };
            };
        };
    };
    get_23: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["PaymentDetail"];
                };
            };
        };
    };
    get_24: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["CrmNotificationResponse"];
                };
            };
        };
    };
    queue: {
        parameters: {
            query?: {
                limit?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["CrmNotificationResponse"][];
                };
            };
        };
    };
    reservations: {
        parameters: {
            query?: {
                status?: string;
                page?: number;
                size?: number;
            };
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["PageResultMemberReservationRow"];
                };
            };
        };
    };
    availability: {
        parameters: {
            query: {
                golfCourseId?: number;
                roomTypeId?: number;
                bookingType: "DAY_USE" | "OVERNIGHT";
                date: string;
                checkInTime?: string;
                dayUseHours?: number;
                nights?: number;
                guestCount?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["LodgingAvailableRoomResponse"][];
                };
            };
        };
    };
    calendar: {
        parameters: {
            query: {
                golfCourseId?: number;
                roomTypeId?: number;
                from: string;
                to: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["LodgingCalendarResponse"];
                };
            };
        };
    };
    trialBalance: {
        parameters: {
            query?: {
                golfCourseId?: number;
                from?: string;
                to?: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["AccountingTrialBalanceResponse"];
                };
            };
        };
    };
    transaction: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["InventoryTransactionResponse"];
                };
            };
        };
    };
    lowStock: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["InventoryItemResponse"][];
                };
            };
        };
    };
    get_25: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["FileResponse"];
                };
            };
        };
    };
    delete_5: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    download: {
        parameters: {
            query?: {
                inline?: boolean;
            };
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": string;
                };
            };
        };
    };
    quote: {
        parameters: {
            query: {
                golfCourseId: number;
                date: string;
                time: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["FeeQuote"];
                };
            };
        };
    };
    availability_1: {
        parameters: {
            query: {
                golfCourseId?: number;
                facilityType?: "MEETING_ROOM" | "BANQUET_HALL";
                facilityId?: number;
                facilityRoomTypeId?: number;
                from: string;
                to: string;
                guestCount?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["FacilityAvailableUnitResponse"][];
                };
            };
        };
    };
    calendar_1: {
        parameters: {
            query: {
                facilityId: number;
                from: string;
                to: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["FacilityCalendarResponse"];
                };
            };
        };
    };
    unitsOf: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["FacilityUnitResponse"][];
                };
            };
        };
    };
    ofFacility: {
        parameters: {
            query?: {
                active?: boolean;
            };
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["FacilityRoomTypeResponse"][];
                };
            };
        };
    };
    maintenanceList: {
        parameters: {
            query?: {
                status?: "OPEN" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED";
                golfCourseId?: number;
                equipmentId?: number;
                from?: string;
                to?: string;
                page?: number;
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["PageResultEquipmentMaintenanceResponse"];
                };
            };
        };
    };
    summary_1: {
        parameters: {
            query?: {
                date?: string;
                recentLimit?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["DashboardSummary"];
                };
            };
        };
    };
    recent: {
        parameters: {
            query?: {
                limit?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["DashboardRecentReservation"][];
                };
            };
        };
    };
    list_26: {
        parameters: {
            query?: {
                golfCourseId?: number;
                from?: string;
                to?: string;
                status?: "OPEN" | "CLOSED";
                page?: number;
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["PageResultBillingSettlementSummary"];
                };
            };
        };
    };
    get_26: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["BillingSettlementResponse"];
                };
            };
        };
    };
    preview: {
        parameters: {
            query: {
                golfCourseId: number;
                businessDate: string;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["BillingSettlementResponse"];
                };
            };
        };
    };
    inquirySummary: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["BoardInquirySummary"];
                };
            };
        };
    };
    me: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["SystemMe"];
                };
            };
        };
    };
    list_27: {
        parameters: {
            query?: {
                entityType?: string;
                entityId?: number;
                actor?: string;
                action?: string;
                from?: string;
                to?: string;
                page?: number;
                size?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["PageResultAuditLogResponse"];
                };
            };
        };
    };
    get_27: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["AuditLogResponse"];
                };
            };
        };
    };
    accountTree: {
        parameters: {
            query?: {
                type?: "ASSET" | "LIABILITY" | "EQUITY" | "REVENUE" | "EXPENSE";
                activeOnly?: boolean;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "*/*": components["schemas"]["AccountingAccountNode"][];
                };
            };
        };
    };
    deactivateClosure: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                id: number;
                closureId: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description No Content */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
}

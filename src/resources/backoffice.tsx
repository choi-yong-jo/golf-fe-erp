import { Typography } from 'antd'
import dayjs from 'dayjs'
import type { ResourceDef } from '@/components/CrudPage'
import SubList from '@/components/SubList'
import { ADMIN_ROLES, ADMIN_ROLE_LABELS } from '@/lib/enums'
import type { FieldDef } from '@/lib/schema'
import LowStockAlert from '@/pages/inventory/LowStockAlert'
import PromotionValidateBox from '@/pages/crm/PromotionValidateBox'
import InquirySummary from '@/pages/board/InquirySummary'
import FileUploader, { DownloadLink } from '@/pages/system/FileUploader'
import { PAYMENT_METHODS, boolF, enumF, field, fromTo, kw, lookupF, opts, statusAction, toggleActive } from './helpers'

/* 재고·구매 ------------------------------------------------------------ */
export const inventoryItems: ResourceDef = {
  title: '재고 품목',
  module: 'INVENTORY',
  basePath: '/api/inventory-items',
  schema: 'InventoryItemResponse',
  filters: [kw, boolF('active')],
  columns: ['itemCode', 'itemName', { key: 'unitName', title: '단위' }, 'reorderLevel', 'currentStock', 'belowReorder', 'active'],
  create: { schema: 'InventoryItemRequest', overrides: { unitName: { label: '단위' } }, initial: () => ({ unitName: 'EA', reorderLevel: 0 }) },
  update: { schema: 'InventoryItemRequest', overrides: { unitName: { label: '단위' } } },
  actions: toggleActive((r) => `/api/inventory-items/${r.id}/active`),
  extra: () => <LowStockAlert />,
  detail: false,
}

export const inventoryTransactions: ResourceDef = {
  title: '재고 수불',
  description: '입고·출고·조정·반품 기록. 현재고는 수불 합계입니다',
  module: 'INVENTORY',
  basePath: '/api/inventory-transactions',
  schema: 'InventoryTransactionResponse',
  filters: [lookupF('inventoryItemId'), lookupF('facilityId'), enumF('type'), boolF('adjustmentOnly'), ...fromTo],
  columns: ['occurredAt', 'itemCode', 'itemName', 'type', 'signedQuantity', 'unitCost', 'referenceNo', 'memo'],
  create: {
    schema: 'InventoryTransactionRequest',
    label: '수불 등록',
    overrides: { direction: { visible: (v) => v.type === 'ADJUSTMENT', help: '조정일 때 증감 방향' } },
    initial: () => ({ type: 'ISSUE' }),
  },
}

const poLine = (): FieldDef[] => [lookupF('inventoryItemId', { required: true }), field('orderedQuantity', 'number', { required: true, min: 0.001 }), field('unitCost', 'money', { required: true })]

export const purchaseOrders: ResourceDef = {
  title: '발주',
  description: '작성 → 발주 → 입고(부분 입고 가능)',
  module: 'INVENTORY',
  basePath: '/api/purchase-orders',
  schema: 'InventoryPoSummary',
  enumScope: 'po',
  filters: [kw, enumF('status'), ...fromTo],
  columns: ['poNo', 'vendorName', 'orderedAt', 'expectedAt', 'status', 'totalAmount'],
  create: { schema: 'InventoryPoRequest', label: '발주서 작성', width: 960, overrides: { items: { fields: poLine() } }, initial: () => ({ items: [{}] }) },
  update: {
    schema: 'InventoryPoRequest',
    width: 960,
    visible: (r) => r.status === 'DRAFT' && !!r.items,
    overrides: { items: { fields: poLine() } },
    fromRow: (r) => ({ ...r, items: (r.items ?? []).map((i: any) => ({ inventoryItemId: i.inventoryItemId, orderedQuantity: i.orderedQuantity, unitCost: i.unitCost })) }),
  },
  actions: [
    { key: 'order', label: '발주', visible: (r) => r.status === 'DRAFT', path: (r) => `/api/purchase-orders/${r.id}/order` },
    {
      key: 'receive',
      label: '입고',
      width: 900,
      visible: (r) => ['ORDERED', 'PARTIAL'].includes(r.status) && !!r.items,
      path: (r) => `/api/purchase-orders/${r.id}/receive`,
      fields: (r) => [
        {
          name: 'lines',
          label: '입고 품목',
          type: 'list',
          required: true,
          span: 2,
          fields: [
            field('purchaseOrderItemId', 'enum', { label: '품목', required: true, options: (r.items ?? []).map((i: any) => ({ value: i.id, label: `${i.itemName} (미입고 ${i.remainingQuantity})` })) }),
            field('quantity', 'number', { required: true, min: 0.001 }),
          ],
        },
        lookupF('facilityId', { help: '입고 위치(선택)' }),
        field('memo', 'textarea'),
      ],
      initial: (r) => ({ lines: (r.items ?? []).filter((i: any) => i.remainingQuantity > 0).map((i: any) => ({ purchaseOrderItemId: i.id, quantity: i.remainingQuantity })) }),
    },
    { key: 'cancel', label: '발주 취소', danger: true, visible: (r) => ['DRAFT', 'ORDERED'].includes(r.status), path: (r) => `/api/purchase-orders/${r.id}/cancel` },
  ],
  detail: { schema: 'InventoryPoResponse' },
}

/* 인사·급여 ------------------------------------------------------------ */
export const staff: ResourceDef = {
  title: '직원',
  module: 'STAFF',
  basePath: '/api/staff',
  schema: 'HrStaffResponse',
  enumScope: 'staff',
  filters: [kw, field('department', 'text'), enumF('status')],
  columns: ['staffNo', 'name', 'department', 'positionName', 'phone', 'email', 'hireDate', 'status'],
  create: { schema: 'HrStaffRequest' },
  update: { schema: 'HrStaffRequest' },
  remove: {},
  actions: [statusAction((r) => `/api/staff/${r.id}/status`, 'HrStaffStatusRequest', { label: '재직 상태 변경', overrides: { status: { enumScope: 'staff' } } })],
}

export const staffShifts: ResourceDef = {
  title: '근무 일정',
  module: 'STAFF',
  basePath: '/api/staff-shifts',
  schema: 'HrShiftResponse',
  filters: [lookupF('staffId'), enumF('status'), ...fromTo],
  columns: ['workDate', 'staffNo', 'staffName', 'scheduledStart', 'scheduledEnd', 'overnight', 'actualStart', 'actualEnd', 'status', 'memo'],
  create: { schema: 'HrShiftCreateRequest', initial: () => ({ workDate: dayjs().format('YYYY-MM-DD'), scheduledStart: '06:00', scheduledEnd: '15:00' }) },
  update: { schema: 'HrShiftUpdateRequest', visible: (r) => r.status === 'SCHEDULED' },
  actions: [
    { key: 'in', label: '출근', visible: (r) => r.status === 'SCHEDULED' && !r.actualStart, path: (r) => `/api/staff-shifts/${r.id}/clock-in`, schema: 'HrClockRequest', overrides: { at: { help: '비우면 지금 시각' } } },
    { key: 'out', label: '퇴근', visible: (r) => !!r.actualStart && !r.actualEnd, path: (r) => `/api/staff-shifts/${r.id}/clock-out`, schema: 'HrClockRequest', overrides: { at: { help: '비우면 지금 시각' } } },
    { key: 'absent', label: '결근 처리', danger: true, visible: (r) => r.status === 'SCHEDULED', path: (r) => `/api/staff-shifts/${r.id}/absent` },
    { key: 'cancel', label: '일정 취소', danger: true, visible: (r) => r.status === 'SCHEDULED', path: (r) => `/api/staff-shifts/${r.id}/cancel` },
  ],
  detail: false,
}

export const payrolls: ResourceDef = {
  title: '급여',
  description: '작성 → 승인 → 지급',
  module: 'PAYROLL',
  basePath: '/api/payrolls',
  schema: 'HrPayrollResponse',
  enumScope: 'expense',
  filters: [field('period', 'yearMonth'), lookupF('staffId'), enumF('status')],
  columns: [{ key: 'payPeriod', render: (v) => (v ? String(v).slice(0, 7) : '-') }, 'staffNo', 'staffName', 'baseAmount', 'overtimeAmount', 'deductionAmount', 'netAmount', 'status', 'paidAt'],
  create: { schema: 'HrPayrollCreateRequest' },
  update: { schema: 'HrPayrollUpdateRequest', visible: (r) => r.status === 'DRAFT' },
  remove: { visible: (r) => r.status === 'DRAFT' },
  toolbar: [
    {
      key: 'gen',
      label: '월 급여 일괄 생성',
      asQuery: true,
      path: () => '/api/payrolls/generate',
      fields: [field('period', 'yearMonth', { required: true, help: '재직 직원 중 해당 월 급여가 없는 직원에게 작성 상태로 만듭니다' })],
      initial: () => ({ period: dayjs().format('YYYY-MM') }),
      onResult: (res, _r, ctx) => ctx.showResult('급여 일괄 생성 결과', { payPeriod: res.payPeriod, createdCount: res.createdCount, skippedCount: res.skippedCount }),
    },
  ],
  actions: [
    { key: 'approve', label: '승인', visible: (r) => r.status === 'DRAFT', path: (r) => `/api/payrolls/${r.id}/approve` },
    { key: 'pay', label: '지급', visible: (r) => r.status === 'APPROVED', path: (r) => `/api/payrolls/${r.id}/pay` },
  ],
}

/* 회계 ----------------------------------------------------------------- */
export const accounts: ResourceDef = {
  title: '계정과목',
  module: 'ACCOUNTING',
  basePath: '/api/accounts',
  paged: false,
  schema: 'AccountingAccountResponse',
  filters: [kw, enumF('type'), boolF('active')],
  columns: ['code', 'name', 'type', { key: 'parentAccountId', title: '상위 계정', render: (v) => (v ? `#${v}` : '-') }, 'active'],
  create: { schema: 'AccountingAccountRequest' },
  update: { schema: 'AccountingAccountRequest' },
  remove: {},
  actions: [
    { key: 'deactivate', label: '비활성화', danger: true, visible: (r) => r.active, path: (r) => `/api/accounts/${r.id}/deactivate` },
    { key: 'activate', label: '활성화', visible: (r) => !r.active, path: (r) => `/api/accounts/${r.id}/activate` },
  ],
  detail: false,
}

const journalLine = (): FieldDef[] => [lookupF('accountId', { required: true }), field('debitAmount', 'money'), field('creditAmount', 'money'), field('memo', 'text')]

export const journalEntries: ResourceDef = {
  title: '전표',
  description: '작성 → 전기(POSTED) → 무효. 차변·대변 합계가 같아야 전기할 수 있습니다',
  module: 'ACCOUNTING',
  basePath: '/api/journal-entries',
  byGolfCourse: true,
  schema: 'AccountingJournalEntrySummary',
  filters: [kw, enumF('status'), field('sourceType', 'text'), ...fromTo],
  columns: ['entryNo', 'businessDate', 'description', 'sourceType', 'status', 'totalDebit', 'totalCredit', 'postedAt'],
  create: { schema: 'AccountingJournalEntryRequest', label: '전표 작성', width: 980, overrides: { lines: { fields: journalLine() } }, initial: () => ({ businessDate: dayjs().format('YYYY-MM-DD'), lines: [{}, {}] }) },
  update: {
    schema: 'AccountingJournalEntryRequest',
    width: 980,
    visible: (r) => r.status === 'DRAFT' && !!r.lines,
    overrides: { lines: { fields: journalLine() } },
    fromRow: (r) => ({ ...r, lines: (r.lines ?? []).map((l: any) => ({ accountId: l.accountId, debitAmount: l.debitAmount, creditAmount: l.creditAmount, memo: l.memo })) }),
  },
  remove: { visible: (r) => r.status === 'DRAFT' },
  actions: [
    { key: 'post', label: '전기', visible: (r) => r.status === 'DRAFT', path: (r) => `/api/journal-entries/${r.id}/post` },
    { key: 'void', label: '무효', danger: true, visible: (r) => r.status === 'POSTED', path: (r) => `/api/journal-entries/${r.id}/void`, schema: 'AccountingVoidRequest' },
  ],
  detail: { schema: 'AccountingJournalEntryResponse' },
}

const expenseOverrides = { paymentMethod: { type: 'enum' as const, options: opts(PAYMENT_METHODS) } }

export const operatingExpenses: ResourceDef = {
  title: '운영비',
  description: '등록 → 승인/반려 → 지급',
  module: 'ACCOUNTING',
  basePath: '/api/operating-expenses',
  byGolfCourse: true,
  schema: 'AccountingExpenseResponse',
  enumScope: 'expense',
  filters: [kw, field('category', 'text'), enumF('status'), lookupF('accountId'), ...fromTo],
  columns: ['expenseDate', 'category', 'vendorName', 'description', 'amount', 'paymentMethod', 'status', 'createdAt'],
  create: { schema: 'AccountingExpenseRequest', overrides: expenseOverrides, initial: () => ({ expenseDate: dayjs().format('YYYY-MM-DD') }) },
  update: { schema: 'AccountingExpenseRequest', overrides: expenseOverrides, visible: (r) => ['PENDING', 'REJECTED'].includes(r.status) },
  remove: { visible: (r) => ['PENDING', 'REJECTED'].includes(r.status) },
  actions: [
    { key: 'approve', label: '승인', visible: (r) => r.status === 'PENDING', path: (r) => `/api/operating-expenses/${r.id}/approve` },
    { key: 'reject', label: '반려', danger: true, visible: (r) => r.status === 'PENDING', path: (r) => `/api/operating-expenses/${r.id}/reject`, schema: 'AccountingExpenseRejectRequest' },
    { key: 'pay', label: '지급', visible: (r) => r.status === 'APPROVED', path: (r) => `/api/operating-expenses/${r.id}/pay`, schema: 'AccountingExpensePayRequest', overrides: expenseOverrides, initial: (r) => ({ paymentMethod: r.paymentMethod }) },
  ],
}

/* 고객관리 -------------------------------------------------------------- */
export const notifications: ResourceDef = {
  title: '고객 알림',
  description: 'SMS·이메일·푸시·카카오톡 발송 대기열과 결과',
  module: 'CRM',
  basePath: '/api/notifications',
  schema: 'CrmNotificationResponse',
  filters: [enumF('status'), enumF('channel'), lookupF('memberId'), ...fromTo],
  columns: ['channel', 'destination', 'templateCode', 'message', 'status', 'scheduledAt', 'sentAt', 'errorMessage'],
  create: { schema: 'CrmNotificationCreateRequest', label: '알림 등록', initial: () => ({ channel: 'SMS' }) },
  actions: [
    { key: 'sent', label: '발송 완료 기록', visible: (r) => r.status === 'QUEUED', path: (r) => `/api/notifications/${r.id}/mark-sent`, schema: 'CrmMarkSentRequest' },
    { key: 'failed', label: '발송 실패 기록', danger: true, visible: (r) => r.status === 'QUEUED', path: (r) => `/api/notifications/${r.id}/mark-failed`, schema: 'CrmMarkFailedRequest' },
    { key: 'retry', label: '재시도', visible: (r) => ['FAILED', 'CANCELLED'].includes(r.status), path: (r) => `/api/notifications/${r.id}/retry`, schema: 'CrmRetryRequest' },
    { key: 'cancel', label: '알림 취소', danger: true, visible: (r) => r.status === 'QUEUED', path: (r) => `/api/notifications/${r.id}/cancel` },
  ],
}

export const promotions: ResourceDef = {
  title: '프로모션',
  module: 'CRM',
  basePath: '/api/promotions',
  schema: 'CrmPromotionResponse',
  filters: [kw, boolF('active'), boolF('current', '진행 중만')],
  columns: ['code', 'name', 'discountType', 'discountValue', 'startsAt', 'endsAt', 'active', 'current'],
  create: { schema: 'CrmPromotionRequest', initial: () => ({ discountType: 'AMOUNT' }) },
  update: { schema: 'CrmPromotionRequest' },
  remove: { label: '비활성화', visible: (r) => r.active },
  actions: [
    ...toggleActive((r) => `/api/promotions/${r.id}/active`),
    { key: 'redeem', label: '사용 등록', visible: (r) => r.active, path: (r) => `/api/promotions/${r.id}/redemptions`, schema: 'CrmRedemptionRequest' },
  ],
  extra: () => <PromotionValidateBox />,
  detail: {
    render: (_d, row) => (
      <SubList title="사용 이력" url={`/api/promotions/${row.id}/redemptions`} paged schema="CrmRedemptionResponse" columns={['redeemedAt', 'memberId', 'reservationId', 'discountAmount']} />
    ),
  },
}

/* 게시판 ---------------------------------------------------------------- */
const BOARD_TITLES = { NOTICE: '공지사항', EVENT: '이벤트', FAQ: 'FAQ', INQUIRY: '고객 문의' } as const
export type BoardType = keyof typeof BOARD_TITLES

const attachmentFields = (): FieldDef[] => [field('fileId', 'file', { required: true }), field('caption', 'text'), field('displayOrder', 'int', { min: 0 })]

export function boards(type: BoardType): ResourceDef {
  const inquiry = type === 'INQUIRY'
  const answerable = type === 'FAQ' || inquiry
  const hideForType: Record<string, false> = {
    type: false,
    ...(inquiry ? {} : { memberId: false, guestName: false, guestPhone: false, guestEmail: false, reservationId: false, inquiryCategory: false }),
    ...(type === 'EVENT' ? {} : { eventStartAt: false, eventEndAt: false }),
    ...(answerable ? {} : { answerContent: false }),
  }
  return {
    title: BOARD_TITLES[type],
    module: 'BOARD',
    basePath: '/api/boards',
    schema: 'BoardRow',
    enumScope: 'inquiry',
    listParams: () => ({ type }),
    filters: [kw, ...(inquiry ? [enumF('inquiryStatus'), enumF('answerStatus')] : [enumF('postStatus'), enumF('visibility'), boolF('pinned')]), ...fromTo, boolF('includeDeleted', '삭제 포함')],
    columns: inquiry
      ? ['createdAt', 'inquiryCategory', 'title', 'authorName', 'inquiryStatus', 'answerStatus', 'answeredAt', 'attachmentCount']
      : ['pinned', 'title', 'authorName', 'postStatus', 'visibility', 'viewCount', 'attachmentCount', ...(type === 'EVENT' ? ['eventStartAt', 'eventEndAt'] : []), 'createdAt'],
    create: {
      schema: 'BoardCreateRequest',
      label: inquiry ? '문의 대리 등록' : '글쓰기',
      width: 900,
      overrides: { ...hideForType, files: { fields: attachmentFields() }, content: { type: 'textarea' } },
      initial: () => ({ visibility: inquiry ? 'PRIVATE' : 'PUBLIC', postStatus: 'PUBLISHED' }),
      transform: (b) => ({ ...b, type }),
    },
    update: { schema: 'BoardUpdateRequest', width: 900, visible: (r) => !r.deletedAt, overrides: { ...hideForType, content: { type: 'textarea' } } },
    remove: { visible: (r) => !r.deletedAt },
    actions: [
      statusAction((r) => `/api/boards/${r.id}/status`, 'BoardPostStatusRequest', { label: '게시 상태 변경', visible: (r) => !r.deletedAt, initial: (r) => ({ status: r.postStatus }) }),
      ...(answerable
        ? [
            { key: 'answer', label: '답변 등록·수정', visible: (r: any) => !r.deletedAt, path: (r: any) => `/api/boards/${r.id}/answer`, schema: 'BoardAnswerRequest', initial: (r: any) => ({ answerContent: r.answerContent }), width: 760 },
            { key: 'unanswer', label: '답변 삭제', danger: true, method: 'delete' as const, visible: (r: any) => !!r.answerContent, path: (r: any) => `/api/boards/${r.id}/answer` },
          ]
        : []),
      ...(inquiry
        ? [statusAction((r) => `/api/boards/${r.id}/inquiry-status`, 'BoardInquiryStatusRequest', { key: 'inquiry', label: '문의 처리 상태', initial: (r) => ({ status: r.inquiryStatus }), overrides: { status: { enumScope: 'inquiry' } } })]
        : []),
      {
        key: 'files',
        label: '첨부 교체',
        method: 'put',
        visible: (r) => !r.deletedAt && !!r.attachments,
        path: (r) => `/api/boards/${r.id}/files`,
        fields: [{ name: 'files', label: '첨부 파일', type: 'list', span: 2, fields: attachmentFields() }],
        initial: (r) => ({ files: (r.attachments ?? []).map((a: any) => ({ fileId: a.fileId, caption: a.caption, displayOrder: a.displayOrder })) }),
      },
    ],
    extra: inquiry ? () => <InquirySummary /> : undefined,
    detail: {
      schema: 'BoardDetail',
      hide: ['content', 'answerContent'],
      render: (d) =>
        d ? (
          <div style={{ marginTop: 16 }}>
            <Typography.Title level={5}>내용</Typography.Title>
            <Typography.Paragraph style={{ whiteSpace: 'pre-wrap', background: '#fafafa', padding: 12, borderRadius: 6 }}>{d.content}</Typography.Paragraph>
            {d.answerContent && (
              <>
                <Typography.Title level={5}>답변</Typography.Title>
                <Typography.Paragraph style={{ whiteSpace: 'pre-wrap', background: '#f0f7f3', padding: 12, borderRadius: 6 }}>{d.answerContent}</Typography.Paragraph>
              </>
            )}
          </div>
        ) : null,
    },
  }
}

export const files: ResourceDef = {
  title: '공통 파일',
  description: '업로드한 이미지·문서. 게시글 첨부·메뉴 이미지에 씁니다',
  basePath: '/api/files',
  schema: 'FileResponse',
  filters: [kw, enumF('category', { options: opts(['IMAGE', 'DOCUMENT', 'OTHER']) }), enumF('uploadStatus'), ...fromTo],
  columns: ['uploadedAt', { key: 'originalFilename', render: (v, r) => <DownloadLink file={r} label={v} /> }, 'fileCategory', 'mimeType', { key: 'fileSizeBytes', title: '크기', render: (v) => `${(Number(v) / 1024).toFixed(1)} KB` }, 'uploadStatus'],
  remove: { visible: (r) => r.uploadStatus !== 'DELETED' },
  extra: () => <FileUploader />,
}

/* 시스템 ---------------------------------------------------------------- */
const roleOverride = { role: { type: 'enum' as const, options: ADMIN_ROLES.map((r) => ({ value: r, label: ADMIN_ROLE_LABELS[r] })), help: 'ADMIN 은 모든 기능 허용. 그 외는 지정한 역할의 권한을 따릅니다' } }

export const adminUsers: ResourceDef = {
  title: '직원 계정',
  description: 'ERP 로그인 계정과 역할',
  module: 'SYSTEM',
  basePath: '/api/admin-users',
  schema: 'SystemAdminUserResponse',
  filters: [kw, enumF('role', { options: ADMIN_ROLES.map((r) => ({ value: r, label: ADMIN_ROLE_LABELS[r] })) }), boolF('active')],
  columns: ['username', 'displayName', { key: 'role', render: (v) => ADMIN_ROLE_LABELS[v] ?? v }, 'department', 'phone', 'email', { key: 'roles', render: (v: any[]) => (v ?? []).map((r) => r.name).join(', ') || '-' }, 'active', 'lastLoginAt'],
  create: { schema: 'SystemAdminUserCreateRequest', overrides: roleOverride, initial: () => ({ role: 'STAFF' }) },
  update: { schema: 'SystemAdminUserUpdateRequest', overrides: roleOverride },
  actions: [
    { key: 'roles', label: '역할 지정', method: 'put', path: (r) => `/api/admin-users/${r.id}/roles`, schema: 'SystemRoleIdsRequest', initial: (r) => ({ roleIds: (r.roles ?? []).map((x: any) => x.id) }) },
    { key: 'pw', label: '비밀번호 초기화', path: (r) => `/api/admin-users/${r.id}/reset-password`, schema: 'SystemResetPasswordRequest' },
    ...toggleActive((r) => `/api/admin-users/${r.id}/active`),
  ],
}

export const auditLogs: ResourceDef = {
  title: '감사 로그',
  module: 'AUDIT',
  basePath: '/api/audit-logs',
  schema: 'AuditLogResponse',
  filters: [field('entityType', 'text'), field('entityId', 'int'), field('actor', 'text'), field('action', 'text'), ...fromTo],
  columns: ['createdAt', 'actorUsername', 'action', 'entityType', 'entityId'],
}

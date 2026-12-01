import type { ResourceDef } from '@/components/CrudPage'
import type { FieldDef } from '@/lib/schema'
import OrderItemsPanel from '@/pages/store/OrderItemsPanel'
import { boolF, enumF, field, fromTo, kw, lookupF, opts, statusAction, toggleActive } from './helpers'

export const storeBrands: ResourceDef = {
  title: '입점 브랜드',
  module: 'TENANT',
  basePath: '/api/store-brands',
  schema: 'StoreBrandResponse',
  filters: [kw, boolF('active')],
  columns: ['brandCode', 'brandName', 'businessName', 'businessRegistrationNo', 'contactName', 'contactPhone', 'totalStores', 'active'],
  create: { schema: 'StoreBrandCreateRequest' },
  update: { schema: 'StoreBrandUpdateRequest' },
  actions: toggleActive((r) => `/api/store-brands/${r.id}/active`),
}

export const tenantStores: ResourceDef = {
  title: '입점 매장',
  description: '레스토랑·카페 입점 매장과 임대 계약',
  module: 'TENANT',
  basePath: '/api/tenant-stores',
  byGolfCourse: true,
  schema: 'StoreTenantStoreResponse',
  enumScope: 'store',
  filters: [kw, enumF('storeType', { options: opts(['RESTAURANT', 'CAFE']) }), enumF('status'), lookupF('storeBrandId'), boolF('externalTenant'), field('leaseExpiringWithinDays', 'int', { min: 1 })],
  columns: ['storeCode', 'storeName', 'storeType', 'storeBrandName', 'location', 'leaseStartDate', 'leaseEndDate', 'leaseDaysRemaining', 'monthlyRent', 'status', 'externalTenant'],
  create: { schema: 'StoreTenantStoreCreateRequest', initial: () => ({ externalTenant: true }) },
  update: { schema: 'StoreTenantStoreUpdateRequest' },
  actions: [
    { key: 'menu', label: '메뉴 관리', readOnly: true, onClick: (r, ctx) => ctx.navigate(`/tenant-stores/${r.id}/menu`) },
    statusAction((r) => `/api/tenant-stores/${r.id}/status`, 'StoreStatusRequest', { overrides: { status: { enumScope: 'store' } } }),
  ],
}

const storeIdHidden: FieldDef = { name: 'storeId', label: '매장', type: 'int', hidden: true }

/** 매장별 메뉴 분류 */
export const menuCategories = (storeId: number): ResourceDef => ({
  title: '메뉴 분류',
  module: 'TENANT',
  basePath: `/api/tenant-stores/${storeId}/menu-categories`,
  paged: false,
  schema: 'StoreMenuCategoryResponse',
  columns: ['displayOrder', 'categoryName', 'itemCount', 'active'],
  create: { schema: 'StoreMenuCategoryRequest' },
  update: { schema: 'StoreMenuCategoryRequest' },
  actions: toggleActive((r) => `/api/tenant-stores/${storeId}/menu-categories/${r.id}/active`),
  detail: false,
})

const menuCategory = (storeId: number) => ({ categoryId: { type: 'lookup' as const, lookup: 'menuCategoryId' as const, lookupParams: () => ({ storeId }) } })

/** 매장별 메뉴 */
export const menuItems = (storeId: number): ResourceDef => ({
  title: '메뉴',
  module: 'TENANT',
  basePath: `/api/tenant-stores/${storeId}/menu-items`,
  paged: false,
  schema: 'StoreMenuItemResponse',
  filters: [kw, field('categoryId', 'lookup', { lookup: 'menuCategoryId', lookupParams: () => ({ storeId }) }), boolF('available', '판매 가능')],
  columns: ['displayOrder', 'menuCode', 'menuName', 'categoryName', 'salePrice', 'available', 'description'],
  create: { schema: 'StoreMenuItemCreateRequest', overrides: menuCategory(storeId), initial: () => ({ available: true }) },
  update: { schema: 'StoreMenuItemUpdateRequest', overrides: menuCategory(storeId) },
  actions: [
    { key: 'soldout', label: '품절', danger: true, method: 'patch', visible: (r) => r.available, path: (r) => `/api/tenant-stores/${storeId}/menu-items/${r.id}/availability`, transform: () => ({ available: false }) },
    { key: 'available', label: '판매 재개', method: 'patch', visible: (r) => !r.available, path: (r) => `/api/tenant-stores/${storeId}/menu-items/${r.id}/availability`, transform: () => ({ available: true }) },
  ],
})

const orderLine = (): FieldDef[] => [
  lookupF('menuItemId', { lookup: 'menuItemId', required: true, lookupParams: (v) => (v.storeId ? { storeId: v.storeId } : null) }),
  field('quantity', 'number', { required: true, min: 1 }),
  field('discountAmount', 'money'),
  field('itemRequest', 'text'),
]

export const storeOrders: ResourceDef = {
  title: '매장 주문',
  module: 'STORE_ORDER',
  basePath: '/api/store-orders',
  byGolfCourse: true,
  schema: 'StoreOrderRow',
  enumScope: 'order',
  filters: [kw, lookupF('storeId'), enumF('status'), enumF('paymentStatus'), enumF('orderType'), ...fromTo],
  columns: ['orderNo', 'storeName', 'customerName', 'orderType', 'itemCount', 'totalAmount', 'status', 'paymentStatus', 'orderedAt', 'paidAt'],
  create: {
    schema: 'StoreOrderCreateRequest',
    label: '주문 접수',
    width: 980,
    overrides: { items: { fields: orderLine() } },
    initial: () => ({ orderType: 'DINE_IN', items: [{ quantity: 1 }] }),
  },
  actions: [
    statusAction((r) => `/api/store-orders/${r.id}/status`, 'StoreOrderStatusRequest', { visible: (r) => !['COMPLETED', 'CANCELLED'].includes(r.status), overrides: { status: { enumScope: 'order' } } }),
    { key: 'add', label: '항목 추가', visible: (r) => !['COMPLETED', 'CANCELLED'].includes(r.status) && r.paymentStatus === 'UNPAID', path: (r) => `/api/store-orders/${r.id}/items`, fields: [storeIdHidden, ...orderLine()], initial: (r) => ({ storeId: r.storeId, quantity: 1 }) },
    { key: 'pay', label: '결제', visible: (r) => r.paymentStatus === 'UNPAID' && r.status !== 'CANCELLED', path: (r) => `/api/store-orders/${r.id}/pay`, confirm: '주문을 결제 완료로 처리합니다.' },
    { key: 'refund', label: '환불', danger: true, visible: (r) => r.paymentStatus === 'PAID', path: (r) => `/api/store-orders/${r.id}/refund`, schema: 'StoreOrderRefundRequest' },
    { key: 'cancel', label: '주문 취소', danger: true, visible: (r) => r.status !== 'CANCELLED' && r.paymentStatus !== 'PAID', path: (r) => `/api/store-orders/${r.id}/cancel`, schema: 'StoreOrderCancelOrderRequest' },
  ],
  detail: { schema: 'StoreOrderResponse', hide: ['items'], render: (d) => (d ? <OrderItemsPanel order={d} /> : null) },
}

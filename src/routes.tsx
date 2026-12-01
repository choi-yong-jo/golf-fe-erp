import type { ReactNode } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Spin } from 'antd'
import {
  AccountBookOutlined,
  AppstoreOutlined,
  CalendarOutlined,
  MessageOutlined,
  DashboardOutlined,
  FlagOutlined,
  HomeOutlined,
  NotificationOutlined,
  SafetyOutlined,
  ShopOutlined,
  SkinOutlined,
  TeamOutlined,
  ToolOutlined,
  WalletOutlined,
  InboxOutlined,
  IdcardOutlined,
} from '@ant-design/icons'
import { useAuth } from '@/auth/AuthContext'
import CrudPage, { type ResourceDef } from '@/components/CrudPage'
import AppLayout from '@/components/AppLayout'
import LoginPage from '@/pages/LoginPage'
import DashboardPage from '@/pages/dashboard/DashboardPage'
import TeeTimesPage from '@/pages/teetimes/TeeTimesPage'
import RoundBoardPage from '@/pages/rounds/RoundBoardPage'
import RoundDetailPage from '@/pages/rounds/RoundDetailPage'
import CourseHolesPage from '@/pages/golf/CourseHolesPage'
import FacilityCalendarPage from '@/pages/facility/FacilityCalendarPage'
import LodgingCalendarPage from '@/pages/lodging/LodgingCalendarPage'
import StoreMenuPage from '@/pages/store/StoreMenuPage'
import StoreSalesPage from '@/pages/store/StoreSalesPage'
import TrialBalancePage from '@/pages/accounting/TrialBalancePage'
import RolesPage from '@/pages/system/RolesPage'
import * as M from '@/resources/master'
import * as O from '@/resources/operation'
import * as F from '@/resources/facility'
import * as S from '@/resources/store'
import * as R from '@/resources/rental'
import * as B from '@/resources/backoffice'

export interface MenuNode {
  key: string
  label: string
  icon?: ReactNode
  /** 권한 모듈(ErpModule). 없으면 로그인만 되면 보인다 */
  module?: string
  element?: ReactNode
  children?: MenuNode[]
}

const crud = (path: string, def: ResourceDef): MenuNode => ({ key: path, label: def.title, module: def.module, element: <CrudPage key={path} def={def} /> })

export const MENU: MenuNode[] = [
  { key: '/', label: '대시보드', icon: <DashboardOutlined />, element: <DashboardPage /> },
  {
    key: 'ops',
    label: '운영',
    icon: <FlagOutlined />,
    children: [
      { key: '/rounds/board', label: '라운드 현황판', module: 'ROUND', element: <RoundBoardPage /> },
      crud('/rounds', O.rounds),
      { key: '/tee-times', label: '티타임', module: 'TEE_TIME', element: <TeeTimesPage /> },
      crud('/reservations', O.reservations),
      crud('/payments', O.payments),
    ],
  },
  { key: 'member', label: '회원', icon: <TeamOutlined />, children: [crud('/members', M.members)] },
  {
    key: 'golf',
    label: '골프장·자원',
    icon: <HomeOutlined />,
    children: [crud('/golf-courses', M.golfCourses), crud('/courses', M.courses), crud('/caddies', M.caddies), crud('/carts', M.carts)],
  },
  {
    key: 'fee',
    label: '요금·정산',
    icon: <WalletOutlined />,
    children: [crud('/fee-policies', M.feePolicies), crud('/service-fees', M.serviceFees), crud('/daily-settlements', O.dailySettlements), crud('/settlements', O.settlements)],
  },
  {
    key: 'facility',
    label: '회의실·연회장',
    icon: <AppstoreOutlined />,
    children: [
      crud('/facilities', F.facilities),
      crud('/facility-room-types', F.facilityRoomTypes),
      crud('/facility-units', F.facilityUnits),
      crud('/facility-bookings', F.facilityBookings),
      { key: '/facility-bookings/calendar', label: '시설 예약 달력', module: 'FACILITY', element: <FacilityCalendarPage /> },
    ],
  },
  {
    key: 'lodging',
    label: '숙박',
    icon: <CalendarOutlined />,
    children: [
      crud('/lodging-room-types', F.lodgingRoomTypes),
      crud('/lodging-rooms', F.lodgingRooms),
      crud('/lodging-bookings', F.lodgingBookings),
      { key: '/lodging-bookings/calendar', label: '숙박 예약 달력', module: 'LODGING', element: <LodgingCalendarPage /> },
    ],
  },
  {
    key: 'store',
    label: '입점 매장',
    icon: <ShopOutlined />,
    children: [
      crud('/store-brands', S.storeBrands),
      crud('/tenant-stores', S.tenantStores),
      crud('/store-orders', S.storeOrders),
      { key: '/store-orders/summary', label: '매장 매출', module: 'STORE_ORDER', element: <StoreSalesPage /> },
    ],
  },
  {
    key: 'rental',
    label: '장비 렌탈',
    icon: <SkinOutlined />,
    children: [crud('/rentals', R.rentals), crud('/rental-equipment', R.rentalEquipment), crud('/rental-stocks', R.rentalStocks), crud('/rental-stock-transactions', R.rentalStockTxns)],
  },
  { key: 'equipment', label: '장비·정비', icon: <ToolOutlined />, children: [crud('/equipment', R.equipment), crud('/equipment-maintenances', R.maintenances)] },
  {
    key: 'inventory',
    label: '재고·구매',
    icon: <InboxOutlined />,
    children: [crud('/inventory-items', B.inventoryItems), crud('/inventory-transactions', B.inventoryTransactions), crud('/purchase-orders', B.purchaseOrders)],
  },
  { key: 'hr', label: '인사·급여', icon: <IdcardOutlined />, children: [crud('/staff', B.staff), crud('/staff-shifts', B.staffShifts), crud('/payrolls', B.payrolls)] },
  {
    key: 'accounting',
    label: '회계',
    icon: <AccountBookOutlined />,
    children: [
      crud('/journal-entries', B.journalEntries),
      crud('/operating-expenses', B.operatingExpenses),
      crud('/accounts', B.accounts),
      { key: '/trial-balance', label: '시산표', module: 'ACCOUNTING', element: <TrialBalancePage /> },
    ],
  },
  { key: 'crm', label: '고객관리', icon: <MessageOutlined />, children: [crud('/notifications', B.notifications), crud('/promotions', B.promotions)] },
  {
    key: 'board',
    label: '게시판',
    icon: <NotificationOutlined />,
    children: [
      crud('/boards/notice', B.boards('NOTICE')),
      crud('/boards/event', B.boards('EVENT')),
      crud('/boards/faq', B.boards('FAQ')),
      crud('/boards/inquiry', B.boards('INQUIRY')),
      crud('/files', B.files),
    ],
  },
  {
    key: 'system',
    label: '시스템',
    icon: <SafetyOutlined />,
    children: [crud('/admin-users', B.adminUsers), { key: '/roles', label: '역할·권한', module: 'SYSTEM', element: <RolesPage /> }, crud('/audit-logs', B.auditLogs)],
  },
]

/** 메뉴에 없는 하위 화면 */
const EXTRA_ROUTES: { path: string; module?: string; element: ReactNode }[] = [
  { path: '/rounds/:id', module: 'ROUND', element: <RoundDetailPage /> },
  { path: '/courses/:id/holes', module: 'COURSE', element: <CourseHolesPage /> },
  { path: '/tenant-stores/:storeId/menu', module: 'TENANT', element: <StoreMenuPage /> },
]

export function flatMenu(nodes: MenuNode[] = MENU): MenuNode[] {
  return nodes.flatMap((n) => (n.children ? flatMenu(n.children) : [n]))
}

function Guard({ module, children }: { module?: string; children: ReactNode }) {
  const { can } = useAuth()
  if (module && !can(module)) return <Navigate to="/" replace />
  return <>{children}</>
}

function RequireAuth({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth()
  const location = useLocation()
  if (loading) return <div style={{ height: '100%', display: 'grid', placeItems: 'center' }}><Spin size="large" /></div>
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname + location.search }} />
  return <>{children}</>
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<RequireAuth><AppLayout menu={MENU} /></RequireAuth>}>
        {flatMenu().map((m) => (
          <Route key={m.key} path={m.key} element={<Guard module={m.module}>{m.element}</Guard>} />
        ))}
        {EXTRA_ROUTES.map((r) => (
          <Route key={r.path} path={r.path} element={<Guard module={r.module}>{r.element}</Guard>} />
        ))}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

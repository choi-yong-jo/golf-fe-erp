import { useMemo, useState } from 'react'
import { Avatar, Breadcrumb, Dropdown, Layout, Menu, Select, Space, Typography, type MenuProps } from 'antd'
import { KeyOutlined, LogoutOutlined, MenuFoldOutlined, MenuUnfoldOutlined, UserOutlined } from '@ant-design/icons'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { api } from '@/api/client'
import { useAuth } from '@/auth/AuthContext'
import { useGolfCourse } from '@/auth/GolfCourseContext'
import { ADMIN_ROLE_LABELS } from '@/lib/enums'
import { fieldsFromSchema } from '@/lib/schema'
import type { MenuNode } from '@/routes'
import FormModal from './FormModal'

function filterMenu(nodes: MenuNode[], can: (m: string) => boolean): MenuNode[] {
  return nodes
    .map((n) => (n.children ? { ...n, children: filterMenu(n.children, can) } : n))
    .filter((n) => (n.children ? n.children.length > 0 : !n.module || can(n.module)))
}

function toItems(nodes: MenuNode[]): MenuProps['items'] {
  return nodes.map((n) => ({ key: n.key, icon: n.icon, label: n.label, children: n.children ? toItems(n.children) : undefined }))
}

/** 현재 경로에 가장 길게 맞는 메뉴 키 */
function findSelected(nodes: MenuNode[], path: string, parents: MenuNode[] = []): { node: MenuNode; parents: MenuNode[] } | undefined {
  let best: { node: MenuNode; parents: MenuNode[] } | undefined
  for (const n of nodes) {
    const hit = n.children
      ? findSelected(n.children, path, [...parents, n])
      : (n.key === path || (n.key !== '/' && path.startsWith(`${n.key}/`))) ? { node: n, parents } : undefined
    if (hit && (!best || hit.node.key.length > best.node.key.length)) best = hit
  }
  return best
}

export default function AppLayout({ menu }: { menu: MenuNode[] }) {
  const { user, logout, can } = useAuth()
  const { golfCourses, golfCourseId, setGolfCourseId } = useGolfCourse()
  const navigate = useNavigate()
  const location = useLocation()
  const [collapsed, setCollapsed] = useState(false)
  const [pwOpen, setPwOpen] = useState(false)

  const visible = useMemo(() => filterMenu(menu, (m) => can(m)), [menu, can])
  const selected = findSelected(visible, location.pathname)
  const [openKeys, setOpenKeys] = useState<string[]>(() => selected?.parents.map((p) => p.key) ?? [])

  return (
    <Layout style={{ minHeight: '100%' }}>
      <Layout.Sider collapsible collapsed={collapsed} trigger={null} width={220} style={{ position: 'sticky', top: 0, height: '100vh', overflow: 'auto' }}>
        <div className="app-logo" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
          <span style={{ fontSize: 22 }}>⛳</span>
          {!collapsed && <span>골프장 ERP</span>}
        </div>
        <Menu
          theme="dark"
          mode="inline"
          items={toItems(visible)}
          selectedKeys={selected ? [selected.node.key] : []}
          openKeys={collapsed ? undefined : openKeys}
          onOpenChange={setOpenKeys}
          onClick={({ key }) => navigate(key)}
        />
      </Layout.Sider>
      <Layout>
        <Layout.Header className="app-header">
          <Space size="middle">
            <span onClick={() => setCollapsed(!collapsed)} style={{ cursor: 'pointer', fontSize: 18 }}>
              {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            </span>
            <Breadcrumb items={[...(selected?.parents ?? []), ...(selected ? [selected.node] : [])].map((n) => ({ title: n.label }))} />
          </Space>
          <Space size="middle">
            <Space size={6}>
              <Typography.Text type="secondary">골프장</Typography.Text>
              <Select
                style={{ minWidth: 180 }}
                value={golfCourseId}
                onChange={setGolfCourseId}
                placeholder="골프장 없음"
                options={golfCourses.map((g) => ({ value: g.id, label: `${g.courseName}${g.active ? '' : ' (미사용)'}` }))}
              />
            </Space>
            <Dropdown
              menu={{
                items: [
                  { key: 'pw', icon: <KeyOutlined />, label: '비밀번호 변경' },
                  { type: 'divider' },
                  { key: 'logout', icon: <LogoutOutlined />, label: '로그아웃', danger: true },
                ],
                onClick: ({ key }) => (key === 'logout' ? (logout(), navigate('/login')) : setPwOpen(true)),
              }}
            >
              <Space style={{ cursor: 'pointer' }}>
                <Avatar size="small" icon={<UserOutlined />} style={{ background: '#1f7a4d' }} />
                <span>{user?.displayName}</span>
                <Typography.Text type="secondary" style={{ fontSize: 12 }}>{ADMIN_ROLE_LABELS[user?.role ?? ''] ?? user?.role}</Typography.Text>
              </Space>
            </Dropdown>
          </Space>
        </Layout.Header>
        <Layout.Content style={{ padding: 20 }}>
          {golfCourses.length === 0 && location.pathname !== '/golf-courses' && can('COURSE', true) ? (
            <Typography.Paragraph type="warning">
              등록된 골프장이 없습니다. <a onClick={() => navigate('/golf-courses')}>골프장을 먼저 등록하세요.</a>
            </Typography.Paragraph>
          ) : null}
          <Outlet />
        </Layout.Content>
      </Layout>
      <FormModal
        open={pwOpen}
        title="비밀번호 변경"
        fields={fieldsFromSchema('SystemChangePasswordRequest')}
        okText="변경"
        onClose={() => setPwOpen(false)}
        onSubmit={(body) => api.post('/api/auth/password', body)}
      />
    </Layout>
  )
}

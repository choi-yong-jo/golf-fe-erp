import { useEffect, useMemo, useState } from 'react'
import { Alert, App, Checkbox, Modal, Table } from 'antd'
import { useQuery } from '@tanstack/react-query'
import { api, errorMessage } from '@/api/client'
import type { Schema } from '@/api/types'
import CrudPage, { useInvalidate, type ResourceDef } from '@/components/CrudPage'

type Role = Schema<'SystemRoleResponse'>
type Permission = Schema<'SystemPermissionResponse'>

/** 모듈 × (읽기/쓰기) 체크 표 */
function PermissionModal({ role, onClose }: { role: Role; onClose: () => void }) {
  const { message } = App.useApp()
  const invalidate = useInvalidate()
  const [codes, setCodes] = useState<Set<string>>(new Set(role.permissionCodes ?? []))
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string>()
  const { data: perms = [], isLoading } = useQuery({ queryKey: ['/api/permissions'], queryFn: () => api.get<Permission[]>('/api/permissions') })
  useEffect(() => setCodes(new Set(role.permissionCodes ?? [])), [role])

  const modules = useMemo(() => {
    const m = new Map<string, { module: string; label: string; read?: Permission; write?: Permission }>()
    for (const p of perms) {
      const key = p.moduleCode!
      const row = m.get(key) ?? { module: key, label: (p.name ?? key).replace(/\s*(조회|등록·수정|읽기|쓰기|READ|WRITE)$/i, '') }
      if (p.code?.endsWith('_WRITE')) row.write = p
      else row.read = p
      m.set(key, row)
    }
    return [...m.values()]
  }, [perms])

  const toggle = (code: string | undefined, on: boolean) => {
    if (!code) return
    const next = new Set(codes)
    if (on) next.add(code)
    else next.delete(code)
    setCodes(next)
  }

  const save = async () => {
    setSaving(true)
    setError(undefined)
    try {
      await api.put(`/api/roles/${role.id}/permissions`, { permissionCodes: [...codes] })
      message.success('권한을 저장했습니다.')
      invalidate()
      onClose()
    } catch (e) {
      setError(errorMessage(e))
    } finally {
      setSaving(false)
    }
  }

  return (
    <Modal open title={`${role.name} 권한 지정`} onCancel={onClose} onOk={save} okText="저장" cancelText="닫기" confirmLoading={saving} width={640}>
      {error && <Alert type="error" showIcon message={error} style={{ marginBottom: 12 }} />}
      <Alert type="info" showIcon style={{ marginBottom: 12 }} message="쓰기 권한이 있으면 조회도 할 수 있습니다. 직원 계정의 역할(role)이 ADMIN 이면 모든 기능을 쓸 수 있습니다." />
      <Table
        size="small"
        rowKey="module"
        loading={isLoading}
        dataSource={modules}
        pagination={false}
        scroll={{ y: 480 }}
        columns={[
          { title: '모듈', dataIndex: 'label', render: (v, r) => <>{v} <span style={{ color: '#999' }}>{r.module}</span></> },
          { title: '조회', align: 'center', width: 80, render: (_, r) => <Checkbox checked={!!r.read && codes.has(r.read.code!)} disabled={!r.read} onChange={(e) => toggle(r.read?.code, e.target.checked)} /> },
          { title: '쓰기', align: 'center', width: 80, render: (_, r) => <Checkbox checked={!!r.write && codes.has(r.write.code!)} disabled={!r.write} onChange={(e) => toggle(r.write?.code, e.target.checked)} /> },
        ]}
      />
    </Modal>
  )
}

export default function RolesPage() {
  const [editing, setEditing] = useState<Role | null>(null)
  const def = useMemo<ResourceDef>(
    () => ({
      title: '역할·권한',
      description: '역할마다 모듈별 조회·쓰기 권한을 지정하고, 직원 계정에 역할을 부여합니다',
      module: 'SYSTEM',
      basePath: '/api/roles',
      paged: false,
      schema: 'SystemRoleResponse',
      filters: [],
      columns: ['code', 'name', 'description', { key: 'permissionCodes', title: '권한 수', render: (v: string[]) => (v ?? []).length }, 'active'],
      create: { schema: 'SystemRoleCreateRequest', overrides: { permissionCodes: false } },
      update: { schema: 'SystemRoleUpdateRequest' },
      remove: {},
      actions: [{ key: 'perm', label: '권한 지정', onClick: (r) => setEditing(r) }],
      onRowClick: (r) => setEditing(r),
      detail: false,
    }),
    [],
  )
  return (
    <>
      <CrudPage def={def} />
      {editing && <PermissionModal role={editing} onClose={() => setEditing(null)} />}
    </>
  )
}


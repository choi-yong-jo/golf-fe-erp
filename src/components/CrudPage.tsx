import { useMemo, useState, type ReactNode } from 'react'
import { App, Button, Card, Drawer, Dropdown, Form, Space, Table, Typography, type TableColumnsType } from 'antd'
import { DeleteOutlined, DownOutlined, EditOutlined, PlusOutlined, ReloadOutlined, SearchOutlined } from '@ant-design/icons'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate, useSearchParams, type NavigateFunction } from 'react-router-dom'
import { api, errorMessage } from '@/api/client'
import type { PageResult } from '@/api/types'
import { useAuth } from '@/auth/AuthContext'
import { useGolfCourse } from '@/auth/GolfCourseContext'
import { fieldLabel } from '@/lib/labels'
import { fieldsFromSchema, propEnum, propType, type FieldDef, type FieldOverride, type FieldType } from '@/lib/schema'
import DataView from './DataView'
import FormModal from './FormModal'
import { FieldControl, toRequestBody } from './SchemaForm'
import { renderValue } from './Value'

/* ------------------------------------------------------------------ */
/* 설정 타입                                                             */
/* ------------------------------------------------------------------ */

export interface Ctx {
  golfCourseId?: number
  refresh: () => void
  navigate: NavigateFunction
  /** 결과를 모달로 보여 준다 */
  showResult: (title: ReactNode, data: any, schema?: string) => void
}

export interface ColumnDef {
  key: string
  title?: string
  type?: FieldType
  scope?: string
  width?: number
  align?: 'left' | 'right' | 'center'
  render?: (value: any, row: any) => ReactNode
}
export type Col = string | ColumnDef

export interface ActionDef {
  key: string
  label: string
  danger?: boolean
  icon?: ReactNode
  visible?: (row: any) => boolean
  method?: 'get' | 'post' | 'put' | 'patch' | 'delete'
  /** body = 입력 폼 값(폼이 있을 때) */
  path?: (row: any, body: Record<string, any>, ctx: Ctx) => string
  /** 입력 값을 본문 대신 쿼리 파라미터로 보낸다 */
  asQuery?: boolean
  /** 응답을 받은 뒤 처리(기본: 성공 메시지) */
  onResult?: (result: any, row: any, ctx: Ctx) => void
  /** 요청 본문 스키마 -> 입력 모달 */
  schema?: string
  overrides?: Record<string, FieldOverride>
  fields?: FieldDef[] | ((row: any) => FieldDef[])
  initial?: (row: any, ctx: Ctx) => Record<string, any>
  transform?: (body: Record<string, any>, row: any) => any
  /** 폼 없이 확인만 받는다 */
  confirm?: string | ((row: any) => string)
  /** 직접 처리(화면 이동 등) */
  onClick?: (row: any, ctx: Ctx) => void
  /** true 면 읽기 권한만 있어도 보인다 */
  readOnly?: boolean
  width?: number
}

export interface FormDef {
  schema: string
  path?: string | ((row: any) => string)
  method?: 'post' | 'put' | 'patch'
  overrides?: Record<string, FieldOverride>
  extra?: FieldDef[]
  /** 스키마 필드 앞에 둘 필드 */
  prepend?: FieldDef[]
  initial?: (ctx: Ctx) => Record<string, any>
  /** 수정 폼 초기값(응답 -> 요청 필드) */
  fromRow?: (row: any) => Record<string, any>
  transform?: (body: Record<string, any>, row?: any) => any
  visible?: (row: any) => boolean
  label?: string
  width?: number
}

export interface ResourceDef {
  title: string
  description?: ReactNode
  /** 권한 모듈(ErpModule). 쓰기 권한이 없으면 등록·수정 버튼을 숨긴다 */
  module?: string
  basePath: string
  /** 목록 URL(기본 basePath) */
  listPath?: string
  /** PageResult 로 오면 true(기본) */
  paged?: boolean
  rowKey?: string
  /** 응답 스키마(컬럼 타입 추론) */
  schema?: string
  enumScope?: string
  filters?: FieldDef[]
  /** 고정 조회 조건 */
  listParams?: (ctx: Ctx) => Record<string, unknown>
  /** 현재 골프장으로 거른다 */
  byGolfCourse?: boolean
  columns: Col[]
  create?: FormDef
  update?: FormDef
  remove?: { path?: (row: any) => string; label?: string; confirm?: string; visible?: (row: any) => boolean }
  detail?:
    | false
    | {
        path?: (row: any) => string
        unwrap?: (data: any) => any
        schema?: string
        hide?: string[]
        width?: number
        render?: (data: any, row: any, ctx: Ctx) => ReactNode
      }
  actions?: ActionDef[]
  toolbar?: ActionDef[]
  /** 목록 위에 추가로 보일 내용 */
  extra?: (ctx: Ctx) => ReactNode
  pageSize?: number
  /** 행 클릭 시 상세 대신 처리 */
  onRowClick?: (row: any, ctx: Ctx) => void
}

/* ------------------------------------------------------------------ */
/* 동작 실행 훅                                                          */
/* ------------------------------------------------------------------ */

/** 저장 뒤 조회 결과를 모두 다시 받는다(ERP 화면은 서로 얽혀 있어 전체 무효화가 단순하고 안전하다) */
export function useInvalidate() {
  const qc = useQueryClient()
  return () => qc.invalidateQueries()
}

interface ModalState {
  title: ReactNode
  fields: FieldDef[]
  initial?: Record<string, any>
  submit: (body: Record<string, any>) => Promise<unknown>
  okText?: string
  danger?: boolean
  width?: number
}

/** 행 동작·폼 모달을 함께 관리한다. 상세 화면 등에서도 쓴다. */
export function useActionRunner(onDone?: () => void) {
  const { modal, message } = App.useApp()
  const navigate = useNavigate()
  const { golfCourseId } = useGolfCourse()
  const invalidate = useInvalidate()
  const [state, setState] = useState<ModalState | null>(null)

  const refresh = () => {
    invalidate()
    onDone?.()
  }
  const showResult: Ctx['showResult'] = (title, data, schema) =>
    modal.info({ title, width: 860, icon: null, okText: '닫기', content: <DataView data={data} schema={schema} /> })
  const ctx: Ctx = { golfCourseId, refresh, navigate, showResult }

  const call = (a: ActionDef, row: any, body: Record<string, any>, hasForm: boolean) => {
    const url = a.path!(row, body, ctx)
    const method = a.method ?? 'post'
    const payload = a.transform ? a.transform(body, row) : hasForm ? body : undefined
    if (method === 'get') return api.get(url, payload)
    if (method === 'delete') return api.delete(url)
    if (a.asQuery) return api.post(url, undefined, payload)
    return (api as any)[method](url, payload)
  }

  const done = (a: ActionDef, row: any, result: unknown) => {
    if (a.onResult) a.onResult(result, row, ctx)
    else message.success(`${a.label} 처리했습니다.`)
    if (a.method !== 'get') refresh()
  }

  const run = (a: ActionDef, row: any) => {
    if (a.onClick) return a.onClick(row, ctx)
    const fields = typeof a.fields === 'function' ? a.fields(row) : a.fields ?? (a.schema ? fieldsFromSchema(a.schema, a.overrides) : [])
    if (fields.length) {
      setState({
        title: a.label,
        fields,
        initial: a.initial?.(row, ctx),
        danger: a.danger,
        okText: a.method === 'get' ? '조회' : a.label,
        width: a.width,
        submit: async (body) => done(a, row, await call(a, row, body, true)),
      })
      return
    }
    const text = typeof a.confirm === 'function' ? a.confirm(row) : a.confirm
    modal.confirm({
      title: a.label,
      content: text ?? `${a.label} 하시겠습니까?`,
      okText: a.label,
      cancelText: '닫기',
      okButtonProps: { danger: a.danger },
      onOk: async () => {
        try {
          done(a, row, await call(a, row, {}, false))
        } catch (e) {
          message.error(errorMessage(e))
          throw e
        }
      },
    })
  }

  const openForm = (s: ModalState) => setState(s)

  const element = state ? (
    <FormModal
      open
      title={state.title}
      fields={state.fields}
      initial={state.initial}
      okText={state.okText}
      danger={state.danger}
      width={state.width}
      onSubmit={state.submit}
      onClose={() => setState(null)}
    />
  ) : null

  return { run, openForm, element, ctx }
}

/* ------------------------------------------------------------------ */
/* 컬럼                                                                  */
/* ------------------------------------------------------------------ */

export function buildColumns(cols: Col[], schema?: string, enumScope?: string): TableColumnsType<any> {
  return cols.map((c) => {
    const d: ColumnDef = typeof c === 'string' ? { key: c } : c
    const type = d.type ?? propType(schema, d.key)
    const align = d.align ?? (type === 'money' || type === 'number' || type === 'int' ? 'right' : type === 'bool' ? 'center' : undefined)
    return {
      key: d.key,
      dataIndex: d.key.split('.'),
      title: d.title ?? fieldLabel(d.key.split('.').pop()!),
      width: d.width,
      align,
      ellipsis: type === 'textarea' || d.key === 'memo' || d.key === 'description',
      render: (v: any, row: any) => (d.render ? d.render(v, row) : renderValue(d.key, v, type, d.scope ?? enumScope)),
    }
  })
}

/* ------------------------------------------------------------------ */
/* 조회 조건                                                             */
/* ------------------------------------------------------------------ */

function FilterBar({ filters, onSearch, schema, scope, initial }: { filters: FieldDef[]; onSearch: (v: Record<string, any>) => void; schema?: string; scope?: string; initial?: Record<string, any> }) {
  const [form] = Form.useForm()
  const submit = () => onSearch(toRequestBody(filters, form.getFieldsValue(true)))
  return (
    <Form form={form} layout="inline" onFinish={submit} className="filter-bar" initialValues={initial}>
      <Form.Item noStyle shouldUpdate>
        {() => {
          const values = form.getFieldsValue(true)
          return filters.map((f0) => {
            const f = f0.type === 'enum' && !f0.options && schema ? { ...f0, options: (propEnum(schema, f0.name) ?? []).map((v) => ({ value: v, label: v })) } : f0
            const g = f.type === 'enum' ? { ...f, enumScope: f.enumScope ?? scope } : f
            return (
              <Form.Item key={f.name} name={f.name} label={f.label} valuePropName={f.type === 'bool' ? 'checked' : 'value'}
                style={{ minWidth: f.type === 'bool' ? undefined : f.type === 'text' ? 220 : 180 }}>
                {f.type === 'bool' ? (
                  FieldControl({ field: { ...g, type: 'enum', options: [{ value: true, label: '예' }, { value: false, label: '아니오' }] }, values })
                ) : (
                  FieldControl({ field: g, values })
                )}
              </Form.Item>
            )
          })
        }}
      </Form.Item>
      <Form.Item>
        <Space>
          <Button type="primary" htmlType="submit" icon={<SearchOutlined />}>
            조회
          </Button>
          <Button onClick={() => { form.resetFields(); submit() }}>초기화</Button>
        </Space>
      </Form.Item>
    </Form>
  )
}

/* ------------------------------------------------------------------ */
/* 상세 드로어                                                           */
/* ------------------------------------------------------------------ */

function DetailDrawer({ def, row, onClose, runner, writable }: { def: ResourceDef; row: any; onClose: () => void; runner: ReturnType<typeof useActionRunner>; writable: boolean }) {
  const detail = def.detail || {}
  const id = row[def.rowKey ?? 'id']
  const path = detail.path ? detail.path(row) : `${def.basePath}/${id}`
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: [path, 'detail'],
    queryFn: () => api.get<any>(path),
  })
  const view = data ? (detail.unwrap ? detail.unwrap(data) : data) : null
  const current = view ?? row
  const actions = (def.actions ?? []).filter((a) => (writable || a.readOnly) && (!a.visible || a.visible(current)))
  return (
    <Drawer open onClose={onClose} width={detail.width ?? 880} title={`${def.title} 상세`} destroyOnClose
      extra={
        <Space wrap>
          {writable && def.update && (!def.update.visible || def.update.visible(current)) && (
            <Button icon={<EditOutlined />} onClick={() => openUpdate(def, current, runner)}>수정</Button>
          )}
          {actions.map((a) => (
            <Button key={a.key} danger={a.danger} icon={a.icon} onClick={() => runner.run(a, current)}>{a.label}</Button>
          ))}
          <Button icon={<ReloadOutlined />} onClick={() => refetch()} />
        </Space>
      }
    >
      {error ? <Typography.Text type="danger">{errorMessage(error)}</Typography.Text> : null}
      {isLoading ? <Card loading bordered={false} /> : (
        <>
          <DataView data={view} schema={detail.schema ?? def.schema} enumScope={def.enumScope} hide={detail.hide} />
          {detail.render?.(view, row, runner.ctx)}
        </>
      )}
    </Drawer>
  )
}

function openUpdate(def: ResourceDef, row: any, runner: ReturnType<typeof useActionRunner>) {
  const u = def.update!
  const fields = [...(u.prepend ?? []), ...fieldsFromSchema(u.schema, u.overrides, u.extra)]
  const id = row[def.rowKey ?? 'id']
  const path = typeof u.path === 'function' ? u.path(row) : u.path ?? `${def.basePath}/${id}`
  runner.openForm({
    title: `${def.title} 수정`,
    fields,
    width: u.width,
    initial: u.fromRow ? u.fromRow(row) : row,
    submit: async (body) => {
      await (api as any)[u.method ?? 'put'](path, u.transform ? u.transform(body, row) : body)
      runner.ctx.refresh()
    },
  })
}

/* ------------------------------------------------------------------ */
/* 페이지                                                                */
/* ------------------------------------------------------------------ */

export default function CrudPage({ def, embedded }: { def: ResourceDef; embedded?: boolean }) {
  const { can } = useAuth()
  const { golfCourseId } = useGolfCourse()
  const writable = def.module ? can(def.module, true) : true
  // 주소의 ?keyword=… 등 조회 조건을 초기값으로 쓴다(다른 화면에서 넘어올 때)
  const [searchParams] = useSearchParams()
  const [filters, setFilters] = useState<Record<string, any>>(() =>
    Object.fromEntries((def.filters ?? []).filter((f) => searchParams.get(f.name)).map((f) => [f.name, f.type === 'int' || f.type === 'lookup' ? Number(searchParams.get(f.name)) : searchParams.get(f.name)])),
  )
  const [page, setPage] = useState(0)
  const [size, setSize] = useState(def.pageSize ?? 20)
  const [detailRow, setDetailRow] = useState<any>(null)
  const paged = def.paged ?? true
  const listPath = def.listPath ?? def.basePath
  const runner = useActionRunner()
  const ctx = runner.ctx

  const params = {
    ...(def.byGolfCourse && golfCourseId ? { golfCourseId } : {}),
    ...(def.listParams?.(ctx) ?? {}),
    ...filters,
    ...(paged ? { page, size } : {}),
  }
  const waitGolfCourse = def.byGolfCourse && !golfCourseId
  const { data, isFetching, error, refetch } = useQuery({
    queryKey: [listPath, params],
    queryFn: () => api.get<PageResult<any> | any[]>(listPath, params),
    enabled: !waitGolfCourse,
    placeholderData: (prev) => prev,
  })
  const rows: any[] = (paged ? (data as PageResult<any>)?.items : (data as any[])) ?? []
  const total = paged ? (data as PageResult<any>)?.total ?? 0 : rows.length

  const columns = useMemo(() => {
    const cols = buildColumns(def.columns, def.schema, def.enumScope)
    const actions = def.actions ?? []
    const hasManage = def.detail !== false || def.update || def.remove || actions.length
    if (!hasManage) return cols
    cols.push({
      key: '__actions',
      title: '관리',
      fixed: 'right',
      width: 150,
      align: 'center',
      render: (_: unknown, row: any) => {
        const visible = actions.filter((a) => (writable || a.readOnly) && (!a.visible || a.visible(row)))
        const items = [
          ...visible.map((a) => ({ key: a.key, label: a.label, danger: a.danger })),
          ...(writable && def.remove && (!def.remove.visible || def.remove.visible(row)) ? [{ key: '__remove', label: def.remove.label ?? '삭제', danger: true, icon: <DeleteOutlined /> }] : []),
        ]
        return (
          <Space size={4} onClick={(e) => e.stopPropagation()}>
            {writable && def.update && (!def.update.visible || def.update.visible(row)) && (
              <Button size="small" type="link" onClick={() => openUpdate(def, row, runner)}>수정</Button>
            )}
            {items.length > 0 && (
              <Dropdown
                trigger={['click']}
                menu={{
                  items,
                  onClick: ({ key }) => {
                    if (key === '__remove') {
                      const id = row[def.rowKey ?? 'id']
                      runner.run({ key, label: def.remove!.label ?? '삭제', danger: true, method: 'delete', confirm: def.remove!.confirm, path: (r) => (def.remove!.path ? def.remove!.path(r) : `${def.basePath}/${id}`) }, row)
                    } else runner.run(visible.find((a) => a.key === key)!, row)
                  },
                }}
              >
                <Button size="small">처리 <DownOutlined /></Button>
              </Dropdown>
            )}
          </Space>
        )
      },
    })
    return cols
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [def, writable])

  const openCreate = () => {
    const c = def.create!
    const fields = [...(c.prepend ?? []), ...fieldsFromSchema(c.schema, c.overrides, c.extra)]
    const init = { ...(fields.some((f) => f.name === 'golfCourseId') && golfCourseId ? { golfCourseId } : {}), ...(c.initial?.(ctx) ?? {}) }
    const path = typeof c.path === 'function' ? c.path(undefined) : c.path ?? def.basePath
    runner.openForm({
      title: `${def.title} ${c.label ?? '등록'}`,
      fields,
      initial: init,
      width: c.width,
      submit: async (body) => {
        await (api as any)[c.method ?? 'post'](path, c.transform ? c.transform(body) : body)
        ctx.refresh()
      },
    })
  }

  const toolbar = (def.toolbar ?? []).filter((a) => writable || a.readOnly)

  return (
    <div className="page">
      {!embedded && (
        <div className="page-header">
          <div>
            <Typography.Title level={4} style={{ margin: 0 }}>{def.title}</Typography.Title>
            {def.description && <Typography.Text type="secondary">{def.description}</Typography.Text>}
          </div>
          <Space wrap>
            {toolbar.map((a) => (
              <Button key={a.key} icon={a.icon} danger={a.danger} onClick={() => runner.run(a, filters)}>{a.label}</Button>
            ))}
            {writable && def.create && (
              <Button type="primary" icon={<PlusOutlined />} onClick={openCreate}>{def.create.label ?? '등록'}</Button>
            )}
          </Space>
        </div>
      )}
      {def.extra?.(ctx)}
      <Card size="small" className="list-card">
        {embedded && (
          <Space style={{ marginBottom: 12 }} wrap>
            {writable && def.create && <Button type="primary" size="small" icon={<PlusOutlined />} onClick={openCreate}>{def.create.label ?? '등록'}</Button>}
            {toolbar.map((a) => <Button key={a.key} size="small" onClick={() => runner.run(a, filters)}>{a.label}</Button>)}
          </Space>
        )}
        {def.filters?.length ? <FilterBar filters={def.filters} initial={filters} schema={def.schema} scope={def.enumScope} onSearch={(v) => { setPage(0); setFilters(v) }} /> : null}
        <div className="list-meta">
          <Typography.Text type="secondary">총 {total.toLocaleString()}건</Typography.Text>
          <Button size="small" type="text" icon={<ReloadOutlined />} onClick={() => refetch()} />
        </div>
        {error ? <Typography.Text type="danger">{errorMessage(error)}</Typography.Text> : null}
        <Table
          size="middle"
          rowKey={def.rowKey ?? 'id'}
          loading={isFetching}
          dataSource={rows}
          columns={columns}
          scroll={{ x: 'max-content' }}
          onRow={(row) => ({
            onClick: () => (def.onRowClick ? def.onRowClick(row, ctx) : def.detail !== false && setDetailRow(row)),
            style: { cursor: def.detail !== false || def.onRowClick ? 'pointer' : undefined },
          })}
          pagination={
            paged
              ? { current: page + 1, pageSize: size, total, showSizeChanger: true, pageSizeOptions: [20, 50, 100],
                  onChange: (p, s) => { setPage(s !== size ? 0 : p - 1); setSize(s) } }
              : rows.length > 50 ? { pageSize: 50 } : false
          }
        />
      </Card>
      {detailRow && <DetailDrawer def={def} row={detailRow} onClose={() => setDetailRow(null)} runner={runner} writable={writable} />}
      {runner.element}
    </div>
  )
}

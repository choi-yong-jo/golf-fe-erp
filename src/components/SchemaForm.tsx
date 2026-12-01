import { useState, type ReactNode } from 'react'
import {
  Button,
  Card,
  Checkbox,
  Col,
  DatePicker,
  Form,
  Input,
  InputNumber,
  Row,
  Select,
  Switch,
  TimePicker,
  Upload,
  message,
  type FormInstance,
} from 'antd'
import { DeleteOutlined, PlusOutlined, UploadOutlined } from '@ant-design/icons'
import dayjs, { type Dayjs } from 'dayjs'
import { http, errorMessage } from '@/api/client'
import type { Schema } from '@/api/types'
import { DAYS_OF_WEEK, enumLabel } from '@/lib/enums'
import { API_DATETIME, DATE } from '@/lib/format'
import type { FieldDef } from '@/lib/schema'
import LookupSelect from './LookupSelect'

/* ------------------------------------------------------------------ */
/* 값 변환: 서버 JSON <-> antd 폼                                        */
/* ------------------------------------------------------------------ */

function toDayjs(type: FieldDef['type'], v: unknown): Dayjs | undefined {
  if (v == null || v === '') return undefined
  if (type === 'time') return dayjs(`2000-01-01T${String(v).length === 5 ? `${v}:00` : v}`)
  const d = dayjs(v as string)
  return d.isValid() ? d : undefined
}

export function toFormValues(fields: FieldDef[], data: Record<string, any> | undefined | null) {
  if (!data) return {}
  const out: Record<string, any> = { ...data }
  for (const f of fields) {
    const v = data[f.name]
    if (['date', 'month', 'yearMonth', 'datetime', 'time'].includes(f.type)) out[f.name] = toDayjs(f.type, v)
    else if (f.type === 'list' && Array.isArray(v) && f.fields) out[f.name] = v.map((r) => toFormValues(f.fields!, r))
  }
  return out
}

export function toRequestBody(fields: FieldDef[], values: Record<string, any>) {
  const out: Record<string, any> = {}
  for (const f of fields) {
    const v = values[f.name]
    if (v === undefined || v === null || v === '') continue
    switch (f.type) {
      case 'date':
        out[f.name] = (v as Dayjs).format(DATE)
        break
      case 'month':
        out[f.name] = (v as Dayjs).startOf('month').format(DATE)
        break
      case 'yearMonth':
        out[f.name] = (v as Dayjs).format('YYYY-MM')
        break
      case 'datetime':
        out[f.name] = (v as Dayjs).format(API_DATETIME)
        break
      case 'time':
        out[f.name] = (v as Dayjs).format('HH:mm:ss')
        break
      case 'text':
      case 'textarea':
      case 'email':
        out[f.name] = typeof v === 'string' ? v.trim() || undefined : v
        break
      case 'list':
        out[f.name] = (v as any[]).filter(Boolean).map((r) => toRequestBody(f.fields ?? [], r))
        break
      default:
        out[f.name] = v
    }
  }
  return out
}

/* ------------------------------------------------------------------ */
/* 입력 컴포넌트                                                         */
/* ------------------------------------------------------------------ */

function FileField({ value, onChange }: { value?: number; onChange?: (v?: number) => void }) {
  const [name, setName] = useState<string>()
  const [loading, setLoading] = useState(false)
  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <Upload
        showUploadList={false}
        customRequest={async ({ file }) => {
          setLoading(true)
          try {
            const fd = new FormData()
            fd.append('files', file as Blob)
            const { data } = await http.post<Schema<'FileResponse'>[]>('/api/files', fd)
            setName(data[0]?.originalFilename)
            onChange?.(data[0]?.id)
          } catch (e) {
            message.error(errorMessage(e))
          } finally {
            setLoading(false)
          }
        }}
      >
        <Button icon={<UploadOutlined />} loading={loading}>
          파일 선택
        </Button>
      </Upload>
      {value ? (
        <span>
          {name ?? `파일 #${value}`}{' '}
          <Button type="link" size="small" onClick={() => onChange?.(undefined)}>
            지우기
          </Button>
        </span>
      ) : null}
    </div>
  )
}

export function FieldControl({ field, values }: { field: FieldDef; values: Record<string, any> }): ReactNode {
  const common = { disabled: field.disabled, placeholder: field.placeholder }
  switch (field.type) {
    case 'textarea':
      return <Input.TextArea rows={3} maxLength={field.maxLength} showCount={!!field.maxLength} {...common} />
    case 'password':
      return <Input.Password autoComplete="new-password" {...common} />
    case 'int':
      return <InputNumber style={{ width: '100%' }} precision={0} min={field.min} max={field.max} {...common} />
    case 'number':
      return <InputNumber style={{ width: '100%' }} min={field.min} max={field.max} {...common} />
    case 'money':
      return (
        <InputNumber
          style={{ width: '100%' }}
          min={field.min ?? 0}
          max={field.max}
          formatter={(v) => (v == null ? '' : `${v}`.replace(/\B(?=(\d{3})+(?!\d))/g, ','))}
          parser={(v) => (v ? Number(v.replace(/,/g, '')) : (null as any))}
          addonAfter="원"
          {...common}
        />
      )
    case 'date':
      return <DatePicker style={{ width: '100%' }} {...common} />
    case 'month':
    case 'yearMonth':
      return <DatePicker picker="month" style={{ width: '100%' }} {...common} />
    case 'datetime':
      return <DatePicker showTime={{ format: 'HH:mm', minuteStep: 5 }} format="YYYY-MM-DD HH:mm" style={{ width: '100%' }} {...common} />
    case 'time':
      return <TimePicker format="HH:mm" minuteStep={5} style={{ width: '100%' }} needConfirm={false} {...common} />
    case 'bool':
      return <Switch disabled={field.disabled} />
    case 'enum':
      return (
        <Select
          allowClear={!field.required}
          options={field.options?.map((o) => ({ value: o.value as any, label: typeof o.value === 'string' && o.label === o.value ? enumLabel(o.value, field.enumScope) : o.label }))}
          {...common}
        />
      )
    case 'lookup':
    case 'multiLookup':
      return (
        <LookupSelect
          lookup={field.lookup!}
          mode={field.type === 'multiLookup' ? 'multiple' : undefined}
          params={field.lookupParams ? field.lookupParams(values) : undefined}
          {...common}
        />
      )
    case 'weekdays':
      return <Checkbox.Group options={DAYS_OF_WEEK} disabled={field.disabled} />
    case 'tags':
      return <Select mode="tags" tokenSeparators={[',']} {...common} />
    case 'file':
      return <FileField />
    default:
      return <Input maxLength={field.maxLength} type={field.type === 'email' ? 'email' : 'text'} {...common} />
  }
}

function rulesOf(f: FieldDef) {
  const rules: any[] = []
  if (f.required) rules.push({ required: true, message: `${f.label}을(를) 입력하세요` })
  if (f.type === 'email') rules.push({ type: 'email', message: '이메일 형식이 아닙니다' })
  return rules
}

/* ------------------------------------------------------------------ */
/* 폼 렌더링                                                             */
/* ------------------------------------------------------------------ */

function ListField({ field, columns }: { field: FieldDef; columns: number }) {
  const sub = (field.fields ?? []).filter((f) => !f.hidden)
  const span = Math.max(4, Math.floor(24 / Math.min(sub.length, columns * 2)))
  return (
    <Form.Item label={field.label} required={field.required}>
      <Form.List name={field.name} rules={field.required ? [{ validator: async (_, v) => { if (!v?.length) throw new Error(`${field.label}을(를) 하나 이상 추가하세요`) } }] : undefined}>
        {(items, { add, remove }, { errors }) => (
          <>
            {items.map((item, idx) => (
              <Card key={item.key} size="small" style={{ marginBottom: 8 }} styles={{ body: { paddingBottom: 0 } }}
                title={<span style={{ fontWeight: 400 }}>{idx + 1}</span>}
                extra={<Button type="text" danger size="small" icon={<DeleteOutlined />} onClick={() => remove(item.name)} />}
              >
                <Form.Item noStyle shouldUpdate>
                  {(form) => {
                    const rowValues = { ...form.getFieldsValue(true), ...(form.getFieldValue([field.name, item.name]) ?? {}) }
                    return (
                      <Row gutter={8}>
                        {sub.map((f) => (
                          <Col key={f.name} span={f.span === 2 ? 24 : span}>
                            <Form.Item name={[item.name, f.name]} label={f.label} rules={rulesOf(f)} valuePropName={f.type === 'bool' ? 'checked' : 'value'}>
                              {FieldControl({ field: f, values: rowValues })}
                            </Form.Item>
                          </Col>
                        ))}
                      </Row>
                    )
                  }}
                </Form.Item>
              </Card>
            ))}
            <Button type="dashed" block icon={<PlusOutlined />} onClick={() => add()}>
              {field.label} 추가
            </Button>
            <Form.ErrorList errors={errors} />
          </>
        )}
      </Form.List>
    </Form.Item>
  )
}

export default function SchemaForm({
  form,
  fields,
  initialValues,
  columns = 2,
  onValuesChange,
}: {
  form: FormInstance
  fields: FieldDef[]
  initialValues?: Record<string, any>
  columns?: 1 | 2 | 3
  onValuesChange?: (changed: any, all: any) => void
}) {
  const colSpan = 24 / columns
  return (
    <Form form={form} layout="vertical" initialValues={initialValues} onValuesChange={onValuesChange} requiredMark>
      <Form.Item noStyle shouldUpdate>
        {() => {
          const values = form.getFieldsValue(true)
          return (
            <Row gutter={16}>
              {fields.map((f) => {
                if (f.hidden) return <Form.Item key={f.name} name={f.name} hidden><Input /></Form.Item>
                if (f.visible && !f.visible(values)) return null
                if (f.type === 'list') {
                  return (
                    <Col span={24} key={f.name}>
                      <ListField field={f} columns={columns} />
                    </Col>
                  )
                }
                return (
                  <Col key={f.name} span={f.span === 2 ? 24 : colSpan}>
                    <Form.Item name={f.name} label={f.label} rules={rulesOf(f)} extra={f.help} valuePropName={f.type === 'bool' ? 'checked' : 'value'}>
                      {FieldControl({ field: f, values })}
                    </Form.Item>
                  </Col>
                )
              })}
            </Row>
          )
        }}
      </Form.Item>
    </Form>
  )
}

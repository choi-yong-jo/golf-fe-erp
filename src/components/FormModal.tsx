import { useEffect, useState, type ReactNode } from 'react'
import { Alert, Form, Modal } from 'antd'
import { errorMessage } from '@/api/client'
import type { FieldDef } from '@/lib/schema'
import SchemaForm, { toFormValues, toRequestBody } from './SchemaForm'

export interface FormModalProps {
  open: boolean
  title: ReactNode
  fields: FieldDef[]
  /** 서버 JSON 형태의 초기값(날짜 문자열 등은 자동 변환) */
  initial?: Record<string, any>
  /** 변환된 요청 본문을 받아 저장한다. 오류를 던지면 모달에 표시 */
  onSubmit: (body: Record<string, any>, raw: Record<string, any>) => Promise<unknown>
  onClose: () => void
  okText?: string
  width?: number
  columns?: 1 | 2 | 3
  danger?: boolean
  description?: ReactNode
}

export default function FormModal({ open, title, fields, initial, onSubmit, onClose, okText = '저장', width, columns, danger, description }: FormModalProps) {
  const [form] = Form.useForm()
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string>()
  const hasList = fields.some((f) => f.type === 'list')
  const cols = columns ?? (fields.length <= 3 && !hasList ? 1 : 2)

  useEffect(() => {
    if (open) {
      setError(undefined)
      form.resetFields()
      form.setFieldsValue(toFormValues(fields, initial))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  const submit = async () => {
    const raw = await form.validateFields()
    const all = { ...form.getFieldsValue(true), ...raw }
    setSaving(true)
    setError(undefined)
    try {
      await onSubmit(toRequestBody(fields, all), all)
      onClose()
    } catch (e) {
      setError(errorMessage(e))
    } finally {
      setSaving(false)
    }
  }

  return (
    <Modal
      open={open}
      title={title}
      onCancel={onClose}
      onOk={submit}
      okText={okText}
      cancelText="닫기"
      okButtonProps={{ danger, loading: saving }}
      width={width ?? (cols === 1 ? 480 : hasList ? 960 : 760)}
      destroyOnClose
      maskClosable={false}
    >
      {description && <div style={{ marginBottom: 16 }}>{description}</div>}
      {error && <Alert type="error" showIcon message={error} style={{ marginBottom: 16, whiteSpace: 'pre-line' }} />}
      <SchemaForm form={form} fields={fields} columns={cols} />
    </Modal>
  )
}

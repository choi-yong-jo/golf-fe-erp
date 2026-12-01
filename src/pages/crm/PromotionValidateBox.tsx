import { useState } from 'react'
import { Alert, Button, Card, Form, Input, InputNumber, Space } from 'antd'
import { api, errorMessage } from '@/api/client'
import type { Schema } from '@/api/types'
import { fmtMoney } from '@/lib/format'

/** 프로모션 코드 검증·할인액 계산 */
export default function PromotionValidateBox() {
  const [result, setResult] = useState<Schema<'CrmPromotionQuote'>>()
  const [error, setError] = useState<string>()
  return (
    <Card size="small" title="코드 검증">
      <Space direction="vertical" style={{ width: '100%' }}>
        <Form layout="inline" onFinish={async (v) => {
          setError(undefined)
          try {
            setResult(await api.get('/api/promotions/validate', v))
          } catch (e) {
            setResult(undefined)
            setError(errorMessage(e))
          }
        }}>
          <Form.Item name="code" label="코드" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="amount" label="결제 금액" rules={[{ required: true }]}><InputNumber min={0} style={{ width: 160 }} /></Form.Item>
          <Button htmlType="submit">검증</Button>
        </Form>
        {error && <Alert type="error" showIcon message={error} />}
        {result && (
          <Alert
            type={result.valid ? 'success' : 'warning'}
            showIcon
            message={result.valid ? `${result.name}: 할인 ${fmtMoney(result.discountAmount)}원 → 결제 ${fmtMoney(result.finalAmount)}원` : result.message ?? '사용할 수 없는 코드입니다'}
          />
        )}
      </Space>
    </Card>
  )
}

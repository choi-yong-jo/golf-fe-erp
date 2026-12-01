import { useState } from 'react'
import { Alert, Button, Card, DatePicker, Descriptions, Form, Space, TimePicker } from 'antd'
import dayjs from 'dayjs'
import { api, errorMessage } from '@/api/client'
import type { Schema } from '@/api/types'
import { useGolfCourse } from '@/auth/GolfCourseContext'
import { fmtMoney } from '@/lib/format'

/** 그린피 정책 계산 확인(GET /api/fee-policies/quote) */
export default function FeeQuoteBox() {
  const { golfCourseId } = useGolfCourse()
  const [result, setResult] = useState<Schema<'FeeQuote'>>()
  const [error, setError] = useState<string>()
  const onFinish = async (v: any) => {
    setError(undefined)
    try {
      setResult(await api.get('/api/fee-policies/quote', { golfCourseId, date: v.date.format('YYYY-MM-DD'), time: v.time.format('HH:mm:ss') }))
    } catch (e) {
      setResult(undefined)
      setError(errorMessage(e))
    }
  }
  return (
    <Card size="small" title="그린피 조회">
      <Space direction="vertical" style={{ width: '100%' }}>
        <Form layout="inline" onFinish={onFinish} initialValues={{ date: dayjs(), time: dayjs('2000-01-01T07:00') }}>
          <Form.Item name="date" label="일자" rules={[{ required: true }]}><DatePicker /></Form.Item>
          <Form.Item name="time" label="시각" rules={[{ required: true }]}><TimePicker format="HH:mm" minuteStep={5} needConfirm={false} /></Form.Item>
          <Button htmlType="submit">조회</Button>
        </Form>
        {error && <Alert type="warning" showIcon message={error} />}
        {result && (
          <Descriptions size="small" bordered column={4} items={[
            { key: 'p', label: '적용 정책', children: result.policyName ?? '없음' },
            { key: 'b', label: '기본 요금', children: fmtMoney(result.baseFee) },
            { key: 'd', label: '할인', children: fmtMoney(result.discountAmount) },
            { key: 'n', label: '실 요금', children: <b>{fmtMoney(result.netFee)}원</b> },
          ]} />
        )}
      </Space>
    </Card>
  )
}

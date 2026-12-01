import { useState } from 'react'
import { Alert, Button, Card, DatePicker, Drawer, Space, Typography } from 'antd'
import { LeftOutlined, RightOutlined } from '@ant-design/icons'
import { useQuery } from '@tanstack/react-query'
import dayjs from 'dayjs'
import { useSearchParams } from 'react-router-dom'
import { api, errorMessage } from '@/api/client'
import type { Schema } from '@/api/types'
import BookingCalendar from '@/components/BookingCalendar'
import DataView from '@/components/DataView'
import LookupSelect from '@/components/LookupSelect'
import { EnumTag } from '@/components/Value'
import { DATE } from '@/lib/format'

const DAYS = 7

export default function FacilityCalendarPage() {
  const [sp, setSp] = useSearchParams()
  const facilityId = sp.get('facilityId') ? Number(sp.get('facilityId')) : undefined
  const [from, setFrom] = useState(dayjs().startOf('day'))
  const [bookingId, setBookingId] = useState<number>()
  const to = from.add(DAYS - 1, 'day')

  const { data, isFetching, error } = useQuery({
    queryKey: ['/api/facility-bookings/calendar', facilityId, from.format(DATE)],
    enabled: !!facilityId,
    queryFn: () =>
      api.get<Schema<'FacilityCalendarResponse'>>('/api/facility-bookings/calendar', { facilityId, from: from.format(DATE), to: to.format(DATE) }),
  })
  const detail = useQuery({
    queryKey: ['/api/facility-bookings', bookingId, 'detail'],
    enabled: !!bookingId,
    queryFn: () => api.get<any>(`/api/facility-bookings/${bookingId}`),
  })

  const rows = (data?.units ?? []).map((u) => ({
    key: u.unitId!,
    label: `${u.unitCode ?? ''} ${u.unitName ?? ''}`,
    sub: (
      <Space size={4}>
        <Typography.Text type="secondary">
          {u.roomTypeName} · {u.capacity}명
        </Typography.Text>
        {u.status !== 'AVAILABLE' && <EnumTag value={u.status} scope="facilityUnit" />}
      </Space>
    ),
    bookings: (u.bookings ?? []).map((b) => ({
      id: b.id!,
      label: `${b.guestName ?? ''} ${b.guestCount ?? ''}명`,
      start: b.startAt!,
      end: b.endAt!,
      status: b.status,
    })),
  }))

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <Typography.Title level={4} style={{ margin: 0 }}>
            시설 예약 달력
          </Typography.Title>
          <Typography.Text type="secondary">
            {data?.facilityName ? `${data.facilityName} · ` : ''}공간별 주간 예약 현황
          </Typography.Text>
        </div>
      </div>
      <Card size="small">
        <Space wrap style={{ marginBottom: 12 }}>
          <LookupSelect
            lookup="facilityId"
            value={facilityId}
            style={{ width: 260 }}
            placeholder="시설 선택"
            onChange={(v) => setSp(v ? { facilityId: String(v) } : {})}
          />
          <Button icon={<LeftOutlined />} onClick={() => setFrom(from.subtract(DAYS, 'day'))} />
          <DatePicker value={from} allowClear={false} onChange={(d) => d && setFrom(d.startOf('day'))} />
          <Button icon={<RightOutlined />} onClick={() => setFrom(from.add(DAYS, 'day'))} />
          <Button onClick={() => setFrom(dayjs().startOf('day'))}>오늘</Button>
          <Typography.Text type="secondary">
            {from.format(DATE)} ~ {to.format(DATE)}
          </Typography.Text>
        </Space>
        {error ? <Alert type="error" showIcon message={errorMessage(error)} style={{ marginBottom: 12 }} /> : null}
        {!facilityId ? (
          <Alert type="info" showIcon message="시설을 고르면 공간별 예약이 표시됩니다." />
        ) : (
          <BookingCalendar from={from} days={DAYS} rows={rows} loading={isFetching} onBookingClick={setBookingId} />
        )}
      </Card>
      <Drawer open={!!bookingId} onClose={() => setBookingId(undefined)} width={760} title="시설 예약 상세" destroyOnClose>
        {detail.error ? <Typography.Text type="danger">{errorMessage(detail.error)}</Typography.Text> : null}
        {detail.isLoading ? <Card loading bordered={false} /> : <DataView data={detail.data} schema="FacilityBookingResponse" enumScope="booking" />}
      </Drawer>
    </div>
  )
}

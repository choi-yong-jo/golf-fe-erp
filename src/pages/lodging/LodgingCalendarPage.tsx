import { useState } from 'react'
import { Alert, Button, Card, DatePicker, Drawer, Segmented, Space, Typography } from 'antd'
import { LeftOutlined, RightOutlined } from '@ant-design/icons'
import { useQuery } from '@tanstack/react-query'
import dayjs from 'dayjs'
import { api, errorMessage } from '@/api/client'
import type { Schema } from '@/api/types'
import { useGolfCourse } from '@/auth/GolfCourseContext'
import BookingCalendar from '@/components/BookingCalendar'
import DataView from '@/components/DataView'
import LookupSelect from '@/components/LookupSelect'
import { EnumTag } from '@/components/Value'
import { DATE } from '@/lib/format'

export default function LodgingCalendarPage() {
  const { golfCourseId } = useGolfCourse()
  const [roomTypeId, setRoomTypeId] = useState<number>()
  const [days, setDays] = useState(7)
  const [from, setFrom] = useState(dayjs().startOf('day'))
  const [bookingId, setBookingId] = useState<number>()
  const to = from.add(days - 1, 'day')

  const { data, isFetching, error } = useQuery({
    queryKey: ['/api/lodging-bookings/calendar', golfCourseId, roomTypeId, from.format(DATE), days],
    enabled: !!golfCourseId,
    queryFn: () =>
      api.get<Schema<'LodgingCalendarResponse'>>('/api/lodging-bookings/calendar', {
        golfCourseId,
        roomTypeId,
        from: from.format(DATE),
        to: to.format(DATE),
      }),
  })
  const detail = useQuery({
    queryKey: ['/api/lodging-bookings', bookingId, 'detail'],
    enabled: !!bookingId,
    queryFn: () => api.get<any>(`/api/lodging-bookings/${bookingId}`),
  })

  const rows = (data?.rooms ?? []).map((r) => ({
    key: r.lodgingRoomId!,
    label: `${r.roomCode ?? ''}${r.roomName ? ` ${r.roomName}` : ''}`,
    sub: (
      <Space size={4}>
        <Typography.Text type="secondary">{r.roomTypeName}</Typography.Text>
        <EnumTag value={r.status} scope="lodgingRoom" />
      </Space>
    ),
    bookings: (r.bookings ?? []).map((b) => ({
      id: b.id!,
      label: `${b.bookingType === 'DAY_USE' ? '[대실] ' : ''}${b.guestName ?? ''}`,
      start: b.scheduledCheckInAt!,
      end: b.scheduledCheckOutAt!,
      status: b.status,
    })),
  }))

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <Typography.Title level={4} style={{ margin: 0 }}>
            숙박 예약 달력
          </Typography.Title>
          <Typography.Text type="secondary">객실별 대실·숙박 예약 현황</Typography.Text>
        </div>
      </div>
      <Card size="small">
        <Space wrap style={{ marginBottom: 12 }}>
          <LookupSelect lookup="roomTypeId" value={roomTypeId} style={{ width: 220 }} placeholder="객실 타입(전체)" onChange={(v) => setRoomTypeId(v)} />
          <Segmented
            value={days}
            onChange={(v) => setDays(Number(v))}
            options={[
              { value: 7, label: '1주' },
              { value: 14, label: '2주' },
            ]}
          />
          <Button icon={<LeftOutlined />} onClick={() => setFrom(from.subtract(days, 'day'))} />
          <DatePicker value={from} allowClear={false} onChange={(d) => d && setFrom(d.startOf('day'))} />
          <Button icon={<RightOutlined />} onClick={() => setFrom(from.add(days, 'day'))} />
          <Button onClick={() => setFrom(dayjs().startOf('day'))}>오늘</Button>
          <Typography.Text type="secondary">
            {from.format(DATE)} ~ {to.format(DATE)}
          </Typography.Text>
        </Space>
        {error ? <Alert type="error" showIcon message={errorMessage(error)} style={{ marginBottom: 12 }} /> : null}
        <BookingCalendar from={from} days={days} rows={rows} loading={isFetching} onBookingClick={setBookingId} />
      </Card>
      <Drawer open={!!bookingId} onClose={() => setBookingId(undefined)} width={760} title="숙박 예약 상세" destroyOnClose>
        {detail.error ? <Typography.Text type="danger">{errorMessage(detail.error)}</Typography.Text> : null}
        {detail.isLoading ? <Card loading bordered={false} /> : <DataView data={detail.data} schema="LodgingBookingResponse" enumScope="booking" />}
      </Drawer>
    </div>
  )
}

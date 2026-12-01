import type { ReactNode } from 'react'
import { Table, Tooltip, Typography } from 'antd'
import dayjs, { type Dayjs } from 'dayjs'
import { enumInfo } from '@/lib/enums'
import { fmtDateTime } from '@/lib/format'

export interface CalendarBooking {
  id: number
  label: string
  start: string
  end: string
  status?: string
  scope?: string
}

export interface CalendarRow {
  key: string | number
  label: ReactNode
  sub?: ReactNode
  bookings: CalendarBooking[]
}

/** antd 태그 색 -> [배경, 글자] */
const BG: Record<string, [string, string]> = {
  green: ['#f6ffed', '#389e0d'],
  blue: ['#e6f4ff', '#0958d9'],
  gold: ['#fffbe6', '#d48806'],
  orange: ['#fff7e6', '#d46b08'],
  red: ['#fff1f0', '#cf1322'],
  volcano: ['#fff2e8', '#d4380d'],
  purple: ['#f9f0ff', '#531dab'],
  cyan: ['#e6fffb', '#08979c'],
  processing: ['#e6f4ff', '#0958d9'],
  magenta: ['#fff0f6', '#c41d7f'],
  geekblue: ['#f0f5ff', '#1d39c4'],
  default: ['#f5f5f5', '#8c8c8c'],
}

/** 자원(공간·객실) × 날짜 예약 현황표 */
export default function BookingCalendar({
  from,
  days,
  rows,
  onBookingClick,
  loading,
}: {
  from: Dayjs
  days: number
  rows: CalendarRow[]
  onBookingClick?: (id: number) => void
  loading?: boolean
}) {
  const dates = Array.from({ length: days }, (_, i) => from.startOf('day').add(i, 'day'))
  const columns = [
    {
      key: 'label',
      title: '구분',
      fixed: 'left' as const,
      width: 170,
      render: (_: unknown, r: CalendarRow) => (
        <div>
          <div style={{ fontWeight: 500 }}>{r.label}</div>
          {r.sub && <div style={{ fontSize: 12 }}>{r.sub}</div>}
        </div>
      ),
    },
    ...dates.map((d) => {
      const dow = d.day()
      return {
        key: d.format('YYYY-MM-DD'),
        width: 130,
        title: <span style={{ color: dow === 0 ? '#cf1322' : dow === 6 ? '#0958d9' : undefined }}>{d.format('MM/DD (dd)')}</span>,
        render: (_: unknown, r: CalendarRow) => {
          const dayEnd = d.add(1, 'day')
          const list = r.bookings
            .filter((b) => dayjs(b.start).isBefore(dayEnd) && dayjs(b.end).isAfter(d))
            .sort((a, b) => a.start.localeCompare(b.start))
          return (
            <div className="cal-cell">
              {list.map((b) => {
                const info = enumInfo(b.status, b.scope ?? 'booking')
                const [bg, fg] = BG[info.color ?? 'default'] ?? BG.default
                return (
                  <Tooltip
                    key={b.id}
                    title={
                      <div>
                        {b.label}
                        <br />
                        {fmtDateTime(b.start)} ~ {fmtDateTime(b.end)}
                        <br />
                        {info.label}
                      </div>
                    }
                  >
                    <div
                      className="cal-booking"
                      style={{ background: bg, color: fg, borderLeft: `3px solid ${fg}`, textDecoration: b.status === 'CANCELLED' ? 'line-through' : undefined }}
                      onClick={() => onBookingClick?.(b.id)}
                    >
                      {dayjs(b.start).isSame(d, 'day') ? `${dayjs(b.start).format('HH:mm')} ` : ''}
                      {b.label}
                    </div>
                  </Tooltip>
                )
              })}
            </div>
          )
        },
      }
    }),
  ]
  return (
    <Table
      className="cal-table"
      size="small"
      bordered
      loading={loading}
      rowKey="key"
      dataSource={rows}
      columns={columns}
      pagination={false}
      scroll={{ x: 'max-content' }}
      locale={{ emptyText: <Typography.Text type="secondary">표시할 항목이 없습니다</Typography.Text> }}
    />
  )
}

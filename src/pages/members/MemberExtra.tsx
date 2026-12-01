import { Tabs } from 'antd'
import SubList from '@/components/SubList'

export default function MemberExtra({ memberId }: { memberId: number }) {
  return (
    <Tabs
      style={{ marginTop: 16 }}
      items={[
        {
          key: 'reservations',
          label: '예약 내역',
          children: (
            <SubList
              url={`/api/members/${memberId}/reservations`}
              paged
              rowKey="reservationId"
              schema="MemberReservationRow"
              columns={['reservationNo', 'golfCourseName', 'playAt', 'playerCount', { key: 'status', type: 'enum' }, 'totalAmount', 'reservedAt', 'cancelledAt']}
            />
          ),
        },
        {
          key: 'restrictions',
          label: '예약 제한',
          children: (
            <SubList
              url={`/api/members/${memberId}/restrictions`}
              schema="MemberRestrictionResponse"
              columns={['restrictionType', 'startsAt', 'endsAt', 'reason', 'active', 'createdAt']}
              actions={[{ key: 'end', label: '제한 종료', danger: true, visible: (r) => r.active, path: (r) => `/api/members/${memberId}/restrictions/${r.id}/end` }]}
            />
          ),
        },
      ]}
    />
  )
}

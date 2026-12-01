import SubList from '@/components/SubList'

export default function ClosureList({ golfCourseId }: { golfCourseId: number }) {
  return (
    <SubList
      title="휴장 일정"
      url={`/api/golf-courses/${golfCourseId}/closures`}
      schema="CourseClosureResponse"
      enumScope="golfCourse"
      columns={['closureStart', 'closureEnd', { key: 'closureType', type: 'enum' }, 'reason', 'activeReservationCount', 'active']}
      actions={[
        {
          key: 'release',
          label: '휴장 해제',
          danger: true,
          method: 'delete',
          visible: (r) => r.active,
          path: (r) => `/api/golf-courses/${golfCourseId}/closures/${r.id}`,
        },
      ]}
    />
  )
}

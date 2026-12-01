import { useEffect, useState } from 'react'
import { Alert, App, Button, Card, Input, InputNumber, Space, Table, Typography } from 'antd'
import { ArrowLeftOutlined, SaveOutlined } from '@ant-design/icons'
import { useQuery } from '@tanstack/react-query'
import { useNavigate, useParams } from 'react-router-dom'
import { api, errorMessage } from '@/api/client'
import type { Schema } from '@/api/types'
import { useAuth } from '@/auth/AuthContext'

interface HoleRow {
  holeNo: number
  par?: number | null
  handicap?: number | null
  distanceBack?: number | null
  distanceRegular?: number | null
  distanceFront?: number | null
  memo?: string | null
}

export default function CourseHolesPage() {
  const id = Number(useParams().id)
  const navigate = useNavigate()
  const { message } = App.useApp()
  const { can } = useAuth()
  const writable = can('COURSE', true)
  const [rows, setRows] = useState<HoleRow[]>([])
  const [saving, setSaving] = useState(false)

  const { data, isLoading, error, refetch } = useQuery({
    queryKey: [`/api/courses/${id}/holes`],
    queryFn: () => api.get<Schema<'CourseScorecardResponse'>>(`/api/courses/${id}/holes`),
  })

  useEffect(() => {
    if (!data) return
    const count = Math.max(data.holeCount ?? 9, ...(data.holes ?? []).map((h) => h.holeNo ?? 0))
    setRows(
      Array.from({ length: count }, (_, i) => {
        const h = data.holes?.find((x) => x.holeNo === i + 1)
        return {
          holeNo: i + 1,
          par: h?.par,
          handicap: h?.handicap,
          distanceBack: h?.distanceBack,
          distanceRegular: h?.distanceRegular,
          distanceFront: h?.distanceFront,
          memo: h?.memo,
        }
      }),
    )
  }, [data])

  const set = (holeNo: number, key: keyof HoleRow, value: unknown) =>
    setRows((rs) => rs.map((r) => (r.holeNo === holeNo ? { ...r, [key]: value } : r)))

  const totalPar = rows.reduce((s, r) => s + (r.par ?? 0), 0)
  const missing = rows.filter((r) => !r.par).length

  const save = async () => {
    setSaving(true)
    try {
      const holes = rows
        .filter((r) => r.par)
        .map((r) => ({
          holeNo: r.holeNo,
          par: r.par,
          handicap: r.handicap ?? undefined,
          distanceBack: r.distanceBack ?? undefined,
          distanceRegular: r.distanceRegular ?? undefined,
          distanceFront: r.distanceFront ?? undefined,
          memo: r.memo?.trim() || undefined,
        }))
      await api.put(`/api/courses/${id}/holes`, { holes })
      message.success('스코어카드를 저장했습니다.')
      refetch()
    } catch (e) {
      message.error(errorMessage(e))
    } finally {
      setSaving(false)
    }
  }

  const num = (key: keyof HoleRow, min: number, max?: number) => (_: unknown, r: HoleRow) => (
    <InputNumber
      size="small"
      style={{ width: '100%' }}
      precision={0}
      min={min}
      max={max}
      disabled={!writable}
      value={r[key] as number | null | undefined}
      onChange={(v) => set(r.holeNo, key, v)}
    />
  )

  return (
    <div className="page">
      <div className="page-header">
        <Space align="center">
          <Button type="text" icon={<ArrowLeftOutlined />} onClick={() => navigate('/courses')} />
          <div>
            <Typography.Title level={4} style={{ margin: 0 }}>
              {data ? `${data.courseCode} · ${data.courseName}` : '코스'} 스코어카드
            </Typography.Title>
            <Typography.Text type="secondary">홀별 파·핸디캡·거리(m)</Typography.Text>
          </div>
        </Space>
        {writable && (
          <Button type="primary" icon={<SaveOutlined />} loading={saving} onClick={save} disabled={!rows.length}>
            저장
          </Button>
        )}
      </div>
      {error ? <Alert type="error" showIcon message={errorMessage(error)} /> : null}
      {missing > 0 && rows.length > 0 && <Alert type="warning" showIcon message={`파가 입력되지 않은 홀 ${missing}개는 저장하지 않습니다.`} />}
      <Card size="small" extra={<Typography.Text strong>총 파 {totalPar}</Typography.Text>}>
        <Table<HoleRow>
          size="small"
          rowKey="holeNo"
          loading={isLoading}
          dataSource={rows}
          pagination={false}
          scroll={{ x: 'max-content' }}
          columns={[
            { key: 'holeNo', dataIndex: 'holeNo', title: '홀', width: 60, align: 'center' },
            { key: 'par', title: '파', width: 90, render: num('par', 3, 6) },
            { key: 'handicap', title: '핸디캡', width: 90, render: num('handicap', 1, 18) },
            { key: 'distanceBack', title: '백티(m)', width: 110, render: num('distanceBack', 1) },
            { key: 'distanceRegular', title: '레귤러티(m)', width: 110, render: num('distanceRegular', 1) },
            { key: 'distanceFront', title: '프런트티(m)', width: 110, render: num('distanceFront', 1) },
            {
              key: 'memo',
              title: '메모',
              render: (_: unknown, r: HoleRow) => (
                <Input size="small" maxLength={500} disabled={!writable} value={r.memo ?? ''} onChange={(e) => set(r.holeNo, 'memo', e.target.value)} />
              ),
            },
          ]}
        />
      </Card>
    </div>
  )
}

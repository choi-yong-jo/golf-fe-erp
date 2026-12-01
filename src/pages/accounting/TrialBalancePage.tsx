import { useState } from 'react'
import { Alert, Card, Col, DatePicker, Row, Space, Table, Tag, Tree, Typography } from 'antd'
import { CheckCircleOutlined, WarningOutlined } from '@ant-design/icons'
import { useQuery } from '@tanstack/react-query'
import dayjs, { type Dayjs } from 'dayjs'
import { api, errorMessage } from '@/api/client'
import type { Schema } from '@/api/types'
import { useGolfCourse } from '@/auth/GolfCourseContext'
import { EnumTag } from '@/components/Value'
import { enumInfo } from '@/lib/enums'
import { DATE, fmtMoney } from '@/lib/format'

type TB = Schema<'AccountingTrialBalanceResponse'>
type TBRow = Schema<'AccountingTrialBalanceRow'>
type Node = Schema<'AccountingAccountNode'>

const money = (v: unknown) => <span className="num">{fmtMoney(v)}</span>

function toTree(nodes: Node[]): any[] {
  return nodes.map((n) => {
    const info = enumInfo(n.type)
    return {
      key: n.id,
      title: (
        <span style={{ color: n.active ? undefined : '#bbb' }}>
          {n.code} {n.name} <Tag color={n.active ? info.color : undefined}>{info.label}</Tag>
          {!n.active && <Typography.Text type="secondary">(비활성)</Typography.Text>}
        </span>
      ),
      children: toTree(n.children ?? []),
    }
  })
}

export default function TrialBalancePage() {
  const { golfCourseId } = useGolfCourse()
  const [range, setRange] = useState<[Dayjs, Dayjs]>([dayjs().startOf('month'), dayjs()])

  const tb = useQuery({
    queryKey: ['/api/journal-entries/trial-balance', golfCourseId, range[0].format(DATE), range[1].format(DATE)],
    enabled: !!golfCourseId,
    queryFn: () =>
      api.get<TB>('/api/journal-entries/trial-balance', { golfCourseId, from: range[0].format(DATE), to: range[1].format(DATE) }),
  })
  const tree = useQuery({
    queryKey: ['/api/accounts/tree'],
    queryFn: () => api.get<Node[]>('/api/accounts/tree'),
  })

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <Typography.Title level={4} style={{ margin: 0 }}>
            시산표
          </Typography.Title>
          <Typography.Text type="secondary">전기(POSTED)된 전표 기준 계정별 차변·대변 합계</Typography.Text>
        </div>
        <DatePicker.RangePicker value={range} allowClear={false} onChange={(v) => v && v[0] && v[1] && setRange([v[0], v[1]])} />
      </div>
      <Row gutter={16}>
        <Col xs={24} xl={16}>
          <Card
            size="small"
            title="시산표"
            extra={
              tb.data &&
              (tb.data.balanced ? (
                <Tag icon={<CheckCircleOutlined />} color="green">
                  대차 일치
                </Tag>
              ) : (
                <Tag icon={<WarningOutlined />} color="red">
                  대차 불일치
                </Tag>
              ))
            }
          >
            {tb.error ? <Alert type="error" showIcon message={errorMessage(tb.error)} style={{ marginBottom: 12 }} /> : null}
            <Table<TBRow>
              size="small"
              rowKey="accountId"
              loading={tb.isFetching}
              dataSource={tb.data?.rows ?? []}
              pagination={false}
              scroll={{ x: 'max-content' }}
              columns={[
                { key: 'accountCode', dataIndex: 'accountCode', title: '계정 코드' },
                { key: 'accountName', dataIndex: 'accountName', title: '계정명' },
                { key: 'accountType', dataIndex: 'accountType', title: '유형', render: (v) => <EnumTag value={v} /> },
                { key: 'debitTotal', dataIndex: 'debitTotal', title: '차변', align: 'right', render: money },
                { key: 'creditTotal', dataIndex: 'creditTotal', title: '대변', align: 'right', render: money },
                { key: 'balance', dataIndex: 'balance', title: '잔액', align: 'right', render: money },
              ]}
              summary={() =>
                tb.data ? (
                  <Table.Summary.Row style={{ fontWeight: 600, background: '#fafafa' }}>
                    <Table.Summary.Cell index={0} colSpan={3}>
                      합계
                    </Table.Summary.Cell>
                    <Table.Summary.Cell index={3} align="right">
                      {money(tb.data.debitTotal)}
                    </Table.Summary.Cell>
                    <Table.Summary.Cell index={4} align="right">
                      {money(tb.data.creditTotal)}
                    </Table.Summary.Cell>
                    <Table.Summary.Cell index={5} />
                  </Table.Summary.Row>
                ) : null
              }
            />
          </Card>
        </Col>
        <Col xs={24} xl={8}>
          <Card size="small" title="계정과목 트리" loading={tree.isLoading}>
            {tree.error ? <Alert type="error" showIcon message={errorMessage(tree.error)} /> : null}
            <Space direction="vertical" style={{ width: '100%' }}>
              {tree.data && tree.data.length > 0 ? (
                <Tree treeData={toTree(tree.data)} defaultExpandAll selectable={false} showLine />
              ) : (
                <Typography.Text type="secondary">등록된 계정과목이 없습니다</Typography.Text>
              )}
            </Space>
          </Card>
        </Col>
      </Row>
    </div>
  )
}

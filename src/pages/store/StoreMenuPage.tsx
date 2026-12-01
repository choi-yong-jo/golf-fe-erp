import { useMemo, useState } from 'react'
import { Alert, Button, Card, Col, Empty, List, Modal, Row, Space, Spin, Tag, Typography } from 'antd'
import { ArrowLeftOutlined, EyeOutlined } from '@ant-design/icons'
import { useQuery } from '@tanstack/react-query'
import { useNavigate, useParams } from 'react-router-dom'
import { api, errorMessage } from '@/api/client'
import type { Schema } from '@/api/types'
import CrudPage from '@/components/CrudPage'
import { EnumTag } from '@/components/Value'
import { fmtMoney } from '@/lib/format'
import { menuCategories, menuItems } from '@/resources/store'

export default function StoreMenuPage() {
  const storeId = Number(useParams().storeId)
  const navigate = useNavigate()
  const [preview, setPreview] = useState(false)
  const categoryDef = useMemo(() => menuCategories(storeId), [storeId])
  const itemDef = useMemo(() => menuItems(storeId), [storeId])

  const store = useQuery({
    queryKey: [`/api/tenant-stores/${storeId}`, 'detail'],
    queryFn: () => api.get<Schema<'StoreTenantStoreResponse'>>(`/api/tenant-stores/${storeId}`),
  })
  const board = useQuery({
    queryKey: [`/api/tenant-stores/${storeId}/menu`],
    enabled: preview,
    queryFn: () => api.get<Schema<'StoreMenuBoardResponse'>>(`/api/tenant-stores/${storeId}/menu`),
  })

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <Space align="center">
            <Button type="text" icon={<ArrowLeftOutlined />} onClick={() => navigate('/tenant-stores')} />
            <Typography.Title level={4} style={{ margin: 0 }}>
              {store.data?.storeName ?? '매장'} 메뉴 관리
            </Typography.Title>
            {store.data && <EnumTag value={store.data.status} scope="store" />}
          </Space>
          <div>
            <Typography.Text type="secondary">
              {store.data ? `${store.data.storeCode} · ${store.data.storeBrandName ?? '브랜드 없음'} · ${store.data.location ?? ''}` : ''}
            </Typography.Text>
          </div>
        </div>
        <Button icon={<EyeOutlined />} onClick={() => setPreview(true)}>
          메뉴판 미리보기
        </Button>
      </div>
      {store.error ? <Alert type="error" showIcon message={errorMessage(store.error)} /> : null}
      <Row gutter={16}>
        <Col xs={24} lg={9}>
          <Typography.Title level={5}>메뉴 분류</Typography.Title>
          <CrudPage def={categoryDef} embedded />
        </Col>
        <Col xs={24} lg={15}>
          <Typography.Title level={5}>메뉴</Typography.Title>
          <CrudPage def={itemDef} embedded />
        </Col>
      </Row>
      <Modal open={preview} onCancel={() => setPreview(false)} footer={null} width={720} title={`${board.data?.storeName ?? ''} 메뉴판`}>
        {board.isLoading ? (
          <Spin />
        ) : board.error ? (
          <Alert type="error" showIcon message={errorMessage(board.error)} />
        ) : (
          <Space direction="vertical" style={{ width: '100%' }} size={12}>
            {!board.data?.orderable && <Alert type="warning" showIcon message="현재 주문을 받을 수 없는 매장입니다." />}
            {(board.data?.categories ?? []).length === 0 && <Empty description="판매 중인 메뉴가 없습니다" />}
            {(board.data?.categories ?? []).map((c) => (
              <Card key={c.categoryId ?? 'none'} size="small" title={c.categoryName ?? '미분류'}>
                <List
                  size="small"
                  dataSource={c.items ?? []}
                  renderItem={(m) => (
                    <List.Item extra={<b className="num">{fmtMoney(m.salePrice)}원</b>}>
                      <List.Item.Meta
                        title={
                          <Space>
                            {m.menuName}
                            <Tag>{m.menuCode}</Tag>
                          </Space>
                        }
                        description={m.description}
                      />
                    </List.Item>
                  )}
                />
              </Card>
            ))}
          </Space>
        )}
      </Modal>
    </div>
  )
}

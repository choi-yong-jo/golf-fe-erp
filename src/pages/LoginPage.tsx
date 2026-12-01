import { useState } from 'react'
import { Alert, Button, Card, Form, Input, Typography } from 'antd'
import { LockOutlined, UserOutlined } from '@ant-design/icons'
import { Navigate, useLocation } from 'react-router-dom'
import { errorMessage } from '@/api/client'
import { useAuth } from '@/auth/AuthContext'

export default function LoginPage() {
  const { user, login } = useAuth()
  const location = useLocation()
  const [error, setError] = useState<string>()
  const [loading, setLoading] = useState(false)
  if (user) return <Navigate to={(location.state as any)?.from ?? '/'} replace />

  const onFinish = async (v: { username: string; password: string }) => {
    setLoading(true)
    setError(undefined)
    try {
      await login(v.username, v.password)
    } catch (e) {
      setError(errorMessage(e))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-wrap">
      <Card style={{ width: 380 }} styles={{ body: { padding: 32 } }}>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div style={{ fontSize: 40 }}>⛳</div>
          <Typography.Title level={3} style={{ margin: '8px 0 4px' }}>골프장 ERP</Typography.Title>
          <Typography.Text type="secondary">직원 계정으로 로그인하세요</Typography.Text>
        </div>
        {error && <Alert type="error" showIcon message={error} style={{ marginBottom: 16 }} />}
        <Form layout="vertical" onFinish={onFinish} requiredMark={false}>
          <Form.Item name="username" label="아이디" rules={[{ required: true, message: '아이디를 입력하세요' }]}>
            <Input prefix={<UserOutlined />} size="large" autoFocus autoComplete="username" />
          </Form.Item>
          <Form.Item name="password" label="비밀번호" rules={[{ required: true, message: '비밀번호를 입력하세요' }]}>
            <Input.Password prefix={<LockOutlined />} size="large" autoComplete="current-password" />
          </Form.Item>
          <Button type="primary" htmlType="submit" size="large" block loading={loading}>
            로그인
          </Button>
        </Form>
      </Card>
    </div>
  )
}

import { App as AntApp, ConfigProvider } from 'antd'
import koKR from 'antd/locale/ko_KR'
import dayjs from 'dayjs'
import 'dayjs/locale/ko'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from '@/auth/AuthContext'
import { GolfCourseProvider } from '@/auth/GolfCourseContext'
import AppRoutes from '@/routes'

dayjs.locale('ko')

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 1, refetchOnWindowFocus: false, staleTime: 10_000 },
  },
})

export default function App() {
  return (
    <ConfigProvider
      locale={koKR}
      theme={{
        token: { colorPrimary: '#1f7a4d', borderRadius: 6, fontFamily: "'Pretendard', 'Apple SD Gothic Neo', 'Malgun Gothic', system-ui, sans-serif" },
        components: { Layout: { siderBg: '#0f2a1d', headerBg: '#ffffff' }, Menu: { darkItemBg: '#0f2a1d', darkSubMenuItemBg: '#0b2016', darkItemSelectedBg: '#1f7a4d' } },
      }}
    >
      <AntApp>
        <QueryClientProvider client={queryClient}>
          <AuthProvider>
            <GolfCourseProvider>
              <BrowserRouter>
                <AppRoutes />
              </BrowserRouter>
            </GolfCourseProvider>
          </AuthProvider>
        </QueryClientProvider>
      </AntApp>
    </ConfigProvider>
  )
}

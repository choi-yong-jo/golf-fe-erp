import { App, Button, Upload } from 'antd'
import { InboxOutlined } from '@ant-design/icons'
import { useQueryClient } from '@tanstack/react-query'
import { http, errorMessage } from '@/api/client'

/** 인증 헤더가 필요한 파일 내려받기 */
export async function downloadFile(id: number, filename?: string) {
  const res = await http.get(`/api/files/${id}/download`, { responseType: 'blob' })
  const url = URL.createObjectURL(res.data)
  const a = document.createElement('a')
  a.href = url
  a.download = filename ?? `file-${id}`
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export function DownloadLink({ file, label }: { file: { id?: number; originalFilename?: string }; label?: string }) {
  const { message } = App.useApp()
  return (
    <Button type="link" size="small" style={{ padding: 0 }} onClick={(e) => {
      e.stopPropagation()
      downloadFile(file.id!, file.originalFilename).catch((err) => message.error(errorMessage(err)))
    }}>
      {label ?? file.originalFilename}
    </Button>
  )
}

export default function FileUploader() {
  const { message } = App.useApp()
  const qc = useQueryClient()
  return (
    <Upload.Dragger
      multiple
      showUploadList={{ showRemoveIcon: false }}
      customRequest={async ({ file, onSuccess, onError }) => {
        try {
          const fd = new FormData()
          fd.append('files', file as Blob)
          const { data } = await http.post('/api/files', fd)
          onSuccess?.(data)
          qc.invalidateQueries({ queryKey: ['/api/files'] })
        } catch (e) {
          message.error(errorMessage(e))
          onError?.(e as Error)
        }
      }}
    >
      <p className="ant-upload-drag-icon"><InboxOutlined /></p>
      <p className="ant-upload-text">파일을 끌어 놓거나 눌러서 올리세요</p>
      <p className="ant-upload-hint">파일당 20MB, 한 번에 100MB 까지</p>
    </Upload.Dragger>
  )
}

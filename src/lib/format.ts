import dayjs from 'dayjs'

export const DATE = 'YYYY-MM-DD'
export const DATETIME = 'YYYY-MM-DD HH:mm'
/** 서버로 보내는 LocalDateTime 형식(타임존 없음) */
export const API_DATETIME = 'YYYY-MM-DDTHH:mm:ss'

export function fmtMoney(v: unknown): string {
  if (v == null || v === '') return '-'
  const n = Number(v)
  return Number.isFinite(n) ? n.toLocaleString('ko-KR') : String(v)
}

export function fmtNumber(v: unknown): string {
  if (v == null || v === '') return '-'
  const n = Number(v)
  return Number.isFinite(n) ? n.toLocaleString('ko-KR', { maximumFractionDigits: 3 }) : String(v)
}

export function fmtDate(v: unknown): string {
  if (!v) return '-'
  const d = dayjs(v as string)
  return d.isValid() ? d.format(DATE) : String(v)
}

export function fmtDateTime(v: unknown): string {
  if (!v) return '-'
  const d = dayjs(v as string)
  return d.isValid() ? d.format(DATETIME) : String(v)
}

/** "07:30:00" -> "07:30" */
export function fmtTime(v: unknown): string {
  if (!v) return '-'
  return String(v).slice(0, 5)
}

export function fmtBool(v: unknown): string {
  if (v == null) return '-'
  return v ? '예' : '아니오'
}

export function today(): string {
  return dayjs().format(DATE)
}

export function fmtScoreToPar(v: number | null | undefined): string {
  if (v == null) return '-'
  if (v === 0) return 'E'
  return v > 0 ? `+${v}` : String(v)
}

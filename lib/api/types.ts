// Common API types and interfaces
export interface ApiResponse<T = any> {
  ok: boolean
  data?: T
  error?: {
    code: string
    message: string
  }
}

export interface PaginatedResponse<T> {
  ok: boolean
  items: T[]
  page: number
  size: number
  total: number
  total_pages?: number
  has_prev?: boolean
  has_next?: boolean
}

// Report related types
export const REPORT_STATUSES = ["미처리", "보류", "일부수용", "반려", "수용"] as const
export type ReportStatus = (typeof REPORT_STATUSES)[number]

export const REPORT_CATEGORIES = ["핵/매크로", "지역위장", "가족공유", "기타"] as const
export type ReportCategory = (typeof REPORT_CATEGORIES)[number]

// Block list types
export const BLOCK_TYPES = ["chinese", "hack", "lag", "family"] as const
export type BlockType = (typeof BLOCK_TYPES)[number]

// Validation helpers
export function isValidReportStatus(status: string): status is ReportStatus {
  return REPORT_STATUSES.includes(status as ReportStatus)
}

export function isValidReportCategory(category: string): category is ReportCategory {
  return REPORT_CATEGORIES.includes(category as ReportCategory)
}

export function isValidBlockType(type: string): type is BlockType {
  return BLOCK_TYPES.includes(type as BlockType)
}

export function isValidPid(pid: string): boolean {
  return typeof pid === "string" && pid.length === 12 && /^[a-zA-Z0-9]+$/.test(pid)
}

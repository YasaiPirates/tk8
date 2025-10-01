// API functions for report management
export interface Report {
  id: number
  user_name: string
  pid: string
  category: string
  content: string
  status: string
  created_at: number
  updated_at?: number
  urls?: string[]
  admin_memo?: string
}

export interface CreateReportRequest {
  user_name: string
  pid: string
  category: string
  content: string
  url?: string
  urls?: string[]
}

export interface ReportListResponse {
  ok: boolean
  items: Report[]
  page: number
  size: number
  total: number
}

export interface ReportDetailResponse {
  ok: boolean
  id: number
  status: string
  category: string
  urls: string[]
  content: string
  created_at: number
  updated_at: number
}

// Create a new report
export async function createReport(
  data: CreateReportRequest,
): Promise<{ ok: boolean; message: string; report_id?: number }> {
  try {
    const response = await fetch("/api/v1/report/add", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    })

    const result = await response.json()
    return result
  } catch (error) {
    console.error("[v0] Failed to create report:", error)
    return { ok: false, message: "제보 생성 중 오류가 발생했습니다." }
  }
}

// Get report list (public)
export async function getReportList(params?: {
  status?: string
  category?: string
  page?: number
  size?: number
}): Promise<ReportListResponse> {
  try {
    const searchParams = new URLSearchParams()
    if (params?.status) searchParams.append("status", params.status)
    if (params?.category) searchParams.append("category", params.category)
    if (params?.page) searchParams.append("page", params.page.toString())
    if (params?.size) searchParams.append("size", params.size.toString())

    const response = await fetch(`/api/v1/report/list?${searchParams}`)
    const result = await response.json()
    return result
  } catch (error) {
    console.error("[v0] Failed to fetch report list:", error)
    return { ok: false, items: [], page: 1, size: 10, total: 0 }
  }
}

// Get single report detail
export async function getReportDetail(reportId: number): Promise<ReportDetailResponse | null> {
  try {
    const response = await fetch(`/api/v1/report/${reportId}`)
    const result = await response.json()
    return result.ok ? result : null
  } catch (error) {
    console.error("[v0] Failed to fetch report detail:", error)
    return null
  }
}

// Admin functions (require authentication)
export interface AdminReportListParams {
  status?: string
  category?: string
  q?: string
  page?: number
  size?: number
  sort_by?: string
  order?: string
}

export interface AdminReportListResponse {
  ok: boolean
  items: Report[]
  total: number
  page: number
  size: number
  total_pages: number
  has_prev: boolean
  has_next: boolean
  sort_by: string
  order: string
}

export interface UpdateReportRequest {
  report_id: number
  status: string
  apply_block?: boolean
  category_override?: string
  admin_memo?: string
}

// Get admin report list
export async function getAdminReportList(params?: AdminReportListParams): Promise<AdminReportListResponse> {
  try {
    const searchParams = new URLSearchParams()
    if (params?.status) searchParams.append("status", params.status)
    if (params?.category) searchParams.append("category", params.category)
    if (params?.q) searchParams.append("q", params.q)
    if (params?.page) searchParams.append("page", params.page.toString())
    if (params?.size) searchParams.append("size", params.size.toString())
    if (params?.sort_by) searchParams.append("sort_by", params.sort_by)
    if (params?.order) searchParams.append("order", params.order)

    const response = await fetch(`/api/v1/report/admin?${searchParams}`, {
      credentials: "include", // Include session cookies
    })
    const result = await response.json()
    return result
  } catch (error) {
    console.error("[v0] Failed to fetch admin report list:", error)
    return {
      ok: false,
      items: [],
      total: 0,
      page: 1,
      size: 20,
      total_pages: 0,
      has_prev: false,
      has_next: false,
      sort_by: "created_at",
      order: "desc",
    }
  }
}

// Update report status (admin)
export async function updateReportStatus(data: UpdateReportRequest): Promise<{ ok: boolean; message: string }> {
  try {
    const response = await fetch("/api/v1/report/admin/update", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include", // Include session cookies
      body: JSON.stringify(data),
    })

    const result = await response.json()
    return result
  } catch (error) {
    console.error("[v0] Failed to update report status:", error)
    return { ok: false, message: "제보 상태 업데이트 중 오류가 발생했습니다." }
  }
}

// Delete report (admin)
export async function deleteReport(reportId: number): Promise<{ ok: boolean; message: string }> {
  try {
    const response = await fetch("/api/v1/report/admin/delete", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include", // Include session cookies
      body: JSON.stringify({ report_id: reportId }),
    })

    const result = await response.json()
    return result
  } catch (error) {
    console.error("[v0] Failed to delete report:", error)
    return { ok: false, message: "제보 삭제 중 오류가 발생했습니다." }
  }
}

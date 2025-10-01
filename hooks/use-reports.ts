"use client"

import { useState, useEffect } from "react"
import { getReportList, getReportDetail, createReport } from "@/lib/api/reports"
import type { Report, CreateReportRequest } from "@/lib/api/reports"

export function useReports(params?: {
  status?: string
  category?: string
  page?: number
  size?: number
}) {
  const [reports, setReports] = useState<Report[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [total, setTotal] = useState(0)

  useEffect(() => {
    const fetchReports = async () => {
      setLoading(true)
      setError(null)

      try {
        const result = await getReportList(params)
        if (result.ok) {
          setReports(result.items)
          setTotal(result.total)
        } else {
          setError("제보 목록을 불러오는데 실패했습니다.")
        }
      } catch (err) {
        setError("네트워크 오류가 발생했습니다.")
      } finally {
        setLoading(false)
      }
    }

    fetchReports()
  }, [params])

  return { reports, loading, error, total }
}

export function useReportDetail(reportId: number) {
  const [report, setReport] = useState<Report | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchReport = async () => {
      setLoading(true)
      setError(null)

      try {
        const result = await getReportDetail(reportId)
        if (result) {
          setReport(result as Report)
        } else {
          setError("제보를 찾을 수 없습니다.")
        }
      } catch (err) {
        setError("네트워크 오류가 발생했습니다.")
      } finally {
        setLoading(false)
      }
    }

    if (reportId) {
      fetchReport()
    }
  }, [reportId])

  return { report, loading, error }
}

export function useCreateReport() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const submitReport = async (data: CreateReportRequest) => {
    setLoading(true)
    setError(null)

    try {
      const result = await createReport(data)
      if (result.ok) {
        return { success: true, reportId: result.report_id }
      } else {
        setError(result.message)
        return { success: false }
      }
    } catch (err) {
      setError("제보 제출 중 오류가 발생했습니다.")
      return { success: false }
    } finally {
      setLoading(false)
    }
  }

  return { submitReport, loading, error }
}

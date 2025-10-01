"use client"
import { useState, useEffect } from "react"
import { ArrowLeft, ExternalLink, Calendar, User, Tag, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { useParams } from "next/navigation"

interface ReportDetail {
  id: number
  user_name: string
  pid: string
  category: string
  content: string
  status: string
  created_at: number
  updated_at: number
  urls?: string[]
  admin_memo?: string
}

const mockReportDetail: ReportDetail = {
  id: 1,
  user_name: "Reporter1",
  pid: "57eY8RYRbeyr",
  category: "핵/매크로",
  content: "초풍 111 매크로 사용하는 것으로 보임. 반복적인 패턴과 비정상적인 반응속도 확인됨.",
  status: "미처리",
  created_at: 1727055000,
  updated_at: 1727055000,
  urls: ["https://example.com/evidence1", "https://example.com/evidence2"],
  admin_memo: "",
}

export default function ReportDetailPage() {
  const params = useParams()
  const [report, setReport] = useState<ReportDetail | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // TODO: Fetch report detail from API
    const fetchReport = async () => {
      try {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 500))
        setReport(mockReportDetail)
      } catch (error) {
        console.error("[v0] Failed to fetch report:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchReport()
  }, [params.id])

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case "미처리":
        return "bg-yellow-100 text-yellow-800"
      case "수용":
        return "bg-green-100 text-green-800"
      case "반려":
        return "bg-red-100 text-red-800"
      case "보류":
        return "bg-blue-100 text-blue-800"
      case "일부수용":
        return "bg-purple-100 text-purple-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const formatDate = (timestamp: number) => {
    return new Date(timestamp * 1000).toLocaleDateString("ko-KR", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto"></div>
          <p className="mt-2 text-gray-600">로딩 중...</p>
        </div>
      </div>
    )
  }

  if (!report) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">제보를 찾을 수 없습니다.</p>
          <Link href="/reports">
            <Button className="mt-4">목록으로 돌아가기</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <Link href="/reports">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              목록으로 돌아가기
            </Button>
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="bg-gray-800 text-white px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold">제보 상세 정보</h1>
                <p className="text-gray-300 text-sm mt-1">제보 ID: {report.id}</p>
              </div>
              <Badge className={`text-sm ${getStatusBadgeColor(report.status)}`}>{report.status}</Badge>
            </div>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <User className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-600">제보자</p>
                    <p className="font-medium">{report.user_name}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Tag className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-600">대상 PID</p>
                    <p className="font-mono text-blue-600">{report.pid}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <FileText className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-600">카테고리</p>
                    <Badge variant="outline">{report.category}</Badge>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Calendar className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-600">제보일시</p>
                    <p className="font-medium">{formatDate(report.created_at)}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Calendar className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-600">최종 수정일시</p>
                    <p className="font-medium">{formatDate(report.updated_at)}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="text-lg font-semibold mb-3">제보 내용</h3>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-gray-800 leading-relaxed">{report.content}</p>
              </div>
            </div>

            {report.urls && report.urls.length > 0 && (
              <div className="mt-6">
                <h3 className="text-lg font-semibold mb-3">증거 자료</h3>
                <div className="space-y-2">
                  {report.urls.map((url, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <ExternalLink className="h-4 w-4 text-gray-400" />
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-800 underline"
                      >
                        {url}
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {report.admin_memo && (
              <div className="mt-6">
                <h3 className="text-lg font-semibold mb-3">관리자 메모</h3>
                <div className="bg-blue-50 rounded-lg p-4">
                  <p className="text-gray-800 leading-relaxed">{report.admin_memo}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

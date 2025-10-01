"use client"
import { useState, useEffect } from "react"
import { Search, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

interface Report {
  id: number
  user_name: string
  pid: string
  category: string
  content: string
  status: string
  created_at: number
  urls?: string[]
}

const mockReports: Report[] = [
  {
    id: 1,
    user_name: "Reporter1",
    pid: "57eY8RYRbeyr",
    category: "핵/매크로",
    content: "초풍 111 매크로 사용",
    status: "미처리",
    created_at: 1727055000,
    urls: ["https://example.com/evidence1"],
  },
  {
    id: 2,
    user_name: "Reporter2",
    pid: "abc123def456",
    category: "지역위장",
    content: "한국 서버에서 중국 플레이어",
    status: "수용",
    created_at: 1727054000,
    urls: [],
  },
  {
    id: 3,
    user_name: "Reporter3",
    pid: "xyz789uvw012",
    category: "가족공유",
    content: "계정 공유 의심",
    status: "반려",
    created_at: 1727053000,
    urls: ["https://example.com/evidence2", "https://example.com/evidence3"],
  },
]

export default function ReportsPage() {
  const [reports, setReports] = useState<Report[]>(mockReports)
  const [filteredReports, setFilteredReports] = useState<Report[]>(mockReports)
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  useEffect(() => {
    let filtered = reports

    if (searchQuery) {
      filtered = filtered.filter(
        (report) =>
          report.user_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          report.pid.toLowerCase().includes(searchQuery.toLowerCase()) ||
          report.content.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    }

    if (statusFilter !== "all") {
      filtered = filtered.filter((report) => report.status === statusFilter)
    }

    if (categoryFilter !== "all") {
      filtered = filtered.filter((report) => report.category === categoryFilter)
    }

    setFilteredReports(filtered)
    setCurrentPage(1)
  }, [searchQuery, statusFilter, categoryFilter, reports])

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

  const totalPages = Math.ceil(filteredReports.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentReports = filteredReports.slice(startIndex, endIndex)

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="bg-gray-800 text-white px-6 py-4">
            <h1 className="text-2xl font-bold">제보 결과</h1>
            <p className="text-gray-300 text-sm mt-1">악질 유저 제보 현황을 확인하세요</p>
          </div>

          <div className="p-6">
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="제보자, PID, 내용으로 검색..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full md:w-40">
                  <SelectValue placeholder="상태 필터" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">모든 상태</SelectItem>
                  <SelectItem value="미처리">미처리</SelectItem>
                  <SelectItem value="수용">수용</SelectItem>
                  <SelectItem value="반려">반려</SelectItem>
                  <SelectItem value="보류">보류</SelectItem>
                  <SelectItem value="일부수용">일부수용</SelectItem>
                </SelectContent>
              </Select>
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-full md:w-40">
                  <SelectValue placeholder="카테고리 필터" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">모든 카테고리</SelectItem>
                  <SelectItem value="핵/매크로">핵/매크로</SelectItem>
                  <SelectItem value="지역위장">지역위장</SelectItem>
                  <SelectItem value="가족공유">가족공유</SelectItem>
                  <SelectItem value="기타">기타</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-medium text-gray-700">ID</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">제보자</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">대상 PID</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">카테고리</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">내용</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">상태</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">제보일시</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">액션</th>
                  </tr>
                </thead>
                <tbody>
                  {currentReports.map((report) => (
                    <tr key={report.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4 text-sm">{report.id}</td>
                      <td className="py-3 px-4 text-sm font-medium">{report.user_name}</td>
                      <td className="py-3 px-4 text-sm font-mono text-blue-600">{report.pid}</td>
                      <td className="py-3 px-4 text-sm">
                        <Badge variant="outline" className="text-xs">
                          {report.category}
                        </Badge>
                      </td>
                      <td className="py-3 px-4 text-sm max-w-xs truncate" title={report.content}>
                        {report.content}
                      </td>
                      <td className="py-3 px-4 text-sm">
                        <Badge className={`text-xs ${getStatusBadgeColor(report.status)}`}>{report.status}</Badge>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-600">{formatDate(report.created_at)}</td>
                      <td className="py-3 px-4 text-sm">
                        <Link href={`/reports/${report.id}`}>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredReports.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                <p>검색 결과가 없습니다.</p>
              </div>
            )}

            {totalPages > 1 && (
              <div className="flex justify-center mt-6 space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                >
                  이전
                </Button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <Button
                    key={page}
                    variant={currentPage === page ? "default" : "outline"}
                    size="sm"
                    onClick={() => setCurrentPage(page)}
                    className="w-8"
                  >
                    {page}
                  </Button>
                ))}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                >
                  다음
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

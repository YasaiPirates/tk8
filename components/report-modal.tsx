"use client"

import type React from "react"

import { useState } from "react"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface ReportModalProps {
  isOpen: boolean
  onClose: () => void
}

export function ReportModal({ isOpen, onClose }: ReportModalProps) {
  const [formData, setFormData] = useState({
    userName: "",
    pid: "",
    category: "",
    content: "",
    url: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // TODO: Implement API call
      console.log("[v0] Report submission:", formData)

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Reset form and close modal
      setFormData({
        userName: "",
        pid: "",
        category: "",
        content: "",
        url: "",
      })
      onClose()

      // TODO: Show success message
      alert("제보가 접수되었습니다.")
    } catch (error) {
      console.error("[v0] Report submission error:", error)
      alert("제보 접수 중 오류가 발생했습니다.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-semibold text-gray-900">제보하기</h2>
          <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8 text-gray-500 hover:text-gray-700">
            <X className="h-4 w-4" />
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          <div className="text-sm text-blue-600 bg-blue-50 p-3 rounded">
            제보할 유저의 닉네임과 Tekken ID를 정확히 입력해주세요.
            <br />
            <span className="text-red-600">허위 신고, 매크로 신고, 지역 위장, 부정행위(가족공유) 등</span>
            <br />
            정당한 사유가 있는 경우에만 처리됩니다.
            <br />
            <span className="text-orange-600">허위신고(절차) 문제는 처리 하지 않습니다.</span>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              제보자(신고자)의 닉네임으로 처리됩니다.
            </label>
            <Input
              placeholder="처리자의 닉네임으로 처리됩니다."
              value={formData.userName}
              onChange={(e) => handleInputChange("userName", e.target.value)}
              className="w-full"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">제보 유형</label>
            <Select value={formData.category} onValueChange={(value) => handleInputChange("category", value)}>
              <SelectTrigger>
                <SelectValue placeholder="-- 선택 --" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="핵/매크로">핵/매크로</SelectItem>
                <SelectItem value="지역위장">지역위장</SelectItem>
                <SelectItem value="가족공유">가족공유</SelectItem>
                <SelectItem value="기타">기타</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">철권 닉네임</label>
            <Input
              placeholder="신고할 기능한 닉네임을 입력해주세요"
              value={formData.content}
              onChange={(e) => handleInputChange("content", e.target.value)}
              className="w-full"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">철권 ID</label>
            <Input
              placeholder="12자리 대/소문자 구분하여 정확히 입력해주세요"
              value={formData.pid}
              onChange={(e) => handleInputChange("pid", e.target.value)}
              className="w-full"
              maxLength={12}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">사유</label>
            <Textarea
              placeholder="20자 이내로 사유를 입력해주세요"
              value={formData.url}
              onChange={(e) => handleInputChange("url", e.target.value)}
              className="w-full h-20 resize-none"
              maxLength={20}
              required
            />
          </div>

          <div className="flex space-x-2 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1 bg-transparent"
              disabled={isSubmitting}
            >
              닫기
            </Button>
            <Button type="submit" className="flex-1 bg-red-600 hover:bg-red-700 text-white" disabled={isSubmitting}>
              {isSubmitting ? "제보하기..." : "제보하기"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}

"use client"

import type React from "react"
import { useState } from "react"
import { X, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"

interface AddToBlockListModalProps {
  isOpen: boolean
  onClose: () => void
  onAdd: (pids: string[]) => void
  blockType: string
  blockTypeLabel: string
}

export function AddToBlockListModal({ isOpen, onClose, onAdd, blockType, blockTypeLabel }: AddToBlockListModalProps) {
  const [pidText, setPidText] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Parse PIDs from text (split by newlines, commas, or spaces)
      const pids = pidText
        .split(/[\n,\s]+/)
        .map((pid) => pid.trim())
        .filter((pid) => pid.length > 0)
        .filter((pid) => pid.length === 12) // Tekken PIDs are 12 characters

      if (pids.length === 0) {
        alert("유효한 PID를 입력해주세요. (12자리)")
        return
      }

      await onAdd(pids)
      setPidText("")
      onClose()
    } catch (error) {
      console.error("[v0] Failed to add PIDs:", error)
      alert("PID 추가 중 오류가 발생했습니다.")
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-semibold text-gray-900">{blockTypeLabel} 차단 목록에 추가</h2>
          <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8 text-gray-500 hover:text-gray-700">
            <X className="h-4 w-4" />
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          <div className="text-sm text-blue-600 bg-blue-50 p-3 rounded">
            추가할 PID를 입력해주세요.
            <br />• 한 줄에 하나씩 입력하거나 쉼표로 구분
            <br />• PID는 정확히 12자리여야 합니다
            <br />• 중복된 PID는 자동으로 제거됩니다
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">PID 목록 (12자리)</label>
            <Textarea
              placeholder={`예시:\nabc123def456\nxyz789uvw012\n\n또는 쉼표로 구분:\nabc123def456, xyz789uvw012`}
              value={pidText}
              onChange={(e) => setPidText(e.target.value)}
              className="w-full h-32 resize-none font-mono text-sm"
              required
            />
            <p className="text-xs text-gray-500 mt-1">
              입력된 PID 개수: {pidText.split(/[\n,\s]+/).filter((pid) => pid.trim().length === 12).length}개
            </p>
          </div>

          <div className="flex space-x-2 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1 bg-transparent"
              disabled={isSubmitting}
            >
              취소
            </Button>
            <Button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700 text-white" disabled={isSubmitting}>
              <Plus className="h-4 w-4 mr-2" />
              {isSubmitting ? "추가 중..." : "추가"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}

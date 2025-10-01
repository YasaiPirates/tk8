"use client"

import { useState, useEffect } from "react"
import { getAllBlockLists, addToBlockList, removeFromBlockList } from "@/lib/api/blocklist"
import type { BlockType } from "@/lib/api/types"

export function useBlockList() {
  const [blockLists, setBlockLists] = useState<Record<string, string[]>>({
    chinese: [],
    hack: [],
    lag: [],
    family: [],
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchBlockLists = async () => {
    setLoading(true)
    setError(null)

    try {
      const result = await getAllBlockLists()
      setBlockLists(result)
    } catch (err) {
      setError("차단 목록을 불러오는데 실패했습니다.")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchBlockLists()
  }, [])

  const addPids = async (type: BlockType, pids: string[]) => {
    try {
      const result = await addToBlockList(type, pids)
      if (result.ok) {
        setBlockLists((prev) => ({
          ...prev,
          [type]: result.data,
        }))
        return { success: true }
      } else {
        return { success: false, error: result.error.message }
      }
    } catch (err) {
      return { success: false, error: "PID 추가 중 오류가 발생했습니다." }
    }
  }

  const removePids = async (type: BlockType, pids: string[]) => {
    try {
      const result = await removeFromBlockList(type, pids)
      if (result.ok) {
        setBlockLists((prev) => ({
          ...prev,
          [type]: result.data,
        }))
        return { success: true }
      } else {
        return { success: false, error: result.error.message }
      }
    } catch (err) {
      return { success: false, error: "PID 제거 중 오류가 발생했습니다." }
    }
  }

  return {
    blockLists,
    loading,
    error,
    addPids,
    removePids,
    refetch: fetchBlockLists,
  }
}

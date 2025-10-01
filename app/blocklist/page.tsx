"use client"

import { useState } from "react"
import { Search, Plus, Trash2, Shield, Users, Zap, Home } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AddToBlockListModal } from "@/components/add-to-blocklist-modal"

interface BlockListData {
  [key: string]: string[]
}

const mockBlockListData: BlockListData = {
  chinese: ["24gBAfLm29TQ", "26mLjRH8mqmQ", "abc123def456", "xyz789uvw012"],
  hack: ["57eY8RYRbeyr", "def456ghi789", "mno345pqr678"],
  lag: ["jkl901mno234", "stu567vwx890"],
  family: ["ghi234jkl567", "pqr890stu123", "vwx456yza789"],
}

const blockTypeConfig = {
  chinese: {
    label: "중국 유저",
    icon: Users,
    color: "bg-red-100 text-red-800",
    description: "지역 위장 중국 유저 차단 목록",
  },
  hack: {
    label: "핵/매크로",
    icon: Shield,
    color: "bg-orange-100 text-orange-800",
    description: "핵 및 매크로 사용자 차단 목록",
  },
  lag: {
    label: "렉 유저",
    icon: Zap,
    color: "bg-yellow-100 text-yellow-800",
    description: "의도적 렉 유발 유저 차단 목록",
  },
  family: {
    label: "가족 공유",
    icon: Home,
    color: "bg-purple-100 text-purple-800",
    description: "계정 가족 공유 유저 차단 목록",
  },
}

export default function BlockListPage() {
  const [blockListData, setBlockListData] = useState<BlockListData>(mockBlockListData)
  const [searchQuery, setSearchQuery] = useState("")
  const [activeTab, setActiveTab] = useState("chinese")
  const [showAddModal, setShowAddModal] = useState(false)
  const [selectedPids, setSelectedPids] = useState<string[]>([])

  const handleRemovePid = async (type: string, pid: string) => {
    try {
      // TODO: API call to remove PID
      console.log("[v0] Removing PID:", { type, pid })

      setBlockListData((prev) => ({
        ...prev,
        [type]: prev[type].filter((p) => p !== pid),
      }))

      // TODO: Show success message
      alert(`${pid}가 ${blockTypeConfig[type as keyof typeof blockTypeConfig].label} 차단 목록에서 제거되었습니다.`)
    } catch (error) {
      console.error("[v0] Failed to remove PID:", error)
      alert("PID 제거 중 오류가 발생했습니다.")
    }
  }

  const handleAddPids = async (type: string, pids: string[]) => {
    try {
      // TODO: API call to add PIDs
      console.log("[v0] Adding PIDs:", { type, pids })

      setBlockListData((prev) => ({
        ...prev,
        [type]: [...new Set([...prev[type], ...pids])],
      }))

      // TODO: Show success message
      alert(
        `${pids.length}개의 PID가 ${blockTypeConfig[type as keyof typeof blockTypeConfig].label} 차단 목록에 추가되었습니다.`,
      )
    } catch (error) {
      console.error("[v0] Failed to add PIDs:", error)
      alert("PID 추가 중 오류가 발생했습니다.")
    }
  }

  const handleBulkRemove = async () => {
    if (selectedPids.length === 0) return

    if (!confirm(`선택된 ${selectedPids.length}개의 PID를 삭제하시겠습니까?`)) return

    try {
      // TODO: API call to remove multiple PIDs
      console.log("[v0] Bulk removing PIDs:", { type: activeTab, pids: selectedPids })

      setBlockListData((prev) => ({
        ...prev,
        [activeTab]: prev[activeTab].filter((pid) => !selectedPids.includes(pid)),
      }))

      setSelectedPids([])
      alert(`${selectedPids.length}개의 PID가 삭제되었습니다.`)
    } catch (error) {
      console.error("[v0] Failed to bulk remove PIDs:", error)
      alert("일괄 삭제 중 오류가 발생했습니다.")
    }
  }

  const togglePidSelection = (pid: string) => {
    setSelectedPids((prev) => (prev.includes(pid) ? prev.filter((p) => p !== pid) : [...prev, pid]))
  }

  const getFilteredPids = (pids: string[]) => {
    if (!searchQuery) return pids
    return pids.filter((pid) => pid.toLowerCase().includes(searchQuery.toLowerCase()))
  }

  return (
    <>
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="bg-gray-800 text-white px-6 py-4">
              <h1 className="text-2xl font-bold">차단 목록 관리</h1>
              <p className="text-gray-300 text-sm mt-1">악질 유저 차단 목록을 관리하세요</p>
            </div>

            <div className="p-6">
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="grid w-full grid-cols-4">
                  {Object.entries(blockTypeConfig).map(([key, config]) => {
                    const Icon = config.icon
                    return (
                      <TabsTrigger key={key} value={key} className="flex items-center space-x-2">
                        <Icon className="h-4 w-4" />
                        <span>{config.label}</span>
                      </TabsTrigger>
                    )
                  })}
                </TabsList>

                {Object.entries(blockTypeConfig).map(([key, config]) => {
                  const currentPids = blockListData[key] || []
                  const filteredPids = getFilteredPids(currentPids)
                  const Icon = config.icon

                  return (
                    <TabsContent key={key} value={key} className="mt-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <Icon className="h-5 w-5 text-gray-600" />
                          <div>
                            <h3 className="text-lg font-semibold">{config.label}</h3>
                            <p className="text-sm text-gray-600">{config.description}</p>
                          </div>
                        </div>
                        <Badge className={config.color}>총 {currentPids.length}개</Badge>
                      </div>

                      <div className="flex flex-col md:flex-row gap-4 mb-6">
                        <div className="relative flex-1">
                          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                          <Input
                            placeholder="PID로 검색..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-10"
                          />
                        </div>
                        <div className="flex space-x-2">
                          <Button onClick={() => setShowAddModal(true)} className="bg-blue-600 hover:bg-blue-700">
                            <Plus className="h-4 w-4 mr-2" />
                            PID 추가
                          </Button>
                          {selectedPids.length > 0 && (
                            <Button onClick={handleBulkRemove} variant="destructive">
                              <Trash2 className="h-4 w-4 mr-2" />
                              선택 삭제 ({selectedPids.length})
                            </Button>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {filteredPids.map((pid) => (
                          <div
                            key={pid}
                            className={`p-4 border rounded-lg hover:shadow-md transition-shadow ${
                              selectedPids.includes(pid) ? "border-blue-500 bg-blue-50" : "border-gray-200"
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-3">
                                <input
                                  type="checkbox"
                                  checked={selectedPids.includes(pid)}
                                  onChange={() => togglePidSelection(pid)}
                                  className="rounded border-gray-300"
                                />
                                <span className="font-mono text-sm text-blue-600">{pid}</span>
                              </div>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleRemovePid(key, pid)}
                                className="text-red-600 hover:text-red-800 hover:bg-red-50"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>

                      {filteredPids.length === 0 && (
                        <div className="text-center py-8 text-gray-500">
                          {searchQuery ? <p>검색 결과가 없습니다.</p> : <p>차단된 PID가 없습니다.</p>}
                        </div>
                      )}
                    </TabsContent>
                  )
                })}
              </Tabs>
            </div>
          </div>
        </div>
      </div>

      <AddToBlockListModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAdd={(pids) => handleAddPids(activeTab, pids)}
        blockType={activeTab}
        blockTypeLabel={blockTypeConfig[activeTab as keyof typeof blockTypeConfig]?.label || ""}
      />
    </>
  )
}

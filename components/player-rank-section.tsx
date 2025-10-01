"use client"

interface PlayerNameHistorySectionProps {
  nameHistory: {
    count: number
    data: Array<{
      changed_at: number
      name: string
    }>
    result: string
  }
}

const formatDate = (timestamp: number) => {
  return new Date(timestamp * 1000).toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "short",
    day: "numeric",
  })
}

export function PlayerNameHistorySection({ nameHistory }: PlayerNameHistorySectionProps) {
  const handleRefresh = () => {
    console.log("[v0] Refreshing name history...")
    // TODO: Implement actual refresh logic
  }

  const historyData = nameHistory?.data || []
  const historyCount = nameHistory?.count || 0

  return (
    <div className="p-6 border-b border-gray-200">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-sm font-bold text-gray-800">닉네임 변경 이력</h3>
        <button
          onClick={handleRefresh}
          className="px-3 py-1 text-xs bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
        >
          갱신
        </button>
      </div>
      <div className="w-full h-px border-b border-gray-200 mb-4"></div>

      <div className="space-y-3">
        {historyData.length > 0 ? (
          historyData.map((entry, index) => (
            <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
              <div className="flex-1">
                <div className="text-sm font-medium text-gray-900">{entry.name}</div>
              </div>
              <div className="text-xs text-gray-500">{formatDate(entry.changed_at)}</div>
            </div>
          ))
        ) : (
          <p className="text-sm text-gray-500 text-center">데이터가 없습니다.</p>
        )}
      </div>

      <div className="mt-4 text-center">
        <div className="text-xs text-gray-400">총 {historyCount}회 변경</div>
      </div>
    </div>
  )
}

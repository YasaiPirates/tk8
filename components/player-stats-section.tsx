interface PlayerStatsSectionProps {
  player: {
    totalGames: number
    winRate: string
    wins: number
    losses: number
  }
}

export function PlayerStatsSection({ player }: PlayerStatsSectionProps) {
  return (
    <div className="p-6 border-b border-gray-200">
      <div className="grid grid-cols-2 gap-4 text-center text-xs">
        <div className="bg-gray-50 p-3">
          <div className="text-gray-500 mb-1">총 경기</div>
          <div className="font-bold text-lg">{player.totalGames}</div>
        </div>
        <div className="bg-gray-50 p-3">
          <div className="text-gray-500 mb-1">승률</div>
          <div className="font-bold text-lg text-blue-600">{player.winRate}</div>
        </div>
        <div className="bg-gray-50 p-3">
          <div className="text-gray-500 mb-1">승리</div>
          <div className="font-bold text-lg text-green-600">{player.wins}</div>
        </div>
        <div className="bg-gray-50 p-3">
          <div className="text-gray-500 mb-1">패배</div>
          <div className="font-bold text-lg text-red-600">{player.losses}</div>
        </div>
      </div>
    </div>
  )
}

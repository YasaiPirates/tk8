"use client"

import { useState, useEffect, useMemo } from "react"
import { MatchCard } from "@/components/match-card"


interface PlayerMatchHistorySectionProps {
  player: any
  activeTab: string // Added activeTab prop for filtering
}

export function PlayerMatchHistorySection({ player, activeTab }: PlayerMatchHistorySectionProps) {
  const [allMatches, setAllMatches] = useState<any[]>([]) // Store all matches

  useEffect(() => {
    setAllMatches(player.recentMatches || [])
  }, [player.recentMatches])

  const filteredMatches = useMemo(() => {
    if (activeTab === "랭크") {
      return allMatches.filter((match) => match.battle_type === 2)
    } else if (activeTab === "퀵매") {
      return allMatches.filter((match) => match.battle_type === 1)
    }
    return allMatches
  }, [allMatches, activeTab])

  if (filteredMatches.length === 0) {
    // Use filteredMatches instead of matches
    return (
      <div className="p-8 text-center">
        <div className="text-gray-500">
          {activeTab === "전체" ? "매치 히스토리가 없습니다." : `${activeTab} 매치 히스토리가 없습니다.`}
        </div>
      </div>
    )
  }

  return (
    <div className="divide-y divide-gray-200">
      {filteredMatches.map(
        (
          match: any,
          index: number, // Use filteredMatches
        ) => (
          <MatchCard key={match.battle_id} match={match} />
        ),
      )}
    </div>
  )
}

"use client"

import { Users, Filter } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { rankList, regionList, characterList3 } from "@/lib/mappings"

import { LivePlayerCard } from "@/components/live-player-card"
import { useState, useEffect } from "react"



const getCharacterImage = (characterId: number) => {
  const characterMap: { [key: number]: string } = {
    0: "paul",
    1: "law",
    2: "king",
    3: "yoshimitsu",
    4: "hwoarang",
    5: "xiaoyu",
    6: "jin",
    7: "bryan",
    8: "kazuya",
    9: "steve",
    10: "jack8",
    11: "asuka",
    12: "devil-jin",
    13: "feng",
    14: "lili",
    15: "dragunov",
    16: "leo",
    17: "lars",
    18: "alisa",
    19: "claudio",
    20: "shaheen",
    21: "nina",
    22: "lee",
    23: "kuma",
    24: "panda",
    28: "zafina",
    29: "leroy",
    32: "jun",
    33: "reina",
    34: "azucena",
    35: "victor",
    36: "raven",
    38: "eddy",
    39: "lidia",
    40: "heihachi",
    41: "clive",
    42: "anna",
    43: "fahkumram",
  }
  return characterMap[characterId] || "jin"
}

const getRankImage = (rankNumber: number) => {
  return rankNumber || 0
}

const getRankName = (rankNumber: number): string => {
  const rank = rankList.find((r) => r.number === rankNumber)
  return rank ? rank.title : "알 수 없음"
}

const getRankColor = (rankNumber: number): string => {
  if (rankNumber >= 26) return "bg-purple-500" // 텍켄 킹 이상
  if (rankNumber >= 21) return "bg-yellow-500" // 마이티 룰러 이상
  if (rankNumber >= 16) return "bg-orange-500" // 파이터 이상
  if (rankNumber >= 11) return "bg-blue-500" // 워리어 이상
  if (rankNumber >= 6) return "bg-green-500" // 브롤러 이상
  return "bg-gray-500" // 비기너
}

function getTimeAgo(timestamp: number): string {
  const now = Math.floor(Date.now() / 1000)
  const diff = now - timestamp

  if (diff < 60) return "방금 전"
  if (diff < 3600) return `${Math.floor(diff / 60)}분 전`
  if (diff < 86400) return `${Math.floor(diff / 3600)}시간 전`
  return `${Math.floor(diff / 86400)}일 전`
}



async function getLiveMatchesData() {
  try {
    const res = await fetch("https://api.tk8now.pe.kr/api/v1/match/rank");
    if (!res.ok) {
      throw new Error("Failed to fetch live matches data");
    }
    const data = await res.json();
    const players = data.items.flatMap((match: any) => [
      {
        polaris_id: match.p1_polaris_id,
        name: match.p1_name,
        current_rank: match.p1_rank,
        power: match.p1_power,
        region_id: match.p1_region_id,
        mainCharacter: { id: match.p1_chara_id, name: characterList3.find(c => c.id === match.p1_chara_id)?.name || "" },
        lastBattle: getTimeAgo(match.battle_at),
        recentOpponent: `최근 상대: ${match.p2_name}`,
        isOnline: true,
      },
      {
        polaris_id: match.p2_polaris_id,
        name: match.p2_name,
        current_rank: match.p2_rank,
        power: match.p2_power,
        region_id: match.p2_region_id,
        mainCharacter: { id: match.p2_chara_id, name: characterList3.find(c => c.id === match.p2_chara_id)?.name || "" },
        lastBattle: getTimeAgo(match.battle_at),
        recentOpponent: `최근 상대: ${match.p1_name}`,
        isOnline: true,
      },
    ]);
    return players;
  } catch (error) {
    console.error("Failed to load live players data:", error)
    return []
  }
}

export default function LiveMatchesPage() {
  const [livePlayers, setLivePlayers] = useState<any[]>([])
  const [filteredPlayers, setFilteredPlayers] = useState<any[]>([])

  const [selectedRank, setSelectedRank] = useState<string>("all")
  const [selectedRegion, setSelectedRegion] = useState<string>("all")
  const [rankRange, setRankRange] = useState<number>(0)

  useEffect(() => {
    const loadData = async () => {
      const data = await getLiveMatchesData()
      setLivePlayers(data)
      setFilteredPlayers(data)
    }
    loadData()
  }, [])

  useEffect(() => {
    let filtered = [...livePlayers]

    // Rank filter
    if (selectedRank !== "all") {
      const minRank = Number.parseInt(selectedRank)
      filtered = filtered.filter((player) => {
        const playerRank = player.current_rank
        return playerRank >= minRank - rankRange && playerRank <= minRank + rankRange
      })
    }

    // Region filter
    if (selectedRegion !== "all") {
      const regionId = Number.parseInt(selectedRegion)
      filtered = filtered.filter((player) => player.region_id === regionId)
    }

    setFilteredPlayers(filtered)
  }, [livePlayers, selectedRank, selectedRegion, rankRange])

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Page Header */}
      <div className="bg-gray-800 border-b border-gray-700">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">실시간 플레이어</h1>
              <p className="text-gray-300">최근 활동 중인 플레이어 목록</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-gray-800 border-b border-gray-700">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center space-x-4 flex-wrap gap-y-2">
            <div className="flex items-center space-x-2">
              <Filter className="h-4 w-4 text-gray-300" />
              <span className="text-sm font-semibold text-white">필터:</span>
            </div>

            <Select value={selectedRank} onValueChange={setSelectedRank}>
              <SelectTrigger className="w-48 bg-gray-700 border-gray-600 text-white hover:bg-gray-600 focus:border-gray-500">
                <SelectValue placeholder="랭크 선택" />
              </SelectTrigger>
              <SelectContent className="bg-gray-700 border-gray-600 max-h-60 overflow-y-auto">
                <SelectItem value="all" className="text-white hover:bg-gray-600">
                  모든 랭크
                </SelectItem>
                {rankList
                  .slice()
                  .reverse()
                  .map((rank) => (
                    <SelectItem
                      key={rank.number}
                      value={rank.number.toString()}
                      className="text-white hover:bg-gray-600"
                    >
                      <div className="flex items-center space-x-2">
                        <img
                          src={`/images/ranks/${rank.number}.png`}
                          alt={rank.title}
                          className="w-4 h-4"
                          onError={(e) => {
                            e.currentTarget.style.display = "none"
                          }}
                        />
                        <span>{rank.title}</span>
                      </div>
                    </SelectItem>
                  ))}
              </SelectContent>
            </Select>

            <Select value={selectedRegion} onValueChange={setSelectedRegion}>
              <SelectTrigger className="w-32 bg-gray-700 border-gray-600 text-white hover:bg-gray-600 focus:border-gray-500">
                <SelectValue placeholder="지역" />
              </SelectTrigger>
              <SelectContent className="bg-gray-700 border-gray-600">
                {regionList.map((region) => (
                  <SelectItem
                    key={region.id}
                    value={region.id === 99 ? "all" : region.id.toString()}
                    className="text-white hover:bg-gray-600"
                  >
                    {region.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="flex items-center space-x-2">
              <span className="text-sm text-white">±</span>
              <Select value={rankRange.toString()} onValueChange={(value) => setRankRange(Number.parseInt(value))}>
                <SelectTrigger className="w-16 bg-gray-700 border-gray-600 text-white hover:bg-gray-600 focus:border-gray-500">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-gray-700 border-gray-600">
                  {[0, 1, 2, 3, 4, 5].map((range) => (
                    <SelectItem key={range} value={range.toString()} className="text-white hover:bg-gray-600">
                      {range}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex-1"></div>

            <div className="flex items-center space-x-2 text-sm text-gray-300">
              <Users className="h-4 w-4" />
              <span>{filteredPlayers.length}명 온라인</span>
            </div>
          </div>
        </div>
      </div>

      {/* Live Players Grid */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredPlayers.map((player) => (
            <LivePlayerCard key={player.polaris_id} player={player} />
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-8">
          <Button
            variant="outline"
            className="px-8 py-3 bg-gray-800 border-gray-600 text-gray-300 hover:bg-gray-700 hover:text-white"
          >
            더 많은 플레이어 보기
          </Button>
        </div>
      </div>
    </div>
  )
}

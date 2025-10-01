"use client"
import Link from "next/link"
import { useState, useEffect } from "react"
import PlayerProfileHeader from "@/components/player-profile-header"
import { PlayerNameHistorySection } from "@/components/player-rank-section"
import { PlayerStatsSection } from "@/components/player-stats-section"
import { PlayerPlaystyleSection } from "@/components/player-playstyle-section"
import { PlayerCharacterStatsSection } from "@/components/player-character-stats-section"
import { PlayerRecentStatsSection } from "@/components/player-recent-stats-section"
import { PlayerMatchHistorySection } from "@/components/player-match-history-section"
import { PlayerNavigation } from "@/components/player-navigation"
import { rankList } from "@/lib/mappings"

// Helper to get rank name
const getRankName = (rankNumber: number): string => {
  const rank = rankList.find((r) => r.number === rankNumber)
  return rank ? rank.title : `알 수 없음 (${rankNumber})`
}

const getCharacterName = (characterId: number): string => {
	const characterMap: { [key: number]: string } = {
    0: "paul", 1: "law", 2: "king", 3: "yoshimitsu", 4: "hwoarang", 5: "xiaoyu", 6: "jin", 7: "bryan", 8: "kazuya", 9: "steve", 10: "jack8", 11: "asuka", 12: "devil-jin", 13: "feng", 14: "lili", 15: "dragunov", 16: "leo", 17: "lars", 18: "alisa", 19: "claudio", 20: "shaheen", 21: "nina", 22: "lee", 23: "kuma", 24: "panda", 28: "zafina", 29: "leroy", 32: "jun", 33: "reina", 34: "azucena", 35: "victor", 36: "raven", 38: "eddy", 39: "lidia", 40: "heihachi", 41: "clive", 42: "anna", 43: "fahkumram",
  }
  return characterMap[characterId] || "Unknown"
}

async function getLatestVersion(): Promise<string> {
  try {
    const res = await fetch("https://api.tk8now.pe.kr/api/v1/latest_version");
    if (!res.ok) {
      return "20500"; // Fallback to a default version
    }
    const data = await res.json();
    return data.latest_version.replace("replay_data_", "");
  } catch (error) {
    return "20500"; // Fallback to a default version
  }
}

interface Player {
  name: string;
  polaris_id: string;
  max_rank: number;
  prowess: number;
  platform: string;
  region_id: number;
  battle_at: string;
  tier: string;
  winRate: string;
  totalGames: number;
  wins: number;
  losses: number;
  mainCharacter: {
    id: number;
    name: string;
  };
  twtglobal: any;
  twtkorea: any;
  play_style: any;
  detailedStats: {
    totalProwess: string;
    winRate: string;
    totalMatches: string;
    wins: string;
    losses: string;
    winStreak: string;
    currentRank: string;
    maxRank: string;
  };
  current_ranks: any[];
  recentMatches: any[];
  nameHistory: any;
}

// This function will now fetch real data
async function getPlayerData(polaris_id: string): Promise<Player | null> {
  const API_BASE_URL = "https://api.tk8now.pe.kr/api/v1"

  const latestVersion = await getLatestVersion();

  const [infoRes, matchesRes, nameHistoryRes, attrsRes] = await Promise.all([
    fetch(`${API_BASE_URL}/player/info/${polaris_id}`),
    fetch(`${API_BASE_URL}/player/match/${polaris_id}?version=${latestVersion}`),
    fetch(`${API_BASE_URL}/player/name_history?q=${polaris_id}`),
    fetch(`${API_BASE_URL}/player/attrs/${polaris_id}`),
  ])

  if (!infoRes.ok) {
    // If the main player info fails, we can't proceed.
    return null
  }

  const infoData = await infoRes.json()
  const matchesData = matchesRes.ok ? await matchesRes.json() : { data: [] }
  const nameHistoryData = nameHistoryRes.ok ? await nameHistoryRes.json() : { data: [] }
  const attrsData = attrsRes.ok ? await attrsRes.json() : { data: { region_id: 0 } };


  // Find the highest rank character to determine the main character and overall stats
  const mainRankInfo = [...(infoData.current_ranks || [])].sort((a, b) => b.current_rank - a.current_rank)[0]

  if (!mainRankInfo) {
    return null // Or handle cases with no rank info
  }

  const totalGames = mainRankInfo.total_games || 0
  const wins = mainRankInfo.win_count || 0
  const winRate = totalGames > 0 ? (wins / totalGames) * 100 : 0

  // Aggregate data into the structure expected by the components
  const player: Player = {
    name: infoData.twtkorea?.name || infoData.twtglobal?.name || polaris_id, // Fallback name
    polaris_id: infoData.pid,
    max_rank: mainRankInfo.current_rank, // Using current highest as max for simplicity
    prowess: mainRankInfo.point || 0,
    platform: "steam", // This info is not in the /info endpoint, so we hardcode or omit
    region_id: attrsData.data?.region_id ?? 0,
    battle_at: new Date(mainRankInfo.latest_at * 1000).toISOString(),
    tier: getRankName(mainRankInfo.current_rank),
    winRate: `${winRate.toFixed(1)}%`,
    totalGames: totalGames,
    wins: wins,
    losses: totalGames - wins,
    mainCharacter: {
      id: mainRankInfo.char_id,
      name: getCharacterName(mainRankInfo.char_id),
    },
    twtglobal: infoData.twtglobal,
    twtkorea: infoData.twtkorea,
    play_style: infoData.play_style,
    detailedStats: {
      totalProwess: (mainRankInfo.point || 0).toLocaleString(),
      winRate: `${winRate.toFixed(1)}%`,
      totalMatches: totalGames.toLocaleString(),
      wins: wins.toLocaleString(),
      losses: (totalGames - wins).toLocaleString(),
      winStreak: "N/A", // This info is not in the API response
      currentRank: getRankName(mainRankInfo.current_rank),
      maxRank: getRankName(mainRankInfo.current_rank), // Simplified
    },
    current_ranks: infoData.current_ranks,
    recentMatches: matchesData.data,
    nameHistory: nameHistoryData,
  }

  return player
}

// The page component is now async
export default function PlayerPage({ params }: { params: { polaris_id: string } }) {
  const [player, setPlayer] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<"전체" | "랭크" | "퀵매">("전체")

  useEffect(() => {
    const loadData = async () => {
      try {
        setIsLoading(true)
        const data = await getPlayerData(params.polaris_id)
        if (data) {
          setPlayer(data)
        } else {
          setError("플레이어 데이터를 불러오는 데 실패했습니다.")
        }
      } catch (e) {
        setError("페이지를 로드하는 중 오류가 발생했습니다.")
        console.error(e)
      } finally {
        setIsLoading(false)
      }
    }
    loadData()
  }, [params.polaris_id])

  if (isLoading) {
    return (
        <div className="min-h-screen bg-background flex items-center justify-center">
            <div className="text-center">
                <h1 className="text-2xl font-bold text-gray-800 mb-4">데이터를 불러오는 중...</h1>
            </div>
        </div>
    )
  }

  if (error || !player) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">{error || "플레이어를 찾을 수 없습니다"}</h1>
          <Link href="/" className="text-blue-600 hover:text-blue-800">
            홈으로 돌아가기
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <PlayerNavigation />

      <div className="py-4 md:py-8">
        <div className="container mx-auto px-4">
          <div className="bg-white shadow-lg overflow-hidden">
            <PlayerProfileHeader player={player} />

            <section className="bg-gray-800 border-b border-gray-700">
              <div className="px-4 md:px-8">
                <nav className="flex space-x-4 md:space-x-8">
                  <button className="py-3 md:py-4 px-2 border-b-2 border-orange-400 text-orange-400 font-semibold text-sm transition-colors">
                    매치 히스토리
                  </button>
                  <button className="py-3 md:py-4 px-2 border-b-2 border-transparent text-gray-300 hover:text-white hover:border-gray-500 font-semibold text-sm transition-colors">
                    캐릭터 통계
                  </button>
                </nav>
              </div>
            </section>

            <section className="p-0">
              <div className="flex flex-col lg:flex-row gap-0">
                <div className="w-full lg:w-96 bg-white border-b lg:border-b-0 lg:border-r border-gray-200">
                  <PlayerCharacterStatsSection player={player} />
                  <PlayerStatsSection player={player} />
                  <div className="hidden lg:block">
                    <PlayerPlaystyleSection play_style={player.play_style} />
                  </div>
                  <PlayerNameHistorySection nameHistory={player.nameHistory} />
                </div>

                <div className="flex-1 bg-white">
                  <div className="border-b border-gray-200">
                    <div className="flex">
                      <button
                        onClick={() => setActiveTab("전체")}
                        className={`px-4 md:px-6 py-3 text-sm font-medium ${
                          activeTab === "전체" ? "bg-orange-500 text-white" : "text-gray-500 hover:text-gray-700"
                        }`}
                      >
                        전체
                      </button>
                      <button
                        onClick={() => setActiveTab("랭크")}
                        className={`px-4 md:px-6 py-3 text-sm font-medium ${
                          activeTab === "랭크" ? "bg-orange-500 text-white" : "text-gray-500 hover:text-gray-700"
                        }`}
                      >
                        랭크
                      </button>
                      <button
                        onClick={() => setActiveTab("퀵매")}
                        className={`px-4 md:px-6 py-3 text-sm font-medium ${
                          activeTab === "퀵매" ? "bg-orange-500 text-white" : "text-gray-500 hover:text-gray-700"
                        }`}
                      >
                        퀵매
                      </button>
                    </div>
                  </div>
                  <PlayerRecentStatsSection pid={params.polaris_id} initialMatches={player.recentMatches} />
                  <PlayerMatchHistorySection player={player} activeTab={activeTab} />
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}

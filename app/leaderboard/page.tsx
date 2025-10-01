"use client"

import type React from "react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Link from "next/link"
import { rankList, regionList, characterList3 } from "@/lib/mappings"
import { useState, useEffect, useMemo } from "react"

// Helper functions


const getRankName = (rankNumber: number): string => {
  const rank = rankList.find((r) => r.number === rankNumber)
  return rank ? rank.title : "알 수 없음"
}

const getRegionName = (regionId: number): string => {
  const region = regionList.find((r) => r.id === regionId)
  return region ? region.name : "미분류"
}

interface Player {
  ranking: number;
  player_name: string;
  polaris_id: string;
  character_id: number;
  rank: number;
  score: number;
  region_id: number;
  platform: string;
}

export default function LeaderboardPage() {
  const [leaderboardData, setLeaderboardData] = useState<Player[]>([])
  const [isLoading, setIsLoading] = useState(true);
  const [filteredData, setFilteredData] = useState<Player[]>([])
  const [currentPage, setCurrentPage] = useState(1)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCharacter, setSelectedCharacter] = useState<string>("all")
  const [selectedRegion, setSelectedRegion] = useState<string>("all")
  const [selectedRegionTab, setSelectedRegionTab] = useState<string>("Global")
  const [characterDistribution, setCharacterDistribution] = useState<any[]>([])
  const [favorites, setFavorites] = useState<string[]>([])

  const itemsPerPage = 25

  useEffect(() => {
    const savedFavorites = localStorage.getItem("tk8now-favorites")
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites))
    }
  }, [])

  // Fetch data on mount
  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        let url = "https://api.tk8now.pe.kr/api/v1/ranking/global";
        if (selectedRegionTab === "Asia") {
          url = "https://api.tk8now.pe.kr/api/v1/ranking/kr";
        }
        const res = await fetch(url);
        if (!res.ok) throw new Error("Failed to fetch ranking data");
        const data = await res.json();

        const detailedItems = await Promise.all(
          data.items.map(async (player: any) => {
            const playerInfoRes = await fetch(`https://api.tk8now.pe.kr/api/v1/player/info/${player.polaris_id}`);
            if (!playerInfoRes.ok) {
              return {
                ...player,
                character_id: -1,
              };
            }
            const playerInfo = await playerInfoRes.json();
            const mainCharacter = playerInfo.current_ranks && playerInfo.current_ranks[0];
            return {
              ...player,
              character_id: mainCharacter ? mainCharacter.char_id : -1,
            };
          })
        );

        const formattedData = detailedItems.map((player: any, index: number) => ({
          ...player,
          ranking: index + 1,
          score: player.power,
          rank: player.max_rank,
          player_name: player.name,
        }));

        setLeaderboardData(formattedData);

        // Calculate character distribution
        const distribution = new Map<number, number>();
        formattedData.forEach((player: any) => {
          if (player.character_id !== -1) {
            distribution.set(player.character_id, (distribution.get(player.character_id) || 0) + 1);
          }
        });
        const totalPlayers = formattedData.length;
        const distArray = Array.from(distribution.entries()).map(([id, count]) => ({
          id,
          name: characterList3.find(c => c.id === id)?.name || 'Unknown',
          count,
          percentage: (count / totalPlayers) * 100,
        })).sort((a, b) => b.count - a.count);
        setCharacterDistribution(distArray);

      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };

    const fetchCharacterRanking = async () => {
      setIsLoading(true);
      try {
        const res = await fetch(`https://api.tk8now.pe.kr/api/v1/ranking/top?chara=${selectedCharacter}&page=${currentPage}&region=${selectedRegion}`);
        if (!res.ok) throw new Error("Failed to fetch character ranking data");
        const data = await res.json();
        const formattedData = data.rows.map((player: any) => ({
          ...player,
          character_id: parseInt(selectedCharacter, 10),
        }));
        setFilteredData(formattedData);
        setLeaderboardData(formattedData);
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    }

    if (selectedCharacter !== "all") {
      fetchCharacterRanking();
    } else {
      fetchData();
    }
  }, [selectedRegionTab, selectedCharacter, currentPage, selectedRegion]);

  // Apply filters whenever data or filter criteria change
  useEffect(() => {
    let filtered = [...leaderboardData]

    if (searchQuery) {
      filtered = filtered.filter((player) => player.player_name.toLowerCase().includes(searchQuery.toLowerCase()))
    }

    if (selectedRegion !== "all") {
      const regionId = Number.parseInt(selectedRegion)
      filtered = filtered.filter((player) => player.region_id === regionId)
    }

    if (searchQuery && favorites.length > 0) {
      const favoriteFiltered = filtered.filter((player) => favorites.includes(player.player_name))
      const nonFavoriteFiltered = filtered.filter((player) => !favorites.includes(player.player_name))
      filtered = [...favoriteFiltered, ...nonFavoriteFiltered]
    }

    setFilteredData(filtered)
    if (selectedCharacter === "all") {
      setCurrentPage(1)
    }

  }, [leaderboardData, searchQuery, selectedRegion, favorites, selectedCharacter])

  const totalPages = Math.ceil(filteredData.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const currentData = filteredData.slice(startIndex, startIndex + itemsPerPage)

  if (isLoading) {
      return <div className="min-h-screen bg-gray-100 flex items-center justify-center"><p>Loading leaderboard...</p></div>
  }

  return (
    <div className="min-h-screen bg-gray-100">
       <div className="py-6">
        <div className="container mx-auto px-4">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">순위표</h1>
          </div>

          {/* Other static sections can be added here if needed */}

          <div className="bg-gradient-to-r from-gray-800 to-gray-900 shadow-lg overflow-hidden mb-6 relative">
            <div className="relative p-4 text-white">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-2xl font-bold mb-2">리더보드 </h2>
                  <p className="text-gray-300 mb-1">글로벌 리더보드 / 캐릭터별 랭킹</p>
                  <p className="text-gray-400 text-sm">최근 업데이트: 실시간</p>
                </div>

                <div className="bg-gray-700 bg-opacity-50 p-3 min-w-96">
                  <div className="text-right mb-2">
                    <span className="text-orange-400 text-lg font-semibold">상위 {characterDistribution.length}명 캐릭터 분포도</span>
                  </div>

                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {characterDistribution.slice(0, 10).map((character, index) => (
                      <div
                        key={character.id}
                        className={`bg-gray-600 bg-opacity-70 p-2 border border-gray-500`}
                      >
                        <div className="flex items-center space-x-3">
                          <div className="relative flex-shrink-0">
                            <img
                              src={`/images/chara/${character.id}.png`}
                              alt={character.name}
                              className="w-10 h-10 object-cover border-2 border-gray-400"
                            />
                            <div className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs px-1.5 py-0.5 font-bold min-w-5 text-center">
                              {index + 1}
                            </div>
                          </div>
                          <div className="flex-1">
                            <div className="text-white text-sm font-medium">{character.name}</div>
                            <div className="text-gray-300 text-xs">
                              {character.count}명 ({character.percentage.toFixed(1)}%)
                            </div>
                          </div>
                          <div className="text-orange-400 text-lg font-bold">{character.percentage.toFixed(1)}%</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white shadow-sm border border-gray-200 overflow-hidden">
              <div className="border-b border-gray-200">
                <div className="flex">
                  {[
                    { name: "전 지역", value: "Global" }, { name: "아시아", value: "Asia" }, { name: "중동", value: "MiddleEast" }, { name: "오세아니아", value: "Oceania" }, { name: "아메리카", value: "America" }, { name: "유럽", value: "Europe" },
                  ].map((region) => (
                    <button
                      key={region.value}
                      onClick={() => setSelectedRegionTab(region.value)}
                      className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                        selectedRegionTab === region.value
                          ? "border-orange-500 text-orange-600 bg-orange-50"
                          : "border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      {region.name}
                    </button>
                  ))}
                  <div className="ml-auto p-3">
                    <Select value={selectedCharacter} onValueChange={setSelectedCharacter}>
                      <SelectTrigger className="w-40 h-8 text-sm border-orange-200 text-orange-600">
                        <SelectValue placeholder="전체 캐릭터" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">전체 캐릭터</SelectItem>
                        {characterList3.map((character) => (
                          <SelectItem key={character.id} value={character.id.toString()}>
                            {character.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-gray-50 border-b border-gray-200">
                <div className="grid grid-cols-12 gap-2 px-6 py-4 text-sm font-semibold">
                  <div className="col-span-1 text-center">랭크</div>
                  <div className="col-span-4">플레이어</div>
                  <div className="col-span-2 text-center">랭크</div>
                  <div className="col-span-2 text-center text-orange-600">SCORE</div>
                  <div className="col-span-2 text-center">지역</div>
                  <div className="col-span-1 text-center">플랫폼</div>
                </div>
              </div>

              <div className="divide-y divide-gray-100">
                {currentData.map((player, index) => (
                  <div
                    key={`${player.player_name}-${player.character_id}-${index}`}
                    className="grid grid-cols-12 gap-2 px-6 py-4 hover:bg-gray-50 transition-colors bg-white"
                  >
                    <div className="col-span-1 flex items-center justify-center">
                      <span
                        className={`font-bold text-lg ${
                          player.ranking === 1
                            ? "text-yellow-600"
                            : player.ranking === 2
                              ? "text-gray-500"
                              : player.ranking === 3
                                ? "text-amber-600"
                                : "text-gray-800"
                        }`}
                      >
                        {player.ranking}
                      </span>
                    </div>

                    <div className="col-span-4 flex items-center space-x-3">
                      <div className="w-10 h-10 overflow-hidden border border-gray-200 flex-shrink-0">
                        <img
                          src={`/images/chara/${player.character_id}.png`}
                          alt={player.player_name}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.currentTarget.src = "/images/chara/99.png"; // Placeholder image
                          }}
                        />
                      </div>
                      <Link
                        href={`/player/${player.polaris_id}`}
                        className="font-semibold text-gray-800 hover:text-blue-600 transition-colors truncate"
                      >
                        {player.player_name}
                      </Link>
                    </div>

                    <div className="col-span-2 flex items-center justify-center">
                      <img
                        src={`/images/ranks/${player.rank}.png`}
                        alt={getRankName(player.rank)}
                        className="w-16 h-11 object-contain"
                      />
                    </div>

                    <div className="col-span-2 flex items-center justify-center">
                      <span className="font-semibold text-orange-600 text-lg">{player.score?.toLocaleString() ?? 0}</span>
                    </div>

                    <div className="col-span-2 flex items-center justify-center">
                      <span className="text-sm text-gray-600 text-center">{getRegionName(player.region_id)}</span>
                    </div>

                    <div className="col-span-1 flex items-center justify-center">
                      <span className="text-xs text-gray-600 text-center">{player.platform}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-600">
                    {startIndex + 1}-{Math.min(startIndex + itemsPerPage, filteredData.length)} / {filteredData.length}
                    명
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                      disabled={currentPage === 1}
                      className="bg-white border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                    >
                      이전
                    </Button>
                    <span className="text-sm text-gray-600">
                      {currentPage} / {totalPages}
                    </span>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                      disabled={currentPage === totalPages}
                      className="bg-white border-gray-300 text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                    >
                      다음
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

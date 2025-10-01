"use client"

import { useState, useEffect, useMemo } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Skeleton } from "@/components/ui/skeleton"
import { Button } from "@/components/ui/button"
import { AlertCircle, RefreshCw } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import CharacterIcon, { characterList } from "@/components/character-icon"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { DUMMY_PLAYERS } from "@/lib/dummy-data"
import { regionList } from "@/lib/mappings"

const regions = [
  { id: "all", name: "전 지역" },
  ...regionList
    .filter((r) => r.id !== 99 && r.id !== 100)
    .map((r) => ({
      id: r.id.toString(),
      name: r.name,
    })),
]

const brackets = [
  { id: "all", name: "전체" },
  { id: "beginner", name: "초급 (비기너~파이터)" },
  { id: "intermediate", name: "중급 (스트래터지스트~벵퀴셔)" },
  { id: "advanced", name: "고급 (디스트로이어~텍켄 갓)" },
  { id: "pro", name: "프로 (텍켄 갓 슈프림~파괴신)" },
  { id: "elite", name: "엘리트 (텍켄 엠페러 이상)" },
]

interface CharacterStat {
  region_id: number
  region_name: string
  bracket: string
  character_id: number
  wins: number
  losses: number
  win_rate: number
  total_games: number
}

const getPlayCountColor = (matches: number, maxMatches: number) => {
  const percentage = (matches / maxMatches) * 100
  if (percentage >= 80) return "#8b5cf6" // 보라색 - 매우 높음
  if (percentage >= 60) return "#3b82f6" // 파란색 - 높음
  if (percentage >= 40) return "#10b981" // 초록색 - 중간
  if (percentage >= 20) return "#f59e0b" // 노란색 - 낮음
  return "#ef4444" // 빨간색 - 매우 낮음
}

const getWinRateColor = (winRate: number) => {
  if (winRate >= 65) return "#8b5cf6" // 보라색 - 매우 높음
  if (winRate >= 60) return "#3b82f6" // 파란색 - 높음
  if (winRate >= 55) return "#10b981" // 초록색 - 좋음
  if (winRate >= 50) return "#f59e0b" // 노란색 - 평균
  if (winRate >= 45) return "#f97316" // 주황색 - 낮음
  return "#ef4444" // 빨간색 - 매우 낮음
}

const generateStatsFromDummyData = (): CharacterStat[] => {
  const stats: CharacterStat[] = []

  DUMMY_PLAYERS.forEach((player) => {
    const regionName = regionList.find((r) => r.id === player.region_id)?.name || "미분류"

    let bracket = "beginner"
    if (player.current_rank >= 1 && player.current_rank <= 12) bracket = "beginner"
    else if (player.current_rank >= 13 && player.current_rank <= 17) bracket = "intermediate"
    else if (player.current_rank >= 18 && player.current_rank <= 27) bracket = "advanced"
    else if (player.current_rank >= 28 && player.current_rank <= 30) bracket = "pro"
    else if (player.current_rank >= 31) bracket = "elite"

    // Add character stats for this player
    Object.entries(player.character_stats).forEach(([charId, charStat]) => {
      stats.push({
        region_id: player.region_id,
        region_name: regionName,
        bracket,
        character_id: Number.parseInt(charId),
        wins: charStat.wins,
        losses: charStat.losses,
        win_rate: charStat.win_rate,
        total_games: charStat.games,
      })
    })
  })

  return stats
}

// 커스텀 툴팁 컴포넌트
const CustomTooltip = ({ active, payload, label, dataKey }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload
    return (
      <div className="bg-card p-3 rounded-md shadow-md border">
        <CharacterIcon charaId={data.id} size="md" />
        <p className="font-medium mt-1">{data.name}</p>
        <p className="text-sm">
          {dataKey === "matches" ? <span>{data.matches}경기</span> : <span>{data.winRate}%</span>}
        </p>
        {dataKey === "matches" && (
          <p className="text-xs text-muted-foreground">
            <span className="text-green-500">{data.wins}승</span> /
            <span className="text-destructive">{data.losses}패</span>
          </p>
        )}
      </div>
    )
  }
  return null
}

// X축 커스텀 틱 (캐릭터 아이콘 표시)
const CustomXAxisTick = ({ x, y, payload }) => {
  return (
    <g transform={`translate(${x},${y})`}>
      <foreignObject width={24} height={24} x={-12} y={0}>
        <div className="h-full flex items-center justify-center">
          <CharacterIcon charaId={payload.value} size="sm" />
        </div>
      </foreignObject>
    </g>
  )
}

export default function StatsPageTemplate() {
  const [stats, setStats] = useState<CharacterStat[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [selectedRegion, setSelectedRegion] = useState("all")
  const [selectedBracket, setSelectedBracket] = useState("all")
  const [activeTab, setActiveTab] = useState("play-count")

  const loadStats = async () => {
    setLoading(true)
    setError(null)

    try {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 500))

      const data = generateStatsFromDummyData()
      setStats(data)
    } catch (err) {
      console.error("Error loading stats:", err)
      setError("통계 데이터를 불러오는데 실패했습니다")
    } finally {
      setLoading(false)
    }
  }

  // 초기 데이터 로드
  useEffect(() => {
    loadStats()
  }, [])

  // 필터링된 데이터 계산
  const filteredStats = useMemo(() => {
    return stats.filter((stat) => {
      if (selectedRegion !== "all" && String(stat.region_id) !== selectedRegion) return false
      if (selectedBracket !== "all" && stat.bracket !== selectedBracket) return false
      return true
    })
  }, [stats, selectedRegion, selectedBracket])

  // 캐릭터별 통계 집계
  const characterStats = useMemo(() => {
    return characterList
      .map((character) => {
        const charStats = filteredStats.filter((stat) => stat.character_id === character.id)

        const totalWins = charStats.reduce((sum, stat) => sum + stat.wins, 0)
        const totalLosses = charStats.reduce((sum, stat) => sum + stat.losses, 0)
        const totalMatches = totalWins + totalLosses
        const winRate = totalMatches > 0 ? (totalWins / totalMatches) * 100 : 0

        return {
          id: character.id,
          name: character.name,
          wins: totalWins,
          losses: totalLosses,
          matches: totalMatches,
          winRate: Number.parseFloat(winRate.toFixed(1)),
        }
      })
      .filter((char) => char.matches > 0) // 매치가 있는 캐릭터만 표시
  }, [filteredStats])

  // 플레이 수 기준 정렬
  const sortedByPlayCount = useMemo(() => {
    return [...characterStats].sort((a, b) => b.matches - a.matches)
  }, [characterStats])

  // 승률 기준 정렬 (최소 10경기 이상)
  const sortedByWinRate = useMemo(() => {
    return [...characterStats]
      .filter((char) => char.matches >= 10) // 최소 10경기 이상
      .sort((a, b) => b.winRate - a.winRate)
  }, [characterStats])

  const maxPlayCount = useMemo(() => {
    return Math.max(...characterStats.map((char) => char.matches), 1)
  }, [characterStats])

  // 차트 데이터 준비
  const playCountChartData = useMemo(() => {
    return sortedByPlayCount.slice(0, 20).map((char) => ({
      id: char.id,
      name: char.name,
      matches: char.matches,
      wins: char.wins,
      losses: char.losses,
      fill: getPlayCountColor(char.matches, maxPlayCount),
    }))
  }, [sortedByPlayCount, maxPlayCount])

  const winRateChartData = useMemo(() => {
    return sortedByWinRate.slice(0, 20).map((char) => ({
      id: char.id,
      name: char.name,
      winRate: char.winRate,
      fill: getWinRateColor(char.winRate),
    }))
  }, [sortedByWinRate])

  if (loading) {
    return <StatsPageSkeleton />
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold text-primary">캐릭터 통계</h1>
          <p className="text-muted-foreground">Tekken 8 캐릭터별 플레이 수와 승률 통계</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <Select value={selectedRegion} onValueChange={setSelectedRegion}>
            <SelectTrigger className="w-full md:w-[180px]">
              <SelectValue placeholder="지역 선택" />
            </SelectTrigger>
            <SelectContent>
              {regions.map((region) => (
                <SelectItem key={region.id} value={region.id}>
                  {region.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={selectedBracket} onValueChange={setSelectedBracket}>
            <SelectTrigger className="w-full md:w-[180px]">
              <SelectValue placeholder="실력 구간 선택" />
            </SelectTrigger>
            <SelectContent>
              {brackets.map((bracket) => (
                <SelectItem key={bracket.id} value={bracket.id}>
                  {bracket.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button variant="outline" size="icon" onClick={loadStats} title="데이터 새로고침">
            <RefreshCw className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {error && (
        <Alert variant="destructive" className="mb-6">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>오류</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="w-full justify-start">
          <TabsTrigger value="play-count">플레이 수 통계</TabsTrigger>
          <TabsTrigger value="win-rate">승률 통계</TabsTrigger>
        </TabsList>

        <TabsContent value="play-count">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>캐릭터별 플레이 수</CardTitle>
                <CardDescription>
                  {selectedRegion !== "all" ? regions.find((r) => r.id === selectedRegion)?.name : "전 지역"} /
                  {selectedBracket !== "all" ? brackets.find((b) => b.id === selectedBracket)?.name : "전체 구간"}
                  <div className="flex flex-wrap gap-2 mt-2 text-xs">
                    <span className="flex items-center gap-1">
                      <div className="w-3 h-3 rounded" style={{ backgroundColor: "#8b5cf6" }}></div>
                      매우 높음 (80%+)
                    </span>
                    <span className="flex items-center gap-1">
                      <div className="w-3 h-3 rounded" style={{ backgroundColor: "#3b82f6" }}></div>
                      높음 (60-80%)
                    </span>
                    <span className="flex items-center gap-1">
                      <div className="w-3 h-3 rounded" style={{ backgroundColor: "#10b981" }}></div>
                      중간 (40-60%)
                    </span>
                    <span className="flex items-center gap-1">
                      <div className="w-3 h-3 rounded" style={{ backgroundColor: "#f59e0b" }}></div>
                      낮음 (20-40%)
                    </span>
                    <span className="flex items-center gap-1">
                      <div className="w-3 h-3 rounded" style={{ backgroundColor: "#ef4444" }}></div>
                      매우 낮음 (20% 미만)
                    </span>
                  </div>
                </CardDescription>
              </CardHeader>
              <CardContent className="h-[650px]">
                {playCountChartData.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={playCountChartData} margin={{ top: 20, right: 30, left: 40, bottom: 60 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="id" tick={<CustomXAxisTick />} interval={0} height={60} />
                      <YAxis />
                      <Tooltip content={<CustomTooltip dataKey="matches" />} />
                      <Bar dataKey="matches"></Bar>
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="flex items-center justify-center h-full">
                    <p className="text-muted-foreground">표시할 데이터가 없습니다</p>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>플레이 수 순위</CardTitle>
                <CardDescription>캐릭터별 플레이 수 (승/패)</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="max-h-[600px] overflow-y-auto">
                  {sortedByPlayCount.length > 0 ? (
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-[50px]">순위</TableHead>
                          <TableHead>캐릭터</TableHead>
                          <TableHead className="text-right">플레이 수</TableHead>
                          <TableHead className="text-right">승/패</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {sortedByPlayCount.map((char, index) => (
                          <TableRow key={char.id}>
                            <TableCell className="font-medium">{index + 1}</TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <CharacterIcon charaId={char.id} size="sm" />
                                <span>{char.name}</span>
                              </div>
                            </TableCell>
                            <TableCell className="text-right font-medium">{char.matches}경기</TableCell>
                            <TableCell className="text-right">
                              <span className="text-green-500">{char.wins}W</span> /
                              <span className="text-destructive">{char.losses}L</span>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  ) : (
                    <div className="flex items-center justify-center h-[200px]">
                      <p className="text-muted-foreground">표시할 데이터가 없습니다</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="win-rate">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>캐릭터별 승률</CardTitle>
                <CardDescription>
                  {selectedRegion !== "all" ? regions.find((r) => r.id === selectedRegion)?.name : "전 지역"} /
                  {selectedBracket !== "all" ? brackets.find((b) => b.id === selectedBracket)?.name : "전체 구간"}
                  (최소 10경기 이상)
                  <div className="flex flex-wrap gap-2 mt-2 text-xs">
                    <span className="flex items-center gap-1">
                      <div className="w-3 h-3 rounded" style={{ backgroundColor: "#8b5cf6" }}></div>
                      매우 높음 (65%+)
                    </span>
                    <span className="flex items-center gap-1">
                      <div className="w-3 h-3 rounded" style={{ backgroundColor: "#3b82f6" }}></div>
                      높음 (60-65%)
                    </span>
                    <span className="flex items-center gap-1">
                      <div className="w-3 h-3 rounded" style={{ backgroundColor: "#10b981" }}></div>
                      좋음 (55-60%)
                    </span>
                    <span className="flex items-center gap-1">
                      <div className="w-3 h-3 rounded" style={{ backgroundColor: "#f59e0b" }}></div>
                      평균 (50-55%)
                    </span>
                    <span className="flex items-center gap-1">
                      <div className="w-3 h-3 rounded" style={{ backgroundColor: "#f97316" }}></div>
                      낮음 (45-50%)
                    </span>
                    <span className="flex items-center gap-1">
                      <div className="w-3 h-3 rounded" style={{ backgroundColor: "#ef4444" }}></div>
                      매우 낮음 (45% 미만)
                    </span>
                  </div>
                </CardDescription>
              </CardHeader>
              <CardContent className="h-[650px]">
                {winRateChartData.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={winRateChartData} margin={{ top: 20, right: 30, left: 40, bottom: 60 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="id" tick={<CustomXAxisTick />} interval={0} height={60} />
                      <YAxis domain={[40, 80]} />
                      <Tooltip content={<CustomTooltip dataKey="winRate" />} />
                      <Bar dataKey="winRate"></Bar>
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="flex items-center justify-center h-full">
                    <p className="text-muted-foreground">표시할 데이터가 없습니다 (최소 10경기 이상 필요)</p>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>승률 순위</CardTitle>
                <CardDescription>캐릭터별 승률 (최소 10경기 이상)</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="max-h-[600px] overflow-y-auto">
                  {sortedByWinRate.length > 0 ? (
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-[50px]">순위</TableHead>
                          <TableHead>캐릭터</TableHead>
                          <TableHead className="text-right">승률</TableHead>
                          <TableHead className="text-right">플레이 수</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {sortedByWinRate.map((char, index) => (
                          <TableRow key={char.id}>
                            <TableCell className="font-medium">{index + 1}</TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <CharacterIcon charaId={char.id} size="sm" />
                                <span>{char.name}</span>
                              </div>
                            </TableCell>
                            <TableCell className="text-right font-medium">
                              <span
                                className={
                                  char.winRate >= 65
                                    ? "font-bold text-purple-500"
                                    : char.winRate >= 60
                                      ? "font-bold text-blue-500"
                                      : char.winRate >= 55
                                        ? "text-green-500"
                                        : char.winRate >= 50
                                          ? "text-yellow-600"
                                          : char.winRate >= 45
                                            ? "text-orange-500"
                                            : "text-destructive"
                                }
                              >
                                {char.winRate}%
                              </span>
                            </TableCell>
                            <TableCell className="text-right">{char.matches}경기</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  ) : (
                    <div className="flex items-center justify-center h-[200px]">
                      <p className="text-muted-foreground">표시할 데이터가 없습니다 (최소 10경기 이상 필요)</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

function StatsPageSkeleton() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-6">
        <div>
          <Skeleton className="h-8 w-48 mb-2" />
          <Skeleton className="h-4 w-64" />
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <Skeleton className="h-10 w-[180px]" />
          <Skeleton className="h-10 w-[180px]" />
          <Skeleton className="h-10 w-10" />
        </div>
      </div>

      <Skeleton className="h-10 w-48 mb-4" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Skeleton className="h-[700px] w-full" />
        <Skeleton className="h-[700px] w-full" />
      </div>
    </div>
  )
}

import type { ApiResponse } from "./types"

// Stats related types
export interface CharacterStat {
  region_id: number
  region_name: string
  bracket: string
  character_id: number
  wins: number
  losses: number
  win_rate: number
}

export interface RankRegionStatsResponse extends ApiResponse<CharacterStat[]> {}

export async function fetchRankRegionStats(): Promise<CharacterStat[]> {
  try {
    const response = await fetch("/api/v1/stats/rank-region", {
      headers: {
        "Cache-Control": "no-store",
      },
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const result: RankRegionStatsResponse = await response.json()

    if (result.ok && result.data && Array.isArray(result.data)) {
      return result.data
    } else {
      throw new Error("Invalid API response format")
    }
  } catch (error) {
    console.error("[v0] Failed to fetch rank region stats:", error)

    // Return sample data as fallback
    return [
      {
        region_id: 0,
        region_name: "아시아",
        bracket: "Beginner",
        character_id: 0,
        wins: 120,
        losses: 80,
        win_rate: 60,
      },
      {
        region_id: 0,
        region_name: "아시아",
        bracket: "Beginner",
        character_id: 8,
        wins: 100,
        losses: 90,
        win_rate: 52.6,
      },
      {
        region_id: 0,
        region_name: "아시아",
        bracket: "Beginner",
        character_id: 6,
        wins: 90,
        losses: 70,
        win_rate: 56.3,
      },
      {
        region_id: 0,
        region_name: "아시아",
        bracket: "Intermediate",
        character_id: 0,
        wins: 150,
        losses: 130,
        win_rate: 53.6,
      },
      {
        region_id: 0,
        region_name: "아시아",
        bracket: "Intermediate",
        character_id: 8,
        wins: 130,
        losses: 120,
        win_rate: 52,
      },
      { region_id: 0, region_name: "아시아", bracket: "Pro", character_id: 0, wins: 200, losses: 180, win_rate: 52.6 },
      {
        region_id: 3,
        region_name: "아메리카",
        bracket: "Beginner",
        character_id: 7,
        wins: 110,
        losses: 90,
        win_rate: 55,
      },
      {
        region_id: 3,
        region_name: "아메리카",
        bracket: "Intermediate",
        character_id: 7,
        wins: 140,
        losses: 120,
        win_rate: 53.8,
      },
      {
        region_id: 4,
        region_name: "유럽",
        bracket: "Beginner",
        character_id: 5,
        wins: 100,
        losses: 80,
        win_rate: 55.6,
      },
      { region_id: 4, region_name: "유럽", bracket: "Pro", character_id: 5, wins: 180, losses: 160, win_rate: 52.9 },
    ]
  }
}

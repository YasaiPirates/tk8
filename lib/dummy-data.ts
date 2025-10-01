import { characterList3 } from "./mappings.js"

export interface DummyPlayer {
  // Basic player info from /api/v1/player/info/{pid}
  polaris_id: string
  name: string
  tekken_id: string
  platform: "steam" | "psn" | "xbox"
  platform_id: string
  region_id: number
  lang: string
  power: number
  max_rank: number
  battle_at: number

  // Extended player details
  current_rank: number
  wins: number
  losses: number
  total_games: number
  win_rate: number

  ban_info?: {
    is_banned: boolean
    ban_reason: string
    banned_at: number
  }

  // Playstyle data (pentagon stats)
  playstyle: {
    offense: number
    defense: number
    movement: number
    punishment: number
    adaptation: number
  }

  // Character usage stats
  character_stats: {
    [character: number]: {
      games: number
      wins: number
      losses: number
      win_rate: number
    }
  }

  // Recent performance
  recent_streak: number
  recent_win_rate: number
  power_change: number
  avg_rounds: number
}

export interface DummyMatch {
  battle_at: number
  battle_type: number // 0: Rank, 1: Quick, 2: Room
  winner: number // 0 or 1
  rounds: number
  players: {
    polaris_id: string
    name: string
    character_id: number
    power: number
    rank: number
    rounds_won: number
  }[]
}

export const TEKKEN_CHARACTERS = characterList3.reduce(
  (acc, char) => {
    acc[char.id] = char.name
    return acc
  },
  {} as { [key: number]: string },
)

export const DUMMY_PLAYERS: DummyPlayer[] = [
  {
    polaris_id: "4tABHny8DeGr",
    name: "cebra",
    tekken_id: "240901120000001",
    platform: "steam",
    platform_id: "76561198000000001",
    region_id: 0, // Korea
    lang: "ko",
    power: 285420,
    max_rank: 30, // Updated from 29 to match highest character rank
    current_rank: 30, // Updated from 28 to match highest character rank (자피나)
    battle_at: 1726876800,
    wins: 1247,
    losses: 523,
    total_games: 1770,
    win_rate: 70.5,
    recent_streak: 8,
    recent_win_rate: 75.2,
    power_change: 1250,
    avg_rounds: 2.3,
    ban_info: {
      is_banned: true,
      ban_reason: "지역위장 (VPN 사용으로 한국 서버 접속)",
      banned_at: 1757329008,
    },
    playstyle: {
      offense: 85,
      defense: 72,
      movement: 90,
      punishment: 88,
      adaptation: 79,
    },
    character_stats: {
      6: { games: 890, wins: 645, losses: 245, win_rate: 72.5 }, // 진
      8: { games: 456, wins: 298, losses: 158, win_rate: 65.4 }, // 카즈야
      12: { games: 324, wins: 234, losses: 90, win_rate: 72.2 }, // 데빌 진
      0: { games: 100, wins: 70, losses: 30, win_rate: 70.0 }, // 폴
      30: { games: 100, wins: 70, losses: 30, win_rate: 70.0 }, // 자피나
    },
  },
  {
    polaris_id: "5uBCIoz9EfHs",
    name: "TekkenMaster",
    tekken_id: "240901120000002",
    platform: "psn",
    platform_id: "tekkenmaster_02",
    region_id: 0, // Korea
    lang: "ja",
    power: 278950,
    max_rank: 28, // 텍켄 갓 슈프림
    current_rank: 27, // 텍켄 갓
    battle_at: 1726870200,
    wins: 1156,
    losses: 634,
    total_games: 1790,
    win_rate: 64.6,
    recent_streak: -3,
    recent_win_rate: 58.7,
    power_change: -890,
    avg_rounds: 2.7,
    playstyle: {
      offense: 78,
      defense: 92,
      movement: 85,
      punishment: 81,
      adaptation: 87,
    },
    character_stats: {
      11: { games: 723, wins: 456, losses: 267, win_rate: 63.1 }, // 아스카
      5: { games: 567, wins: 378, losses: 189, win_rate: 66.7 }, // 샤오유
      14: { games: 345, wins: 201, losses: 144, win_rate: 58.3 }, // 리리
      21: { games: 155, wins: 121, losses: 34, win_rate: 78.1 }, // 니나
    },
  },
  {
    polaris_id: "6vCDJpa0FgIt",
    name: "DragonFist",
    tekken_id: "240901120000003",
    platform: "steam",
    platform_id: "76561198000000003",
    region_id: 3, // America
    lang: "en",
    power: 272340,
    max_rank: 27, // 텍켄 갓
    current_rank: 26, // 텍켄 엠퍼러
    battle_at: 1726863600,
    wins: 1089,
    losses: 701,
    total_games: 1790,
    win_rate: 60.8,
    recent_streak: 12,
    recent_win_rate: 82.4,
    power_change: 2150,
    avg_rounds: 2.1,
    playstyle: {
      offense: 95,
      defense: 65,
      movement: 77,
      punishment: 92,
      adaptation: 73,
    },
    character_stats: {
      7: { games: 634, wins: 401, losses: 233, win_rate: 63.2 }, // 브라이언
      9: { games: 445, wins: 267, losses: 178, win_rate: 60.0 }, // 스티브
      0: { games: 389, wins: 245, losses: 144, win_rate: 63.0 }, // 폴
      2: { games: 322, wins: 176, losses: 146, win_rate: 54.7 }, // 킹
    },
  },
  {
    polaris_id: "7wDEKqb1GhJu",
    name: "SamuraiStrike",
    tekken_id: "240901120000004",
    platform: "xbox",
    platform_id: "SamuraiStrike004",
    region_id: 4, // Europe
    lang: "en",
    power: 269780,
    max_rank: 26, // 텍켄 엠퍼러
    current_rank: 25, // 텍켄 킹
    battle_at: 1726857000,
    wins: 967,
    losses: 823,
    total_games: 1790,
    win_rate: 54.0,
    recent_streak: 5,
    recent_win_rate: 67.3,
    power_change: 780,
    avg_rounds: 2.8,
    playstyle: {
      offense: 82,
      defense: 88,
      movement: 79,
      punishment: 85,
      adaptation: 91,
    },
    character_stats: {
      15: { games: 567, wins: 312, losses: 255, win_rate: 55.0 }, // 드라구노프
      36: { games: 445, wins: 234, losses: 211, win_rate: 52.6 }, // 레이븐
      17: { games: 389, wins: 201, losses: 188, win_rate: 51.7 }, // 라스
      16: { games: 389, wins: 220, losses: 169, win_rate: 56.6 }, // 레오
    },
  },
  {
    polaris_id: "8xEFLrc2HiKv",
    name: "IronFist김",
    tekken_id: "240901120000005",
    platform: "steam",
    platform_id: "76561198000000005",
    region_id: 0, // Korea
    lang: "ko",
    power: 264120,
    max_rank: 25, // 텍켄 킹
    current_rank: 24, // 부신
    battle_at: 1726850400,
    wins: 834,
    losses: 956,
    total_games: 1790,
    win_rate: 46.6,
    recent_streak: -7,
    recent_win_rate: 41.2,
    power_change: -1340,
    avg_rounds: 3.1,
    playstyle: {
      offense: 73,
      defense: 79,
      movement: 94,
      punishment: 76,
      adaptation: 82,
    },
    character_stats: {
      4: { games: 623, wins: 267, losses: 356, win_rate: 42.9 }, // 화랑
      1: { games: 445, wins: 201, losses: 244, win_rate: 45.2 }, // 로우
      13: { games: 389, wins: 189, losses: 200, win_rate: 48.6 }, // 펭
      3: { games: 333, wins: 177, losses: 156, win_rate: 53.2 }, // 요시미츠
    },
  },
]

// Generate match history between all players (15 matches each = 75 total per player)
export const generateMatchHistory = (playerId: string): DummyMatch[] => {
  const matches: DummyMatch[] = []
  const player = DUMMY_PLAYERS.find((p) => p.polaris_id === playerId)
  if (!player) return []

  const otherPlayers = DUMMY_PLAYERS.filter((p) => p.polaris_id !== playerId)
  const battleTypes = [0, 1, 2] // Rank, Quick, Room
  const characters = Object.keys(TEKKEN_CHARACTERS).map(Number)

  const currentTime = Date.now() / 1000

  // Generate 15 matches against each other player
  otherPlayers.forEach((opponent) => {
    for (let i = 0; i < 15; i++) {
      const battleType = battleTypes[Math.floor(Math.random() * battleTypes.length)]
      const playerChar = characters[Math.floor(Math.random() * characters.length)]
      const opponentChar = characters[Math.floor(Math.random() * characters.length)]

      // Determine winner based on player win rates
      const playerWinChance = player.win_rate / 100
      const opponentWinChance = opponent.win_rate / 100
      const totalChance = playerWinChance + opponentWinChance
      const normalizedPlayerChance = playerWinChance / totalChance

      const playerWins = Math.random() < normalizedPlayerChance
      const winner = playerWins ? 0 : 1

      // Generate round counts (best of 5)
      const playerRounds = playerWins ? 3 : Math.floor(Math.random() * 3)
      const opponentRounds = playerWins ? Math.floor(Math.random() * 3) : 3
      const totalRounds = playerRounds + opponentRounds

      matches.push({
        battle_at: Math.floor(currentTime - i * 3600 - Math.random() * 1800), // Spread over time
        battle_type: battleType,
        winner,
        rounds: totalRounds,
        players: [
          {
            polaris_id: player.polaris_id,
            name: player.name,
            character_id: playerChar,
            power: player.power + Math.floor(Math.random() * 2000) - 1000,
            rank: player.current_rank,
            rounds_won: playerRounds,
          },
          {
            polaris_id: opponent.polaris_id,
            name: opponent.name,
            character_id: opponentChar,
            power: opponent.power + Math.floor(Math.random() * 2000) - 1000,
            rank: opponent.current_rank,
            rounds_won: opponentRounds,
          },
        ],
      })
    }
  })

  // Sort by battle_at descending (most recent first)
  return matches.sort((a, b) => b.battle_at - a.battle_at)
}

// Helper function to get player by ID
export const getDummyPlayer = (playerId: string): DummyPlayer | undefined => {
  return DUMMY_PLAYERS.find((p) => p.polaris_id === playerId)
}

// Helper function to get all player IDs
export const getAllPlayerIds = (): string[] => {
  return DUMMY_PLAYERS.map((p) => p.polaris_id)
}

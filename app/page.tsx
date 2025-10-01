import { Button } from "@/components/ui/button"
import Link from "next/link"
import { rankList, characterList3 } from "@/lib/mappings"
import { PlayerSearchDropdown } from "@/components/player-search-dropdown"

import { CharacterImage } from "@/components/character-image";

// These helper functions can be moved to a separate utility file if needed
const getRankName = (rankNumber: number): string => {
  const rank = rankList.find((r) => r.number === rankNumber)
  return rank ? rank.title : "알 수 없음"
}

const getRegionName = (regionId: number): string => {
  switch (regionId) {
    case 0: return "KR";
    case 1: return "JP";
    case 3: return "US";
    case 4: return "EU";
    default: return "US";
  }
}

interface Player {
  ranking: number;
  name: string;
  polaris_id: string;
  character_id: number;
  rank: number;
  score: number;
  region_id: number;
  platform: string;
  winRate: string;
}

async function getLeaderboardData(): Promise<Player[]> {
  try {
    const res = await fetch("https://api.tk8now.pe.kr/api/v1/ranking/global");
    if (!res.ok) {
      console.error("Failed to fetch leaderboard data");
      return [];
    }
    const data = await res.json();
    if (!data.items) {
      return [];
    }

    const top10 = data.items.slice(0, 10);

    const detailedTop10 = await Promise.all(
      top10.map(async (player: any) => {
        const playerInfoRes = await fetch(`https://api.tk8now.pe.kr/api/v1/player/info/${player.polaris_id}`);
        if (!playerInfoRes.ok) {
          return {
            ...player,
            character_id: -1, // Default if info fetch fails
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

    return detailedTop10.map((player: any, index: number) => ({
      ranking: index + 1,
      name: player.name,
      polaris_id: player.polaris_id,
      rank: player.max_rank,
      score: player.power,
      region_id: player.region_id,
      platform: player.platform || "PC",
      character_id: player.character_id,
    }));
  } catch (error) {
    console.error("Error fetching leaderboard data:", error);
    return [];
  }
}

export default async function HomePage() {
  const leaderboardData = await getLeaderboardData();

  return (
    <div className="min-h-screen bg-gray-50">
      <section
        className="relative py-20 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(0, 0, 0, 0.8) 0%, rgba(0, 0, 0, 0.3) 15%, rgba(0, 0, 0, 0.1) 30%, rgba(0, 0, 0, 0.1) 70%, rgba(0, 0, 0, 0.3) 85%, rgba(0, 0, 0, 0.8) 100%), linear-gradient(180deg, rgba(15, 23, 42, 0.1) 0%, rgba(15, 23, 42, 0.3) 30%, rgba(15, 23, 42, 0.6) 70%, rgba(15, 23, 42, 0.8) 100%), url('/images/tekken-8-jin-vs-kazuya.avif')`,
        }}
      >
        <div className="relative container mx-auto px-4 text-center">
          <h1 className="text-7xl font-black text-white mb-8 tracking-wider drop-shadow-2xl">TK8NOW</h1>

          <div className="max-w-2xl mx-auto mb-6">
            <PlayerSearchDropdown variant="hero" placeholder="철권 8 플레이어를 검색하세요" className="w-full" />
          </div>

          <p className="text-gray-200 text-lg font-medium drop-shadow-lg">
            철권 8 플레이어의 전적과 랭킹 정보를 확인하세요
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="bg-white shadow-lg overflow-hidden">
            <div className="bg-gray-800 text-white px-8 py-6">
              <h2 className="text-2xl font-bold">글로벌 TOP 10</h2>
              <p className="text-gray-300 text-sm mt-1">{"\n"}</p>
            </div>

            <div className="bg-gray-700 text-white">
              <div className="grid grid-cols-12 gap-4 px-8 py-4 text-sm font-semibold">
                <div className="col-span-1">순위</div>
                <div className="col-span-1">지역</div>
                <div className="col-span-3">플레이어</div>
                <div className="col-span-2">랭크</div>
                <div className="col-span-2 text-orange-400">SCORE</div>
                <div className="col-span-2">승률</div>
                <div className="col-span-1">플랫폼</div>
              </div>
            </div>

            <div className="divide-y divide-gray-200">
              {leaderboardData.slice(0, 10).map((player: any, index: number) => (
                  <div key={index} className="grid grid-cols-12 gap-4 px-8 py-6 hover:bg-gray-50 transition-colors">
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

                    <div className="col-span-1 flex items-center justify-center">
                      <span className="text-sm font-semibold text-gray-700 bg-gray-100 px-2 py-1 rounded text-xs">
                        {getRegionName(player.region_id)}
                      </span>
                    </div>

                    <div className="col-span-3 flex items-center space-x-3">
                      <div className="w-12 h-12 overflow-hidden border border-gray-200 flex-shrink-0">
                        <CharacterImage
                          characterId={player.character_id}
                          alt={player.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <Link
                        href={`/player/${player.polaris_id}`}
                        className="font-semibold text-gray-800 hover:text-blue-600 transition-colors cursor-pointer"
                      >
                        {player.name}
                      </Link>
                    </div>

                    <div className="col-span-2 flex items-center justify-center">
                      <div className="flex items-center justify-center">
                        <img
                          src={`/images/ranks/${player.rank}.png`}
                          alt={getRankName(player.rank)}
                          className="w-16 h-11 object-contain"
                        />
                      </div>
                    </div>

                    <div className="col-span-2 flex items-center justify-center">
                      <span className="font-semibold text-orange-600 text-lg">{player.score?.toLocaleString() ?? 0}</span>
                    </div>

                    <div className="col-span-2 flex items-center justify-center">
                      <span
                        className={`text-sm font-medium text-gray-500`}
                      >
                        N/A
                      </span>
                    </div>

                    <div className="col-span-1 flex items-center justify-center">
                      <span className="text-sm text-gray-700 font-medium bg-gray-100 px-2 py-1 rounded text-xs">
                        {player.platform}
                      </span>
                    </div>
                  </div>
                ))}
            </div>

            <div className="text-center py-8 bg-gray-50">
              <Link href="/leaderboard">
                <Button
                  variant="outline"
                  className="text-gray-600 border-gray-400 hover:bg-gray-100 bg-white font-medium px-8 py-3 rounded-lg shadow-sm"
                >
                  + 더 보기
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

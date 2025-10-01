"use client"

import { regionList } from "@/lib/mappings"
import StatsPentagon from "@/components/stats-pentagon"
import { useState, useEffect } from "react"

interface PlayerProfileHeaderProps {
  player: {
    name: string
    polaris_id: string
    max_rank: number
    prowess: number
    platform: string
    region_id: number
    tier: string
    mainCharacter: { id: number; name: string }
    twtglobal?: { point: number }
    twtkorea?: { point: number }
    playstyle?: Partial<{ attack: number; defense: number; mental: number; charm: number; technique: number }>
    ban_info?: {
      is_banned: boolean
      ban_reason: string
      banned_at: number
    }
    winRate: string
    totalGames: number
  }
  backgroundUrl?: string
  rankScale?: number
  rankOffsetX?: number
  rankOffsetY?: number
  charScale?: number
  charOffsetX?: number
  charOffsetY?: number
  charOpacity?: number
}



const CHARACTER_SLUGS: Record<number, string> = {
  1: "paul", 2: "law", 3: "king", 4: "yoshimitsu", 5: "hwoarang", 6: "jin", 7: "xiaoyu", 8: "kazuya", 9: "steve", 10: "jack-8", 11: "asuka", 12: "devil-jin", 13: "feng", 14: "lili", 15: "dragunov", 16: "leo", 17: "lars", 18: "alisa", 19: "claudio", 20: "shaheen", 21: "nina", 22: "lee", 23: "kuma", 24: "panda", 28: "zafina", 29: "leroy", 32: "jun", 33: "reina", 34: "azucena", 35: "victor", 36: "raven", 38: "eddy", 39: "lidia", 40: "heihachi", 41: "clive", 42: "anna", 43: "fahkumram",
}

const getCharacterImage = (id: number) => {
  return CHARACTER_SLUGS[id] || "jin"
}

export default function PlayerProfileHeader({
  player,
  backgroundUrl = "/images/bg-top.jpg",
  rankScale = 0.54,
  rankOffsetX = 48,
  rankOffsetY = 0,
  charScale = 1.14,
  charOffsetX = -28,
  charOffsetY = 0,
  charOpacity = 0.28,
}: PlayerProfileHeaderProps) {
  const [showBanModal, setShowBanModal] = useState(false)
  const [isFavorite, setIsFavorite] = useState(false)

  useEffect(() => {
    const savedFavorites = localStorage.getItem("tk8now-favorites")
    if (savedFavorites) {
      const favorites = JSON.parse(savedFavorites)
      setIsFavorite(favorites.includes(player.name))
    }
  }, [player.name])

  const toggleFavorite = () => {
    const savedFavorites = localStorage.getItem("tk8now-favorites")
    let favorites = savedFavorites ? JSON.parse(savedFavorites) : []

    if (isFavorite) {
      favorites = favorites.filter((name: string) => name !== player.name)
    } else {
      favorites.push(player.name)
    }

    localStorage.setItem("tk8now-favorites", JSON.stringify(favorites))
    setIsFavorite(!isFavorite)
  }

  const regionName = regionList.find((r) => r.id === player.region_id)?.name || "Unknown"
  const { id: charId, name: charName } = player.mainCharacter
  const characterImg = `/images/chara/${charId}.png`
  const rankCard = `/images/ranks/${player.max_rank}.png`

  const play = {
    attack: player.playstyle?.attack ?? 0,
    defense: player.playstyle?.defense ?? 0,
    mental: player.playstyle?.mental ?? 0,
    charm: player.playstyle?.charm ?? 0,
    technique: player.playstyle?.technique ?? 0,
  }

  const isBanned = player.ban_info?.is_banned
  const headerStyle = isBanned
    ? {
        backgroundImage: `linear-gradient(135deg, rgba(220, 38, 38, 0.6), rgba(153, 27, 27, 0.7)), url('${backgroundUrl}')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }
    : {
        backgroundImage: `url('${backgroundUrl}')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }

  return (
    <>
      <header className="relative overflow-hidden border-b border-slate-800/40" style={headerStyle}>
        <div
          className={`absolute inset-0 ${isBanned ? "bg-gradient-to-r from-red-950/70 via-red-900/40 to-red-800/20" : "bg-gradient-to-r from-slate-950/85 via-slate-950/45 to-transparent"}`}
        />

        {isBanned && (
          <div className="absolute top-0 left-0 right-0 z-30 bg-red-600/90 backdrop-blur-sm border-b border-red-500/50">
            <div className="px-4 sm:px-8 md:px-12 py-2">
              <div className="flex items-center gap-2 text-white">
                <svg className="w-4 h-4 text-red-200" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-sm font-medium">밴된 플레이어 • {player.ban_info?.ban_reason}</span>
                <button
                  onClick={() => setShowBanModal(true)}
                  className="ml-2 text-red-200 hover:text-white underline text-sm font-medium transition-colors"
                >
                  사유확인
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/45 to-transparent" />

        <div
          className="pointer-events-none select-none absolute right-0 bottom-0 hidden lg:block"
          style={{
            height: `calc(100% * ${charScale})`,
            transform: `translate(${charOffsetX}px, ${charOffsetY}px)`,
            opacity: charOpacity,
            filter: "contrast(1.02) saturate(1.03)",
          }}
          aria-hidden
        >
          <img
            src={characterImg || "/placeholder.svg"}
            alt=""
            className="h-full w-auto object-contain object-right-bottom"
            loading="eager"
            onError={(e) => (e.currentTarget.src = "/placeholder.png")}
          />
        </div>

        <div
          className="absolute hidden xl:block z-20 opacity-95 top-1/2 -translate-y-1/2"
          style={{
            right: "clamp(11rem, 20vw, 18rem)",
          }}
        >
          <StatsPentagon
            stats={play}
            size={200}
            radius={60}
            labelGap={26}
            valueDy={-8}
            labelDy={10}
            centerOffset={{ x: 0, y: 8 }}
          />
        </div>

        <div
          className={`relative z-10 h-32 sm:h-40 md:h-48 lg:h-56 flex items-center px-4 sm:px-8 md:px-12 ${isBanned ? "mt-12" : ""}`}
        >
          <div
            className="absolute left-0 select-none"
            style={{
              top: "50%",
              height: `calc(100% * ${rankScale})`,
              transform: `translate(${rankOffsetX}px, calc(-50% + ${rankOffsetY}px))`,
              filter: "drop-shadow(0 3px 10px rgba(0,0,0,0.35))",
            }}
          >
            <img
              src={rankCard || "/placeholder.svg"}
              alt={`Rank ${player.max_rank}`}
              className="h-full w-auto object-contain"
              loading="eager"
              onError={(e) => (e.currentTarget.src = "/placeholder.png")}
            />
          </div>

          <div
            className="
              relative z-20
              ml-[clamp(8rem,20vw,11rem)]
              sm:ml-[clamp(10rem,24vw,16rem)]
              md:ml-[clamp(11rem,22vw,17.5rem)]
              lg:ml-[clamp(12rem,20vw,19rem)]
              flex flex-col gap-1 sm:gap-2
            "
          >
            <div className="flex items-center gap-3">
              <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold text-white tracking-tight drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]">
                {player.name}
              </h1>
              <button
                onClick={toggleFavorite}
                className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-black/30 hover:bg-black/50 transition-all duration-200 backdrop-blur-sm border border-white/20 hover:border-white/40"
                title={isFavorite ? "즐겨찾기에서 제거" : "즐겨찾기에 추가"}
              >
                <svg
                  className={`w-4 h-4 sm:w-5 sm:h-5 transition-colors ${isFavorite ? "text-yellow-400" : "text-white/70 hover:text-yellow-400"}`}
                  fill={isFavorite ? "currentColor" : "none"}
                  stroke={isFavorite ? "none" : "currentColor"}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={isFavorite ? 0 : 1.5}
                    d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                  />
                </svg>
              </button>
            </div>

            <div className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm text-slate-200/90">
              <span>
                {regionName} • {player.platform.toUpperCase()}
              </span>
            </div>

            <div className="mt-1 flex flex-wrap gap-3 sm:gap-4 lg:gap-6 text-xs sm:text-sm">
              <Metric label="TEKKEN PROWESS" value={player.prowess.toLocaleString()} color="text-purple-400" />
              <Metric label="WIN RATE" value={player.winRate} color="text-green-400" />
              <div className="hidden sm:block">
                <Metric
                  label="TOTAL GAMES"
                  value={player.totalGames.toLocaleString()}
                  color="text-blue-400"
                />
              </div>
              {player.twtglobal && (
                <div className="hidden md:block">
                  <Metric label="GLOBAL RANK" value={`#${player.twtglobal.point.toLocaleString()}`} />
                </div>
              )}
              {player.twtkorea && (
                <div className="hidden lg:block">
                  <Metric label="REGIONAL RANK" value={`#${player.twtkorea.point.toLocaleString()}`} />
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {showBanModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[80vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-gray-900">관리자메모 및 차단사유</h2>
                <button
                  onClick={() => setShowBanModal(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">차단 사유:</h3>
                  <p className="text-gray-700 bg-red-50 p-3 rounded border-l-4 border-red-400">
                    {player.ban_info?.ban_reason}
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">차단 일시:</h3>
                  <p className="text-gray-600">
                    {player.ban_info?.banned_at
                      ? new Date(player.ban_info.banned_at * 1000).toLocaleString("ko-KR")
                      : "정보 없음"}
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">관리자 메모:</h3>
                  <div className="bg-gray-50 p-3 rounded border">
                    <p className="text-gray-700 text-sm">
                      해당 플레이어는 VPN을 사용하여 지역을 위장하고 한국 서버에 접속하는 행위가 확인되었습니다. 공정한
                      게임 환경을 위해 계정을 차단하였습니다.
                    </p>
                    <div className="mt-3 pt-3 border-t border-gray-200">
                      <p className="text-xs text-gray-500">문의사항이 있으시면 고객센터로 연락해주세요.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  onClick={() => setShowBanModal(false)}
                  className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 transition-colors"
                >
                  닫기
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

function Metric({
  label,
  value,
  color = "text-yellow-400",
}: {
  label: string
  value: string
  color?: string
}) {
  return (
    <div>
      <div
        className={`${color} font-medium text-[10px] sm:text-[11px] uppercase tracking-wide drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]`}
      >
        {label}
      </div>
      <div className="text-white font-extrabold text-base sm:text-lg leading-tight drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]">
        {value}
      </div>
    </div>
  )
}

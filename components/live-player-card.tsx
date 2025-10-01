"use client"

import Link from "next/link"
import { rankList } from "@/lib/mappings"




/* ---------------- utils ---------------- */
const getCharacterImage = (id: number) => {
  const map: Record<number, string> = {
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
  return map[id] || "jin"
}
const getRankImage = (n: number) => n || 0
const getRankName = (n: number) => rankList.find((r) => r.number === n)?.title ?? "알 수 없음"
const regionText = (r: number) => (r === 0 ? "KO" : r === 1 ? "JP" : r === 2 ? "US" : "INT")
interface LivePlayerCardProps {
  player: {
    polaris_id: string
    name: string
    current_rank: number
    power: number
    region_id: number
    mainCharacter: { id: number; name: string }
    lastBattle: string
    recentOpponent: string
    isOnline: boolean
  }
  /** 세미카드 가로(px). 미지정 시 100% */
  cardWidth?: number
  /** 세미카드 최소 높이(px). 기본 168 */
  cardHeight?: number
}

/* ---------------- main ---------------- */
export function LivePlayerCard({ player, cardWidth, cardHeight = 168 }: LivePlayerCardProps) {

  return (
    // 단일 “세미 카드” (불필요한 내부 박스 전부 제거, 언어 박스만 유지)
    <div
      className="
        relative isolate overflow-hidden
        rounded-2xl
        bg-[#0D141F]/95
        ring-1 ring-cyan-300/25
        shadow-[inset_0_0_14px_rgba(34,211,238,.15),0_0_20px_rgba(34,211,238,.1)]
        text-white
        px-5 py-2.5
        w-full
        max-w-full
        hover:shadow-[inset_0_0_14px_rgba(34,211,238,.25),0_0_30px_rgba(34,211,238,.15)]
        transition-shadow duration-300
      "
      style={{
        minHeight: `${cardHeight}px`,
        ...(cardWidth ? { width: `${cardWidth}px` } : {}),
      }}
    >
      {/* 배경 캐릭터 (불투명 100%) + 좌/우 강한 페이드 */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-0 flex justify-end" aria-hidden>
        <img
          src={`/images/characters/${getCharacterImage(player.mainCharacter.id)}.webp`}
          alt=""
          className="w-auto object-contain object-right-bottom"
          style={{
            height: Math.max(96, cardHeight - 50) + "px",
            WebkitMaskImage:
              "linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 16%, rgba(0,0,0,1) 84%, rgba(0,0,0,0) 100%)",
            maskImage:
              "linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 16%, rgba(0,0,0,1) 84%, rgba(0,0,0,0) 100%)",
          }}
          onError={(e) => ((e.currentTarget as HTMLImageElement).style.display = "none")}
        />
      </div>

      {/* 상단 행: (큰) 랭크 뱃지 + 언어(지역) 한 개만 */}
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* 박스 없이 큰 랭크 뱃지 */}
          <img
            src={`/images/ranks/${getRankImage(player.current_rank)}.png`}
            alt={getRankName(player.current_rank)}
            className="h-14 sm:h-16 w-auto object-contain drop-shadow-[0_0_12px_rgba(255,225,130,.55)]"
          />
          {/* 언어(지역) 박스만 유지 */}
          <span className="rounded-[7px] bg-[#102238] px-2.5 py-[3px] text-[11px] font-bold text-cyan-100 ring-1 ring-cyan-400/30">
            {regionText(player.region_id)}
          </span>
        </div>

        <div className="text-right">
          <div className="text-[15px] font-extrabold text-amber-300">{player.power.toLocaleString()}</div>
          <div className="text-[10px] font-semibold text-amber-200/80 tracking-wider">PROWESS</div>
        </div>
      </div>

      {/* 하단 정보 (이름/최근 플레이/최근 상대) — 컴팩트 */}
      <div className="relative z-10 mt-2 grid gap-0.5">
        <div className="flex items-center gap-2 max-w-[85%]">
          <Link
            href={`/player/${player.polaris_id}`}
            className="truncate text-[15px] font-extrabold text-white hover:text-cyan-300"
          >
            {player.name}
          </Link>
          <span className="text-[11px] text-amber-200/70 font-medium">• PROWESS</span>
        </div>
        <div className="text-[12px] text-white/75">마지막 플레이: {player.lastBattle}</div>
        <div className="truncate text-[12px] text-white/75">{player.recentOpponent}</div>
      </div>
    </div>
  )
}



export default LivePlayerCard

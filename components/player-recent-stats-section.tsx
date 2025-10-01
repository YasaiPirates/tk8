"use client"

import { useMemo, useState } from "react"
import { TEKKEN_CHARACTERS } from "@/lib/dummy-data"

type MatchItem = {
  is_win?: boolean | 0 | 1
  my_chara?: number
  enemy_name?: string
  enemy_chara?: number
  battle_at?: number
  // Add other fields from the real API response as needed
}

const TK_CHAR_NAME: Record<number, string> = TEKKEN_CHARACTERS

function getCharId(m: MatchItem): number | undefined {
  return m.my_chara
}

function getCharName(m: MatchItem): string {
  const id = getCharId(m)
  return id ? TK_CHAR_NAME[id] : "Unknown"
}

function isWin(m: MatchItem): boolean {
  return !!m.is_win
}

interface PlayerRecentStatsSectionProps {
  pid: string
  initialMatches?: MatchItem[]
  limit?: number
}

export function PlayerRecentStatsSection({
  pid,
  initialMatches = [],
  limit = 20,
}: PlayerRecentStatsSectionProps) {
  const [matches] = useState<MatchItem[]>(initialMatches)
  const [charFilter, setCharFilter] = useState<number | "all">("all")

  const charOptions = useMemo(() => {
    const uniqueCharIds = [...new Set(matches.map((m) => getCharId(m)).filter((id) => id != null))]
    return uniqueCharIds
      .map((id) => ({ id, name: TK_CHAR_NAME[id!] || "Unknown" }))
      .sort((a, b) => a.name.localeCompare(b.name))
  }, [matches])

  const recent = useMemo(() => {
    const sorted = [...matches].sort((a, b) => (b.battle_at ?? 0) - (a.battle_at ?? 0)).slice(0, limit)
    return charFilter === "all" ? sorted : sorted.filter((m) => getCharId(m) === charFilter)
  }, [matches, charFilter, limit])

  const wins = recent.filter(isWin).length
  const losses = recent.length - wins

  return (
    <section className="border border-gray-200 bg-white rounded-md overflow-hidden">
      {/* 라이트 톤 상단 바 (원래 색 배합) */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-gray-200 bg-gray-50">
        <div className="text-[13px] text-gray-600">최근 {limit} 매치 요약(랭크)</div>
        <div className="relative">
          <select
            className="h-7 px-2 pr-7 rounded border border-gray-300 bg-white text-[13px] text-gray-700 appearance-none cursor-pointer"
            value={charFilter}
            onChange={(e) => setCharFilter(e.target.value === "all" ? "all" : Number(e.target.value))}
          >
            <option value="all">전체 캐릭터</option>
            {charOptions.map(({ id, name }) => (
              <option key={id} value={id}>
                {name}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-gray-400">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
              <path d="M7 10l5 5 5-5" stroke="currentColor" strokeWidth="2" />
            </svg>
          </div>
        </div>
      </div>

      {/* 최근 경기 결과 (코인 스트립) */}
      <div className="px-3 py-3">
        {recent.length === 0 ? (
          <div className="text-xs text-gray-500">표시할 경기가 없습니다.</div>
        ) : (
          <>
            <div className="mb-2 text-sm text-gray-700">최근 경기 결과</div>

            <div className="relative overflow-hidden rounded-md bg-gradient-to-b from-slate-50 to-white ring-1 ring-slate-200 shadow-sm px-2 py-2">
              <div className="pointer-events-none absolute inset-0 rounded-md ring-1 ring-blue-400/10" />
              <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
                {recent
                  .slice()
                  .reverse()
                  .map((m, i) => (
                    <Coin key={i} win={isWin(m)} charId={getCharId(m)} charName={getCharName(m)} />
                  ))}
              </div>
            </div>

            <div className="mt-2 text-[11px] text-gray-500">
              최근 {recent.length}전 {wins}승 {losses}패
            </div>
          </>
        )}
      </div>
    </section>
  )
}

/* 코인 컴포넌트 (승리=컬러, 패배=탈채/밝기↓, 캐릭터 미니 오버레이) */
function Coin({ win, charId, charName }: { win: boolean; charId?: number; charName: string }) {
  const size = "w-8 h-8 sm:w-10 sm:h-10"
  const coinClass = win ? "opacity-100" : "opacity-100"

  return (
    <div className={`relative ${size}`}>
      <img
        src="/images/win-coin.png"
        alt={win ? "승리" : "패배"}
        className={`absolute inset-0 w-full h-full object-contain ${coinClass}`}
        style={
          win
            ? {}
            : {
                filter: "hue-rotate(200deg) saturate(0.3) brightness(0.8) contrast(1.3) sepia(0.2)",
              }
        }
        onError={(e) => {
          const el = e.currentTarget
          el.style.display = "none"
          const p = el.parentElement as HTMLElement
          if (p) {
            p.style.background = win
              ? "radial-gradient(circle at 35% 30%, #ffe79a, #f6c544 58%, #c28f2a)"
              : "radial-gradient(circle at 35% 30%, #d1d5db, #9ca3af 58%, #6b7280)"
            p.style.borderRadius = "9999px"
            p.style.boxShadow = "inset 0 1px 2px rgba(255,255,255,.5), 0 1px 1px rgba(0,0,0,.15)"
          }
        }}
      />
      {charId != null && (
        <img
          src={`/images/chara/${charId}.png`}
          alt={charName}
          className="absolute inset-1 sm:inset-1.5 rounded-full object-contain opacity-65 ring-1 ring-white/30"
          onError={(e) => (e.currentTarget.src = "/images/chara/99.png")}
        />
      )}
    </div>
  )
}

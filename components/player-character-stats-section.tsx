"use client"

import { useMemo, useState } from "react"

interface PlayerCharacterStatsSectionProps {
  player: {
    current_ranks: Array<{
      char_id: number
      current_rank: number
      total_games: number
      win_count: number
      quick_total: number
      quick_win: number
      latest_at: number
      latest_at_str: string
    }>
    power: number
  }
}

/** 정확한 파일 슬러그(하이픈 포함) */
const ID_TO_SLUG: Record<number, string> = {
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
  10: "jack-8",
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

const ID_TO_NAME: Record<number, string> = Object.fromEntries(
  Object.entries(ID_TO_SLUG).map(([id, slug]) => [
    Number(id),
    slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
  ]),
)

type Tab = "all" | "ranked" | "quick"
type SortKey = "winrate" | "games" | "rank" | "latest"

export function PlayerCharacterStatsSection({ player }: PlayerCharacterStatsSectionProps) {
  const [activeTab, setActiveTab] = useState<Tab>("all")
  const [sortKey, setSortKey] = useState<SortKey>("games")
  const [sortDir, setSortDir] = useState<"desc" | "asc">("desc")

  const rows = useMemo(() => {
    const mapped = (player.current_ranks || []).map((r) => {
      const games =
        activeTab === "ranked" ? r.total_games - r.quick_total : activeTab === "quick" ? r.quick_total : r.total_games
      const wins =
        activeTab === "ranked" ? r.win_count - r.quick_win : activeTab === "quick" ? r.quick_win : r.win_count
      const winrate = games > 0 ? (wins / Math.max(games, 1)) * 100 : 0
      const rank = r.current_rank ?? 0

      return {
        charId: r.char_id,
        slug: ID_TO_SLUG[r.char_id] || "jin",
        name: ID_TO_NAME[r.char_id] || "Unknown",
        games,
        wins,
        winrate,
        rank,
        latest: r.latest_at,
        latest_str: r.latest_at_str,
      }
    })

    const cmp = (a: any, b: any) => {
      const mult = sortDir === "desc" ? -1 : 1
      switch (sortKey) {
        case "winrate":
          return mult * (a.winrate - b.winrate)
        case "games":
          return mult * (a.games - b.games)
        case "rank":
          return mult * (a.rank - b.rank) // 숫자가 클수록 높은 등급이면 그대로, 반대면 반대로 바꾸세요.
        case "latest":
          return mult * ((a.latest ?? 0) - (b.latest ?? 0))
        default:
          return 0
      }
    }

    return mapped.sort(cmp)
  }, [player.current_ranks, activeTab, sortKey, sortDir])

  const toggleSort = (key: SortKey) => {
    if (key === sortKey) setSortDir((d) => (d === "desc" ? "asc" : "desc"))
    else {
      setSortKey(key)
      setSortDir("desc")
    }
  }

  return (
    <section className="p-0">
      {/* 헤더 */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 pt-4">
        <h3 className="text-sm font-bold text-gray-900">캐릭터별 통계</h3>

        {/* 탭 */}
        <div className="flex bg-gray-100 rounded-lg p-1">
          {[
            { k: "all", l: "전체" },
            { k: "ranked", l: "랭크" },
            { k: "quick", l: "퀵매" },
          ].map((t) => (
            <button
              key={t.k}
              onClick={() => setActiveTab(t.k as Tab)}
              className={`px-2 md:px-3 py-1 text-xs rounded-md transition-colors ${
                activeTab === t.k ? "bg-white text-gray-900 shadow-sm" : "text-gray-600 hover:text-gray-900"
              }`}
            >
              {t.l}
            </button>
          ))}
        </div>
      </div>

      {/* 헤더 라인 */}
      <div className="mt-4 px-4">
        <div
          role="row"
          className="hidden sm:grid grid-cols-[minmax(160px,1.2fr)_110px_90px_110px] items-center text-xs text-gray-500 pb-2 border-b border-gray-200"
        >
          <button onClick={() => toggleSort("rank")} className="text-left hover:text-gray-800">
            캐릭터 / 랭크
            <SortArrow active={sortKey === "rank"} dir={sortDir} />
          </button>
          <button onClick={() => toggleSort("winrate")} className="justify-self-center hover:text-gray-800">
            승률
            <SortArrow active={sortKey === "winrate"} dir={sortDir} />
          </button>
          <button onClick={() => toggleSort("games")} className="justify-self-center hover:text-gray-800">
            경기수
            <SortArrow active={sortKey === "games"} dir={sortDir} />
          </button>
          <button onClick={() => toggleSort("latest")} className="justify-self-center hover:text-gray-800">
            최근
            <SortArrow active={sortKey === "latest"} dir={sortDir} />
          </button>
        </div>
      </div>

      {/* 목록 */}
      <div className={`px-2 sm:px-4 py-2 ${rows.length > 5 ? "max-h-80 overflow-y-auto" : ""}`}>
        {rows.length === 0 ? (
          <div className="py-10 text-center text-sm text-gray-500">표시할 데이터가 없습니다.</div>
        ) : (
          <ul className="divide-y divide-gray-100">
            {rows.map((r, i) => (
              <li key={`${r.charId}-${i}`} className="group hover:bg-gray-50/70 transition-colors">
                {/* 데스크탑: 표형 */}
                <div className="hidden sm:grid grid-cols-[minmax(160px,1.2fr)_110px_90px_110px] items-center gap-3 py-2">
                  {/* 캐릭터 / 랭크 */}
                  <div className="flex items-center gap-3">
                    <div className="relative h-12 w-12 shrink-0">
                      <img
                        src={`/images/chara/${r.charId}.png`}
                        alt={r.name}
                        className="h-12 w-12 object-cover rounded-lg border border-gray-200"
                        onError={(e) => (e.currentTarget.src = "/images/chara/99.png")}
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="mt-0.5">
                        {r.rank ? (
                          <img
                            src={`/images/ranks/${r.rank}.png`}
                            alt={`Rank ${r.rank}`}
                            className="h-10 w-auto object-contain"
                            onError={(e) => (e.currentTarget.src = "/placeholder.svg")}
                          />
                        ) : (
                          <span className="text-xs text-gray-400">-</span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* 승률 + 바 */}
                  <div className="justify-self-center w-[90px]">
                    <WinRateBar value={r.winrate} />
                  </div>

                  {/* 경기수 */}
                  <div className="justify-self-center text-sm text-gray-800">{r.games}</div>

                  {/* 최근 */}
                  <div className="justify-self-center text-xs text-gray-500">{r.latest_str || "-"}</div>
                </div>

                {/* 모바일: 카드형 */}
                  <div className="sm:hidden py-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={`/images/chara/${r.charId}.png`}
                        alt={r.name}
                        className="h-12 w-12 object-cover rounded-lg border border-gray-200"
                        onError={(e) => (e.currentTarget.src = "/images/chara/99.png")}
                      />                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500">{r.latest_str || "-"}</span>
                      </div>
                      <div className="mt-2 flex items-center justify-between">
                        <div className="w-28">
                          <WinRateBar value={r.winrate} />
                        </div>
                        <div className="text-xs text-gray-700">경기 {r.games}</div>
                      </div>
                      <div className="mt-2 h-8">
                        {r.rank ? (
                          <img
                            src={`/images/ranks/${r.rank}.png`}
                            alt={`Rank ${r.rank}`}
                            className="h-8 w-auto object-contain"
                            onError={(e) => (e.currentTarget.src = "/placeholder.svg")}
                          />
                        ) : (
                          <span className="text-xs text-gray-400">-</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}

/* --- 작은 컴포넌트들 --- */

function SortArrow({ active, dir }: { active: boolean; dir: "asc" | "desc" }) {
  return (
    <span className={`inline-block ml-1 transition-transform ${active ? "opacity-100" : "opacity-30"}`}>
      <svg width="10" height="10" viewBox="0 0 24 24" className={`${dir === "asc" ? "rotate-180" : ""}`} aria-hidden>
        <path d="M7 10l5 5 5-5" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
      </svg>
    </span>
  )
}

function WinRateBar({ value }: { value: number }) {
  const pct = Math.max(0, Math.min(100, Math.round(value)))
  const good = pct >= 50
  return (
    <div className="w-full">
      <div className="flex items-center justify-between text-[11px] text-gray-600 mb-0.5">
        <span className={`${good ? "text-blue-600 font-semibold" : "text-red-600 font-semibold"}`}>{pct}%</span>
      </div>
      <div className="h-2 rounded bg-gray-200 overflow-hidden">
        <div className={`h-full ${good ? "bg-blue-500" : "bg-red-500"}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}

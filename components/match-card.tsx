"use client"

import Link from "next/link"
import { useState } from "react"

/* --- 캐릭터 맵 (생략 없이 필요 부분만) --- */
const characterMap: Record<number, { name: string; image: string }> = {
  0: { name: "Paul", image: "/images/chara/0.png" },
  1: { name: "Law", image: "/images/chara/1.png" },
  2: { name: "King", image: "/images/chara/2.png" },
  3: { name: "Yoshimitsu", image: "/images/chara/3.png" },
  4: { name: "Hwoarang", image: "/images/chara/4.png" },
  5: { name: "Xiaoyu", image: "/images/chara/5.png" },
  6: { name: "Jin", image: "/images/chara/6.png" },
  7: { name: "Bryan", image: "/images/chara/7.png" },
  8: { name: "Kazuya", image: "/images/chara/8.png" },
  9: { name: "Steve", image: "/images/chara/9.png" },
  10: { name: "Jack-8", image: "/images/chara/10.png" },
  11: { name: "Asuka", image: "/images/chara/11.png" },
  12: { name: "Devil Jin", image: "/images/chara/12.png" },
  13: { name: "Feng", image: "/images/chara/13.png" },
  14: { name: "Lili", image: "/images/chara/14.png" },
  15: { name: "Dragunov", image: "/images/chara/15.png" },
  16: { name: "Leo", image: "/images/chara/16.png" },
  17: { name: "Lars", image: "/images/chara/17.png" },
  18: { name: "Alisa", image: "/images/chara/18.png" },
  19: { name: "Claudio", image: "/images/chara/19.png" },
  20: { name: "Shaheen", image: "/images/chara/20.png" },
  21: { name: "Nina", image: "/images/chara/21.png" },
  22: { name: "Lee", image: "/images/chara/22.png" },
  23: { name: "Kuma", image: "/images/chara/23.png" },
  24: { name: "Panda", image: "/images/chara/24.png" },
  28: { name: "Zafina", image: "/images/chara/28.png" },
  29: { name: "Leroy", image: "/images/chara/29.png" },
  32: { name: "Jun", image: "/images/chara/32.png" },
  33: { name: "Reina", image: "/images/chara/33.png" },
  34: { name: "Azucena", image: "/images/chara/34.png" },
  35: { name: "Victor", image: "/images/chara/35.png" },
  36: { name: "Raven", image: "/images/chara/36.png" },
  38: { name: "Eddy", image: "/images/chara/38.png" },
  39: { name: "Lidia", image: "/images/chara/39.png" },
  40: { name: "Heihachi", image: "/images/chara/40.png" },
  41: { name: "Clive", image: "/images/chara/41.png" },
  42: { name: "Anna", image: "/images/chara/42.png" },
}

interface MatchCardProps {
  match: {
    battle_id: string
    battle_at: number
    battle_type: number
    is_win: number
    my_name: string
    my_chara: number
    my_power: number
    my_rank: number
    enemy_name: string
    enemy_chara: number
    enemy_power: number
    enemy_rank: number
    stage_id: number
    game_version: number
    platform?: string
    rounds_won?: number
    rounds_lost?: number
  }
}

export function MatchCard({ match }: MatchCardProps) {
  const [expanded, setExpanded] = useState(false)

  const isWin = match.is_win === 1
  const timeLabel = new Date(match.battle_at).toLocaleString("ko-KR", {
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  })
  const typeLabel = match.battle_type === 0 ? "RANKED" : match.battle_type === 1 ? "QUICK" : "ROOM"

  const my = characterMap[match.my_chara]
  const op = characterMap[match.enemy_chara]
  console.log("match.enemy_chara:", match.enemy_chara, "op:", op)
  const mySrc = my?.image || "/images/chara/99.png"
  const opSrc = op?.image || "/images/chara/99.png"
  const rankImg = (n: number) => `/images/ranks/${n || 20}.png`

  /* 점수 */
  const { myScore, enemyScore } = (() => {
    if (match.rounds_won != null && match.rounds_lost != null) {
      return { myScore: String(match.rounds_won), enemyScore: String(match.rounds_lost) }
    }
    return isWin ? { myScore: "3", enemyScore: "1" } : { myScore: "1", enemyScore: "3" }
  })()

  return (
    <article
      className={`relative rounded-md border border-gray-200 text-gray-900 transition-shadow hover:shadow-sm bg-white`}
    >
      <span
        className={`absolute inset-y-0 left-0 w-2 rounded-l-md ${isWin ? "bg-blue-500" : "bg-red-500"}`}
        aria-hidden
      />

      <RightToggle isWin={isWin} expanded={expanded} onClick={() => setExpanded((v) => !v)} />

      {/* 본문: 초상화 → 랭크 → 정보 → 스코어 → 상대정보 → (상대 랭크) → (상대 초상화) */}
      <div className="px-4 py-3 pr-16">
        {/* Mobile Layout (sm and below) */}
        <div className="block sm:hidden">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <Portrait src={mySrc} alt={my?.name} size="small" />
              <div className="min-w-0">
                <Link
                  href={`/player/${encodeURIComponent(match.my_name)}`}
                  className="block truncate font-bold hover:text-blue-600 text-sm"
                >
                  {match.my_name}
                </Link>
                <div className="text-xs text-gray-600">{my?.name}</div>
              </div>
            </div>
            <Score myScore={myScore} enemyScore={enemyScore} isWin={isWin} size="small" />
            <div className="flex items-center gap-3">
              <div className="min-w-0 text-right">
                <Link
                  href={`/player/${encodeURIComponent(match.enemy_name)}`}
                  className="block truncate font-bold hover:text-blue-600 text-sm"
                >
                  {match.enemy_name}
                </Link>
                <div className="text-xs text-gray-600">{op?.name}</div>
              </div>
              <Portrait src={opSrc} alt={op?.name} size="small" />
            </div>
          </div>
          <div className="flex items-center justify-between text-xs text-gray-500">
            <div className="flex items-center gap-2">
              <span>{timeLabel}</span>
              <span className="inline-flex items-center rounded bg-gray-100 px-2 py-[2px]">{typeLabel}</span>
            </div>
            <div className="flex items-center gap-2">
              <span>PROWESS {match.my_power.toLocaleString()}</span>
              <span>vs</span>
              <span>{match.enemy_power.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Desktop Layout (sm and above) */}
        <div className="hidden sm:grid grid-cols-[88px_88px_minmax(180px,1fr)_auto_minmax(180px,1fr)_88px_88px] items-stretch gap-3">
          {/* (1) 내 초상화 — 바닥 밀착 + 양옆 페이드 */}
          <Portrait src={mySrc} alt={my?.name} />

          {/* (2) 내 랭크 — 크게(3배 이상) */}
          <RankBadge src={rankImg(match.my_rank)} alt="My Rank" />

          {/* (3) 내 정보 */}
          <div className="min-w-0 self-center">
            <Link
              href={`/player/${encodeURIComponent(match.my_name)}`}
              className="block truncate font-bold hover:text-blue-600"
            >
              {match.my_name}
            </Link>
            <div className="mt-0.5 text-sm text-gray-600">
              PROWESS {match.my_power.toLocaleString()}
              {my?.name ? <span className="text-gray-400"> · {my.name}</span> : null}
            </div>
            <div className="mt-1 flex items-center gap-2 text-xs text-gray-500">
              <span>{timeLabel}</span>
              <span className="inline-flex items-center rounded bg-gray-100 px-2 py-[2px]">{typeLabel}</span>
              <span className="inline-flex items-center rounded bg-gray-100 px-2 py-[2px]">v{match.game_version}</span>
            </div>
          </div>

          {/* (4) 스코어 */}
          <Score myScore={myScore} enemyScore={enemyScore} isWin={isWin} />

          {/* (5) 상대 정보 */}
          <div className="min-w-0 self-center text-right">
            <Link
              href={`/player/${encodeURIComponent(match.enemy_name)}`}
              className="block truncate font-bold hover:text-blue-600"
            >
              {match.enemy_name}
            </Link>
            <div className="mt-0.5 text-sm text-gray-600">
              PROWESS {match.enemy_power.toLocaleString()}
              {op?.name ? <span className="text-gray-400"> · {op.name}</span> : null}
            </div>
          </div>

          {/* (6) 상대 랭크 — 크게 */}
          <RankBadge src={rankImg(match.enemy_rank)} alt="Enemy Rank" />

          {/* (7) 상대 초상화 — 바닥 밀착 + 페이드, 오른쪽 정렬 */}
          <Portrait src={opSrc} alt={op?.name} align="right" />
        </div>
      </div>

      {/* 펼침 영역 */}
      {expanded && (
        <div className="border-t border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-700">
          <dl className="grid grid-cols-2 gap-y-1 sm:grid-cols-4">
            <KV k="배틀 ID" v={match.battle_id} />
            <KV k="스테이지" v={`#${match.stage_id}`} />
            <KV k="플랫폼" v={match.platform ?? "—"} />
            <KV k="게임 버전" v={`v${match.game_version}`} />
          </dl>
        </div>
      )}
    </article>
  )
}

/* === Sub Components === */

/** 바닥 밀착 + 양옆 페이드 초상화 */
function Portrait({
  src,
  alt,
  align = "left",
  size = "normal",
}: {
  src: string
  alt?: string
  align?: "left" | "right"
  size?: "normal" | "small"
}) {
  const containerClass =
    size === "small"
      ? "flex h-12 w-12 items-center justify-center"
      : `flex h-24 w-22 ${align === "right" ? "justify-end" : ""} items-end`

  const imageClass =
    size === "small"
      ? "h-12 w-12 object-cover rounded-full"
      : "h-[96px] w-auto object-contain object-bottom rounded-full shadow-none"

  return (
    <div className={containerClass}>
      <img
        src={src || "/images/chara/99.png"}
        alt={alt || "Character"}
        className={imageClass}
        onError={(e) => (e.currentTarget.src = "/images/chara/99.png")}
      />
    </div>
  )
}

/** 크게 보이는 랭크 뱃지 (≈ 3배) */
function RankBadge({ src, alt }: { src: string; alt?: string }) {
  return (
    <div className="flex h-24 w-22 items-center justify-center">
      <img
        src={src || "/images/chara/99.png"}
        alt={alt || "Rank"}
        className="object-contain drop-shadow-sm w-32 h-32"
        onError={(e) => (e.currentTarget.src = "/images/chara/99.png")}
      />
    </div>
  )
}

/** 중앙 스코어 */
function Score({
  myScore,
  enemyScore,
  isWin,
  size = "normal",
}: {
  myScore: string
  enemyScore: string
  isWin: boolean
  size?: "normal" | "small"
}) {
  const myColor = isWin ? "text-emerald-600" : "text-red-600"
  const enemyColor = isWin ? "text-red-600" : "text-emerald-600"
  const textSize = size === "small" ? "text-lg" : "text-[22px]"

  return (
    <div className="self-center text-center">
      <div className={`${textSize} font-extrabold leading-none`}>
        <span className={myColor}>{myScore}</span>
        <span className="mx-1 sm:mx-2 text-gray-400">:</span>
        <span className={enemyColor}>{enemyScore}</span>
      </div>
    </div>
  )
}

/** 라이트 테마 토글 바 */
function RightToggle({
  isWin,
  expanded,
  onClick,
}: {
  isWin: boolean
  expanded: boolean
  onClick: () => void
}) {
  const bar = isWin ? "bg-blue-50" : "bg-red-50"
  const tipOuter = isWin ? "border-l-blue-200" : "border-l-red-200"
  const tipInner = isWin ? "border-l-blue-50" : "border-l-red-50"
  const iconColor = isWin ? "text-blue-600" : "text-red-600"

  return (
    <button
      type="button"
      aria-expanded={expanded}
      onClick={onClick}
      className="absolute inset-y-0 right-0 w-12 overflow-hidden rounded-r-md"
      title={expanded ? "접기" : "상세 보기"}
    >
      <span className={`absolute inset-0 ${bar}`} aria-hidden />
      <span
        className={`pointer-events-none absolute top-1/2 right-[-10px] -translate-y-1/2 h-0 w-0 border-y-[14px] border-y-transparent border-l-[10px] ${tipOuter}`}
        aria-hidden
      />
      <span
        className={`pointer-events-none absolute top-1/2 right-[-9px] -translate-y-1/2 h-0 w-0 border-y-[13px] border-y-transparent border-l-[9px] ${tipInner}`}
        aria-hidden
      />
      <span
        className={`absolute top-1/2 right-2 -translate-y-1/2 transition-transform ${iconColor} ${expanded ? "rotate-180" : ""}`}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </button>
  )
}

function KV({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-center gap-2">
      <dt className="shrink-0 text-xs text-gray-500">{k}</dt>
      <dd className="truncate font-medium">{v}</dd>
    </div>
  )
}

export default MatchCard

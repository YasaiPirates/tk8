import Link from "next/link"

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
    battle_time_str?: string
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
  }
}

export function MatchCardBackup({ match }: MatchCardProps) {
  const isWin = match.is_win === 1
  const matchTime = new Date(match.battle_at).toLocaleString("ko-KR", {
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  })
  const typeLabel = match.battle_type === 2 ? "RANKED" : "QUICK"

  const myCharacter = characterMap[match.my_chara]
  const enemyCharacter = characterMap[match.enemy_chara]

  const mySrc = myCharacter?.image || "/images/chara/99.png"
  const enemySrc = enemyCharacter?.image || "/images/chara/99.png"

  const myRankSrc = `/images/ranks/${match.my_rank}.png`
  const enemyRankSrc = `/images/ranks/${match.enemy_rank}.png`

  const getStageImage = (stageId: number) => {
    const stageMapping: Record<number, string> = {
      0: "/img/maps/Elegant_Palace_Stage_Load.webp",
      1: "/img/maps/Genmaji_Temple_Day_Stage_Load.webp",
      2: "/img/maps/Arena_Underground_Stage_Load.webp",
      3: "/img/maps/Ortiz_Farm_Stage_Load.webp",
      4: "/img/maps/Coliseum_of_Fate_Stage_Load.webp",
      5: "/img/maps/Fallen_Destiny_Stage_Load.webp",
      6: "/img/maps/Arena_Stage_Load.webp",
      7: "/img/maps/Celebration_on_the_Seine_Stage_Load.webp",
      8: "/img/maps/Descent_into_Subconscious_Stage_Load.webp",
      9: "/img/maps/Midnight_Siege_Stage_Load.webp",
      10: "/img/maps/Elegant_Palace_Stage_Load.webp", // fallback
      11: "/img/maps/Arena_Stage_Load.webp", // fallback
      12: "/img/maps/Arena_Underground_Stage_Load.webp", // fallback
      13: "/img/maps/Genmaji_Temple_Day_Stage_Load.webp", // fallback
      14: "/img/maps/Celebration_on_the_Seine_Stage_Load.webp", // fallback
      15: "/img/maps/Ortiz_Farm_Stage_Load.webp", // fallback
      16: "/img/maps/Arena_Underground_Stage_Load.webp", // fallback
      17: "/img/maps/Descent_into_Subconscious_Stage_Load.webp", // fallback
    }

    return stageMapping[stageId] || "/img/maps/Elegant_Palace_Stage_Load.webp"
  }

  const generateScore = () => {
    if (isWin) {
      return { myScore: "3", enemyScore: "1" }
    } else {
      return { myScore: "1", enemyScore: "3" }
    }
  }

  const { myScore, enemyScore } = generateScore()

  return (
    <article
      className={`relative overflow-hidden h-20 sm:h-24 border-2 border-gray-400 bg-white px-2 sm:px-4 md:px-6 py-2 sm:py-3 hover:brightness-110 transition-all duration-200 shadow-lg`}
    >
      <img
        src={getStageImage(match.stage_id) || "/placeholder.svg"}
        alt=""
        aria-hidden
        className="
          pointer-events-none select-none
          absolute inset-0 w-full h-full
          opacity-50
          object-cover
        "
        onLoad={() => console.log("[v0] Stage background loaded:", getStageImage(match.stage_id))}
        onError={(e) => {
          console.log("[v0] Stage background failed to load:", getStageImage(match.stage_id))
          e.currentTarget.src = "/images/chara/99.png"
        }}
      />

      <img
        src={mySrc || "/images/chara/99.png"}
        alt=""
        aria-hidden
        className="
          pointer-events-none select-none
          absolute left-[40px] sm:left-[60px] md:left-[80px] lg:left-[90px] top-1/2 -translate-y-1/2
          h-[140%] sm:h-[160%] w-auto
          opacity-85
          object-contain
          object-center
        "
        style={{
          maskImage:
            "linear-gradient(to right, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.7) 25%, rgba(0,0,0,1) 60%, rgba(0,0,0,0.05) 100%)",
        }}
        onError={(e) => {
          console.log("[v0] Character image failed to load:", mySrc)
          e.currentTarget.src = "/images/chara/99.png"
        }}
      />

      <img
        src={enemySrc || "/images/chara/99.png"}
        alt=""
        aria-hidden
        className="
          pointer-events-none select-none
          absolute right-[40px] sm:right-[60px] md:right-[80px] lg:right-[90px] top-1/2 -translate-y-1/2
          h-[140%] sm:h-[160%] w-auto
          opacity-85
          object-contain
          object-center
          scale-x-[-1]
        "
        style={{
          maskImage:
            "linear-gradient(to left, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.7) 25%, rgba(0,0,0,1) 60%, rgba(0,0,0,0.05) 100%)",
        }}
        onError={(e) => {
          console.log("[v0] Character image failed to load:", enemySrc)
          e.currentTarget.src = "/images/chara/99.png"
        }}
      />

      <img
        src={myRankSrc || "/images/chara/99.png"}
        alt=""
        aria-hidden
        className="
          pointer-events-none select-none
          absolute left-[100px] sm:left-[140px] md:left-[180px] lg:left-[190px] top-1/2 -translate-y-1/2
          h-8 sm:h-10 md:h-12 lg:h-14 w-auto
          opacity-95
          object-contain
        "
        onLoad={() => console.log("[v0] My rank image loaded:", myRankSrc)}
        onError={(e) => {
          console.log("[v0] My rank image failed to load:", myRankSrc)
          e.currentTarget.src = "/images/chara/99.png"
        }}
      />

      <img
        src={enemyRankSrc || "/images/chara/99.png"}
        alt=""
        aria-hidden
        className="
          pointer-events-none select-none
          absolute right-[100px] sm:right-[140px] md:right-[180px] lg:right-[190px] top-1/2 -translate-y-1/2
          h-8 sm:h-10 md:h-12 lg:h-14 w-auto
          opacity-95
          object-contain
        "
        onLoad={() => console.log("[v0] Enemy rank image loaded:", enemyRankSrc)}
        onError={(e) => {
          console.log("[v0] Enemy rank image failed to load:", enemyRankSrc)
          e.currentTarget.src = "/images/chara/99.png"
        }}
      />

      <div className="relative z-10 h-full flex items-center">
        <div className="flex items-center justify-between w-full gap-1 sm:gap-2 md:gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1 sm:gap-2">
              <Link
                href={`/player/${encodeURIComponent(match.my_name)}`}
                className="text-[10px] sm:text-xs md:text-sm font-mono font-bold text-gray-800 truncate hover:text-blue-600 transition-colors"
              >
                {match.my_name}
              </Link>
            </div>
            <div className="text-[8px] sm:text-[10px] md:text-xs text-gray-700 font-medium">POWER {match.my_power}</div>
            <div className="flex items-center gap-1 text-[7px] sm:text-[9px] md:text-[10px] text-gray-600">
              <span className="text-[6px] sm:text-[8px] md:text-[9px] font-medium bg-gray-200 px-0.5 sm:px-1 py-0.5 rounded">
                {match.platform || "PC"}
              </span>
              <span className="text-gray-700">KR</span>
            </div>
          </div>

          <div className="text-center shrink-0 px-1 sm:px-2 md:px-6">
            <div className="flex items-center justify-center gap-1 sm:gap-2 text-sm sm:text-lg md:text-xl font-black tracking-wider mb-1">
              <span className="text-gray-800">{myScore}</span>
              <span className="text-gray-800">-</span>
              <span className="text-gray-800">{enemyScore}</span>
            </div>
            <div className="text-[7px] sm:text-[9px] md:text-[10px] text-gray-600 mb-1">{matchTime}</div>
            <div className="flex items-center gap-0.5 sm:gap-1 justify-center">
              <span
                className="px-0.5 sm:px-1 md:px-1.5 py-0.5 bg-gray-200 ring-1 ring-gray-300 text-gray-700 text-[6px] sm:text-[7px] md:text-[8px] font-medium"
                style={{ clipPath: "polygon(2px 0%, 100% 0%, calc(100% - 2px) 100%, 0% 100%)" }}
              >
                {typeLabel}
              </span>
              <span
                className="px-0.5 sm:px-1 md:px-1.5 py-0.5 bg-gray-200 ring-1 ring-gray-300 text-gray-700 text-[6px] sm:text-[7px] md:text-[8px] font-medium"
                style={{ clipPath: "polygon(2px 0%, 100% 0%, calc(100% - 2px) 100%, 0% 100%)" }}
              >
                v{match.game_version}
              </span>
            </div>
          </div>

          <div className="flex-1 min-w-0 text-right">
            <div className="flex items-center gap-1 sm:gap-2 justify-end">
              <Link
                href={`/player/${encodeURIComponent(match.enemy_name)}`}
                className="text-[10px] sm:text-xs md:text-sm font-mono font-bold text-gray-800 truncate hover:text-blue-600 transition-colors"
              >
                {match.enemy_name}
              </Link>
            </div>
            <div className="text-[8px] sm:text-[10px] md:text-xs text-gray-700 font-medium">
              POWER {match.enemy_power}
            </div>
            <div className="flex items-center gap-1 justify-end text-[7px] sm:text-[9px] md:text-[10px] text-gray-600">
              <span className="text-[6px] sm:text-[8px] md:text-[9px] font-medium bg-gray-200 px-0.5 sm:px-1 py-0.5 rounded">
                {match.platform || "PC"}
              </span>
              <span className="text-gray-700">KR</span>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

export default MatchCardBackup

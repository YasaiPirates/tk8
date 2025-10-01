import { characterList3 } from "@/lib/mappings"

interface CharacterIconProps {
  charaId: number
  size?: "sm" | "md" | "lg"
  className?: string
}

const characterImageMap: Record<string, string> = {
  폴: "paul",
  로우: "law",
  킹: "king",
  요시미츠: "yoshimitsu",
  화랑: "hwoarang",
  샤오유: "xiaoyu",
  진: "jin",
  브라이언: "bryan",
  카즈야: "kazuya",
  스티브: "steve",
  잭8: "jack-8",
  아스카: "asuka",
  "데빌 진": "devil-jin",
  펭: "feng",
  리리: "lili",
  드라구노프: "dragunov",
  레오: "leo",
  라스: "lars",
  알리사: "alisa",
  클라우디오: "claudio",
  샤힌: "shaheen",
  니나: "nina",
  리차오랑: "lee",
  쿠마: "kuma",
  팬더: "panda",
  자피나: "zafina",
  리로이: "leroy",
  준: "jun",
  레이나: "reina",
  아주세나: "azucena",
  빅터: "victor",
  레이븐: "raven",
  에디: "eddy",
  리디아: "lidia",
  헤이하치: "heihachi",
  클라이브: "clive",
  안나: "anna",
  파캄람: "fahkumram",
}

export default function CharacterIcon({ charaId, size = "md", className = "" }: CharacterIconProps) {
  const character = characterList3.find((c) => c.id === charaId)

  const sizeClasses = {
    sm: "w-6 h-6",
    md: "w-8 h-8",
    lg: "w-12 h-12",
  }

  if (!character) {
    return (
      <div className={`${sizeClasses[size]} bg-muted rounded flex items-center justify-center ${className}`}>
        <span className="text-xs text-muted-foreground">?</span>
      </div>
    )
  }

  const imageFilename = characterImageMap[character.name] || character.name.toLowerCase()

  return (
    <div className={`${sizeClasses[size]} rounded overflow-hidden ${className}`}>
      <img
        src={`/images/chara/${character.id}.png`}
        alt={character.name}
        className="w-full h-full object-cover"
        onError={(e) => {
          // Fallback to placeholder if image fails to load
          const target = e.target as HTMLImageElement
          target.src = `/images/chara/99.png`
        }}
      />
    </div>
  )
}

// Export character list for use in other components
export { characterList3 as characterList }

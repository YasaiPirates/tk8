import StatsPentagon from "@/components/stats-pentagon"
import { useMemo } from "react"

interface PlayerPlaystyleSectionProps {
  play_style: { [key: string]: number } | null
}

// Maps API playstyle keys to pentagon stat categories
const categoryMapping = {
  attack: ["Aa", "Ab", "Ac", "Ad"],
  defense: ["Ba", "Bb", "Bc", "Bd"],
  mental: ["Ca", "Cb", "Cc", "Cd"],
  technique: ["Da", "Db", "Dc", "Dd"],
  charm: ["Ea", "Eb", "Ec", "Ed"], // Assuming 'E' maps to charm/aggression
}

export function PlayerPlaystyleSection({ play_style }: PlayerPlaystyleSectionProps) {
  const calculatedStats = useMemo(() => {
    const defaultStats = { attack: 0, defense: 0, mental: 0, technique: 0, charm: 0 }
    if (!play_style) return defaultStats

    const getCategoryAverage = (keys: string[]) => {
      const total = keys.reduce((sum, key) => sum + (play_style[key] || 0), 0)
      const average = total / keys.length
      // Assuming the API values are out of 25, we scale them to 100.
      return Math.min(100, Math.round(average * 4))
    }

    return {
      attack: getCategoryAverage(categoryMapping.attack),
      defense: getCategoryAverage(categoryMapping.defense),
      mental: getCategoryAverage(categoryMapping.mental),
      technique: getCategoryAverage(categoryMapping.technique),
      charm: getCategoryAverage(categoryMapping.charm),
    }
  }, [play_style])

  return (
    <div className="p-6 border-b border-gray-200">
      <h3 className="text-sm font-bold text-gray-800 mb-4 text-center">플레이 스타일</h3>
      <StatsPentagon stats={calculatedStats} size={200} radius={60} />
    </div>
  )
}

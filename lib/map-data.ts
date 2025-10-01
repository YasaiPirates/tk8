export interface MapData {
  id: string
  name: string
  image: string
  description?: string
}

export const mapList: MapData[] = [
  {
    id: "elegant-palace",
    name: "Elegant Palace",
    image: "/maps/elegant-palace.webp",
    description: "화려한 궁전 스테이지",
  },
  {
    id: "genmaji-temple-day",
    name: "Genmaji Temple (Day)",
    image: "/maps/genmaji-temple-day.webp",
    description: "겐마지 사원 (낮)",
  },
  {
    id: "arena-underground",
    name: "Arena (Underground)",
    image: "/maps/arena-underground.webp",
    description: "지하 아레나",
  },
  {
    id: "ortiz-farm",
    name: "Ortiz Farm",
    image: "/maps/ortiz-farm.webp",
    description: "오르티즈 농장",
  },
  {
    id: "coliseum-of-fate",
    name: "Coliseum of Fate",
    image: "/maps/coliseum-of-fate.webp",
    description: "운명의 콜로세움",
  },
  {
    id: "fallen-destiny",
    name: "Fallen Destiny",
    image: "/maps/fallen-destiny.webp",
    description: "몰락한 운명",
  },
  {
    id: "arena",
    name: "Arena",
    image: "/maps/arena.webp",
    description: "아레나",
  },
  {
    id: "celebration-on-the-seine",
    name: "Celebration on the Seine",
    image: "/maps/celebration-on-the-seine.webp",
    description: "센 강의 축제",
  },
  {
    id: "descent-into-subconscious",
    name: "Descent into Subconscious",
    image: "/maps/descent-into-subconscious.webp",
    description: "잠재의식으로의 하강",
  },
  {
    id: "midnight-siege",
    name: "Midnight Siege",
    image: "/maps/midnight-siege.webp",
    description: "한밤중의 포위",
  },
  {
    id: "sanctum",
    name: "Sanctum",
    image: "/maps/sanctum.webp",
    description: "신성한 성소",
  },
  {
    id: "urban-square",
    name: "Urban Square",
    image: "/maps/urban-square.webp",
    description: "도시 광장",
  },
  {
    id: "pac-pixels",
    name: "Pac-Pixels",
    image: "/maps/pac-pixels.webp",
    description: "팩맨 픽셀 스테이지",
  },
  {
    id: "secluded-training-ground",
    name: "Secluded Training Ground",
    image: "/maps/secluded-training-ground.webp",
    description: "은밀한 훈련장",
  },
  {
    id: "seaside-resort",
    name: "Seaside Resort",
    image: "/maps/seaside-resort.webp",
    description: "해변 리조트",
  },
  {
    id: "phoenix-gate",
    name: "Phoenix Gate",
    image: "/maps/phoenix-gate.webp",
    description: "불사조의 문",
  },
  {
    id: "rebel-hangar",
    name: "Rebel Hangar",
    image: "/maps/rebel-hangar.webp",
    description: "반란군 격납고",
  },
  {
    id: "yakushima",
    name: "Yakushima",
    image: "/maps/yakushima.webp",
    description: "야쿠시마 숲",
  },
]

export function getMapById(id: string): MapData | undefined {
  return mapList.find((map) => map.id === id)
}

export function getMapByName(name: string): MapData | undefined {
  return mapList.find((map) => map.name.toLowerCase() === name.toLowerCase())
}

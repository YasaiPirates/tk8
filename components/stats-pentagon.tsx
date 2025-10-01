"use client"

interface StatsPentagonProps {
  stats: { attack: number; defense: number; mental: number; charm: number; technique: number }
  size?: number
  radius?: number
  labelGap?: number
  valueDy?: number
  labelDy?: number
  centerOffset?: { x: number; y: number }
}

export default function StatsPentagon({
  stats,
  size = 260,
  radius = 84,
  labelGap = 30,
  valueDy = -9,
  labelDy = 11,
  centerOffset = { x: 0, y: 15 },
}: StatsPentagonProps) {
  const maxValue = 100
  const centerX = size / 2 + centerOffset.x
  const centerY = size / 2 + centerOffset.y

  // 꼭짓점 각도(위쪽 시작, 시계방향)
  const angles = [
    -Math.PI / 2, // 공격
    -Math.PI / 2 + (2 * Math.PI) / 5, // 기술
    -Math.PI / 2 + (4 * Math.PI) / 5, // 매력
    -Math.PI / 2 + (6 * Math.PI) / 5, // 정신
    -Math.PI / 2 + (8 * Math.PI) / 5, // 수비
  ]

  const statValues = [stats.attack, stats.technique, stats.charm, stats.mental, stats.defense]
  const statLabels = ["공격", "기술", "매력", "정신", "수비"]

  const outlinePoints = angles.map((a) => ({
    x: centerX + Math.cos(a) * radius,
    y: centerY + Math.sin(a) * radius,
  }))

  const statsPoints = angles.map((a, i) => ({
    x: centerX + Math.cos(a) * (radius * (statValues[i] / maxValue)),
    y: centerY + Math.sin(a) * (radius * (statValues[i] / maxValue)),
  }))

  const labelRadius = radius + labelGap

  return (
    <div className="flex flex-col items-center">
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        preserveAspectRatio="xMidYMid meet"
        style={{ overflow: "visible" }}
        className="drop-shadow-lg"
      >
        {/* 그리드 */}
        {[0.2, 0.4, 0.6, 0.8, 1.0].map((s, i) => (
          <polygon
            key={i}
            points={outlinePoints
              .map((p) => `${centerX + (p.x - centerX) * s},${centerY + (p.y - centerY) * s}`)
              .join(" ")}
            fill="none"
            stroke="#9CA3AF"
            strokeWidth="0.8"
            opacity={0.6}
          />
        ))}

        {/* 외곽 */}
        <polygon
          points={outlinePoints.map((p) => `${p.x},${p.y}`).join(" ")}
          fill="none"
          stroke="#D1D5DB"
          strokeWidth="1.5"
        />

        {/* 데이터 다각형 */}
        <polygon
          points={statsPoints.map((p) => `${p.x},${p.y}`).join(" ")}
          fill="url(#statGradient)"
          stroke="#A855F7"
          strokeWidth="2.5"
        />

        {/* 라벨/값 */}
        {angles.map((angle, i) => {
          const lx = centerX + Math.cos(angle) * labelRadius
          const ly = centerY + Math.sin(angle) * labelRadius
          return (
            <g key={i} transform={`translate(${lx}, ${ly})`} textAnchor="middle" dominantBaseline="middle">
              <text
                className="fill-white drop-shadow-md"
                fontSize="18"
                fontWeight="800"
                y={valueDy}
                style={{ textShadow: "0 1px 3px rgba(0,0,0,0.8)" }}
              >
                {statValues[i]}
              </text>
              <text
                className="fill-gray-200 drop-shadow-sm"
                fontSize="12"
                fontWeight="600"
                y={labelDy}
                style={{ textShadow: "0 1px 2px rgba(0,0,0,0.7)" }}
              >
                {statLabels[i]}
              </text>
            </g>
          )
        })}

        <defs>
          <linearGradient id="statGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(139, 92, 246, 0.7)" />
            <stop offset="50%" stopColor="rgba(236, 72, 153, 0.6)" />
            <stop offset="100%" stopColor="rgba(59, 130, 246, 0.5)" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  )
}

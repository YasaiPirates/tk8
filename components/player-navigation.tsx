"use client"
import { usePathname } from "next/navigation"

export function PlayerNavigation() {
  const pathname = usePathname()
  const currentPlayerId = pathname.split("/").pop()

  return null
}

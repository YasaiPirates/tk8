"use client"

import type React from "react"
import { Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"
import { rankList } from "@/lib/mappings"

interface PlayerSearchDropdownProps {
  variant?: "header" | "hero"
  placeholder?: string
  className?: string
}

// Define the player type based on your API response
interface Player {
  polaris_id: string
  name: string
  Max_rank: number
  region_id: number
  // Add other fields from your API response as needed
}

const getRankName = (rankNumber: number): string => {
  const rank = rankList.find((r) => r.number === rankNumber)
  return rank ? rank.title : "알 수 없음"
}

const getRegionName = (regionId: number): string => {
  switch (regionId) {
    case 0:
      return "KR"
    case 1:
      return "JP"
    case 3:
      return "US"
    case 4:
      return "EU"
    default:
      return "US"
  }
}

export function PlayerSearchDropdown({
  variant = "header",
  placeholder = "플레이어 검색",
  className = "",
}: PlayerSearchDropdownProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [suggestions, setSuggestions] = useState<Player[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()
  const suggestionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (searchQuery.trim().length < 2) {
      setShowSuggestions(false)
      setSuggestions([])
      return
    }

    const debounceTimer = setTimeout(() => {
      const fetchSuggestions = async () => {
        setIsLoading(true)
        setError(null)
        try {
          const response = await fetch(`https://api.tk8now.pe.kr/api/v1/player/search?q=${searchQuery}`)
          if (!response.ok) {
            throw new Error("API 요청에 실패했습니다.")
          }
          const data: Player[] = await response.json()
          setSuggestions(data)
          setShowSuggestions(true)
        } catch (err) {
          setError(err instanceof Error ? err.message : "알 수 없는 오류 발생")
          setSuggestions([])
        } finally {
          setIsLoading(false)
        }
      }

      fetchSuggestions()
    }, 300) // 300ms debounce delay

    return () => clearTimeout(debounceTimer)
  }, [searchQuery])

  const handleSearch = async (query: string) => {
    if (!query.trim()) return
    router.push(`/player/search?q=${query.trim()}`)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch(searchQuery)
      setShowSuggestions(false)
    }
  }

  const handleSuggestionClick = (player: Player) => {
    setSearchQuery(player.name)
    setShowSuggestions(false)
    router.push(`/player/${player.polaris_id}`)
  }

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (suggestionRef.current && !suggestionRef.current.contains(event.target as Node)) {
        setShowSuggestions(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  const renderSuggestions = () => {
    if (!showSuggestions) return null

    return (
      <div className={`absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-md shadow-lg z-50 max-h-60 overflow-y-auto mt-1 ${variant === 'hero' ? 'rounded-lg shadow-2xl max-h-96 mt-2' : ''}`}>
        {isLoading && <div className="p-3 text-sm text-gray-500">검색 중...</div>}
        {error && <div className="p-3 text-sm text-red-500">{error}</div>}
        {!isLoading && !error && suggestions.length === 0 && (
          <div className="p-3 text-sm text-gray-500">검색 결과가 없습니다.</div>
        )}
        {suggestions.map((player) => (
          <div
            key={player.polaris_id}
            className={`flex items-center hover:bg-gray-50 cursor-pointer transition-colors border-b border-gray-100 last:border-b-0 ${variant === 'hero' ? 'px-6 py-4 first:rounded-t-lg last:rounded-b-lg group' : 'px-3 py-2'}`}
            onClick={() => handleSuggestionClick(player)}
          >
            {variant === "header" ? (
              <>
                <img
                  src={`/images/ranks/${player.Max_rank}.png`}
                  alt={getRankName(player.Max_rank)}
                  className="w-8 h-5 object-contain mr-3"
                />
                <div className="flex-1">
                  <span className="text-sm font-medium text-gray-900">{player.name}</span>
                </div>
                <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded">
                  {getRegionName(player.region_id)}
                </span>
              </>
            ) : (
              <div className="flex items-center space-x-4 flex-1">
                 <div className="relative">
                  <img
                    src={`/images/ranks/${player.Max_rank}.png`}
                    alt={getRankName(player.Max_rank)}
                    className="w-14 h-10 object-contain transition-transform duration-200 group-hover:scale-105"
                  />
                </div>
                <div className="flex-1">
                  <div className="font-bold text-gray-900 text-lg group-hover:text-blue-600 transition-colors duration-200">
                    {player.name}
                  </div>
                  <div className="flex items-center mt-2">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-gradient-to-r from-blue-100 to-blue-200 text-blue-800 shadow-sm">
                      {getRegionName(player.region_id)}
                    </span>
                  </div>
                </div>
                <div className="text-gray-400 group-hover:text-gray-600 transition-colors duration-200">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    )
  }

  // Common Input and Button props
  const inputProps = {
    placeholder: placeholder,
    className: variant === 'header' 
      ? "w-48 h-9 text-sm bg-gray-800 border-gray-700 text-white placeholder:text-gray-400 pr-10 focus:border-gray-600 focus:ring-0 rounded-md border-2 transition-all duration-200"
      : "w-full h-14 text-lg bg-white border-gray-300 border-2 pr-16 shadow-lg text-gray-800 placeholder:text-gray-500 focus:ring-0 focus:border-blue-500 focus:outline-none rounded-lg transition-all duration-200",
    value: searchQuery,
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value),
    onKeyPress: handleKeyPress,
  }

  const buttonProps = {
    className: variant === 'header' 
      ? "absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 cursor-pointer hover:text-gray-300 transition-colors"
      : "absolute right-2 top-2 h-10 w-10 bg-gray-800 hover:bg-gray-700 shadow-md rounded-lg border border-gray-600 transition-colors duration-200",
    onClick: () => handleSearch(searchQuery),
    ...(variant === 'hero' && { size: "icon" as const }),
  }

  return (
    <div className={`relative ${className}`} ref={suggestionRef}>
      <Input {...inputProps} />
      {variant === 'header' ? <Search {...buttonProps} /> : <Button {...buttonProps}><Search className="h-4 w-4 text-white" /></Button>}
      {renderSuggestions()}
    </div>
  )
}

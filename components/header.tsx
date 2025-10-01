"use client"
import { Globe, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useState } from "react"
import { usePathname } from "next/navigation"
import { ReportModal } from "@/components/report-modal"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { PlayerSearchDropdown } from "@/components/player-search-dropdown"

export default function Header() {
  const [showReportModal, setShowReportModal] = useState(false)
  const pathname = usePathname()

  return (
    <>
      <header className="bg-gray-900 border-b border-gray-800 shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center space-x-8">
              <Link href="/" className="text-xl font-bold text-white tracking-wide">
                TK8NOW
              </Link>

              <nav className="hidden md:flex items-center space-x-1">
                <Link
                  href="/leaderboard"
                  className={`text-sm transition-colors px-3 py-2 rounded ${
                    pathname === "/leaderboard" ? "text-orange-400 font-medium" : "text-gray-300 hover:text-white"
                  }`}
                >
                  리더보드
                </Link>



                <Link
                  href="/live-matches"
                  className={`text-sm transition-colors px-3 py-2 rounded ${
                    pathname === "/live-matches" ? "text-orange-400 font-medium" : "text-gray-300 hover:text-white"
                  }`}
                >
                  실시간 매치
                </Link>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button className="text-sm text-gray-300 hover:text-white transition-colors px-3 py-2 rounded flex items-center space-x-1">
                      <span>악질유저 관리</span>
                      <ChevronDown className="h-3 w-3" />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="bg-gray-800 border-gray-700">
                    <DropdownMenuItem
                      className="text-gray-300 hover:text-white hover:bg-gray-700 cursor-pointer"
                      onClick={() => setShowReportModal(true)}
                    >
                      악질유저 제보
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-gray-300 hover:text-white hover:bg-gray-700">
                      <Link href="/reports" className="w-full">
                        제보결과
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-gray-300 hover:text-white hover:bg-gray-700">
                      <Link href="/blocklist" className="w-full">
                        차단목록
                      </Link>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                <Link
                  href="/stats"
                  className={`text-sm transition-colors px-3 py-2 rounded ${
                    pathname === "/stats" ? "text-orange-400 font-medium" : "text-gray-300 hover:text-white"
                  }`}
                >
                  통계
                </Link>
              </nav>
            </div>

            <div className="flex items-center space-x-3">
              <PlayerSearchDropdown variant="header" placeholder="플레이어 검색" />

              <Button
                variant="ghost"
                size="icon"
                className="text-gray-300 hover:text-white hover:bg-gray-800 rounded-md h-9 w-9"
              >
                <Globe className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <ReportModal isOpen={showReportModal} onClose={() => setShowReportModal(false)} />
    </>
  )
}

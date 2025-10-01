import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Open_Sans } from "next/font/google"
// import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

import Header from "@/components/header"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans-heading",
  display: "swap",
})

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-sans-body",
  display: "swap",
})

export const metadata: Metadata = {
  title: "TK8Now - 철권 8 전적 사이트",
  description: "철권 8 플레이어 전적과 랭킹 정보를 확인하세요",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${inter.variable} ${openSans.variable}`}>
        <Header />
        <Suspense fallback={null}>{children}</Suspense>
        {/* <Analytics /> */}
      </body>
    </html>
  )
}

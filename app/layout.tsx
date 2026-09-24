import type React from "react"
import type { Metadata } from "next"
import { Caveat, Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
})

const caveat = Caveat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-hand",
})

export const metadata: Metadata = {
  title: "Ashwin Adhikari — QA Engineer",
  description:
    "Portfolio of Ashwin Adhikari, a software QA engineer focused on manual testing, API testing, automation, and continuous learning.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={caveat.variable}>
      <body className={inter.className}>{children}</body>
    </html>
  )
}

import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { LayoutWrapper } from "@/components/layout-wrapper"
import { Suspense } from "react"
import "./globals.css"

const geistSans = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
})

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
})

export const metadata: Metadata = {
  title: "Design & Engineering Portfolio",
  description: "Academic project portfolio for design and engineering activities",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${geistSans.className} font-sans antialiased`}>
        <Suspense fallback={<div className="flex h-screen bg-background"><aside className="w-72 bg-sidebar border-r border-sidebar-border" /><main className="flex-1" /></div>}>
          <LayoutWrapper>
            {children}
          </LayoutWrapper>
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}

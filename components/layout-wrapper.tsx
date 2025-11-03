"use client"

import { usePathname, useSearchParams } from "next/navigation"
import { Sidebar } from "@/components/sidebar"

export function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  
  // Determine active activity from URL
  const activeActivity = pathname === "/activities" 
    ? parseInt(searchParams.get("id") || "1")
    : 0

  return (
    <div className="flex h-screen bg-background">
      <Sidebar activeActivity={activeActivity} />
      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  )
}


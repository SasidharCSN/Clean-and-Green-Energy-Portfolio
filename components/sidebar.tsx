"use client"

import Link from "next/link"
import { Zap, Waves, Factory, Thermometer, Calendar, ArrowRight, GraduationCap } from "lucide-react"

interface SidebarProps {
  activeActivity: number
}

export function Sidebar({ activeActivity }: SidebarProps) {
  const activities = [
    { name: "Activity 1", subtitle: "Tidal Power Plant", icon: Waves, color: "from-blue-400 to-cyan-400" },
    { name: "Activity 2", subtitle: "Biomass Biogas", icon: Factory, color: "from-green-400 to-emerald-400" },
    { name: "Activity 3", subtitle: "OTEC", icon: Thermometer, color: "from-purple-400 to-pink-400" },
  ]

  return (
    <aside className="w-80 bg-sidebar/95 backdrop-blur-xl text-sidebar-foreground border-r border-sidebar-border/50 h-screen flex flex-col p-8 sticky top-0 shadow-2xl relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-accent/5 via-transparent to-accent/5 opacity-50"></div>
      
      {/* Animated background pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="relative z-10 flex flex-col h-full">
        {/* Header */}
        <div className="mb-12 group">
          <Link href="/" className="inline-block">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-gradient-to-br from-accent/20 to-accent/10 border border-accent/20 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                <Zap className="w-5 h-5 text-accent" />
              </div>
              <h1 className="text-3xl font-extrabold text-sidebar-foreground tracking-tight hover:text-accent transition-all duration-300 cursor-pointer transform hover:scale-105">
                Portfolio
              </h1>
            </div>
          </Link>
          <div className="flex items-center gap-2">
            <div className="h-1.5 w-12 bg-gradient-to-r from-accent to-accent/50 rounded-full shadow-lg shadow-accent/50 group-hover:w-20 transition-all duration-500"></div>
            <div className="h-1 w-2 bg-accent/60 rounded-full"></div>
          </div>
          <p className="text-xs text-muted-foreground mt-4 font-medium">Clean & Green Energy</p>
        </div>

        {/* Navigation */}
        <nav className="space-y-3 flex-1">
          {activities.map((activity, index) => {
            const Icon = activity.icon
            const isActive = activeActivity === index + 1
            return (
              <Link
                key={index + 1}
                href={`/activities?id=${index + 1}`}
                className={`block w-full text-left font-semibold transition-all duration-500 py-4 px-5 rounded-xl relative overflow-hidden group ${
                  isActive
                    ? "bg-gradient-to-r from-accent to-accent/80 text-accent-foreground shadow-2xl shadow-accent/40 scale-[1.02] border-2 border-accent/50"
                    : "text-sidebar-foreground hover:bg-sidebar-accent/20 border-2 border-transparent hover:border-accent/30 hover:shadow-lg hover:shadow-accent/10 hover:scale-[1.02] bg-card/30 backdrop-blur-sm"
                }`}
              >
                {/* Active state gradient */}
                {isActive && (
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent animate-pulse"></div>
                )}
                
                {/* Hover gradient effect */}
                <div className={`absolute inset-0 bg-gradient-to-r ${activity.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>

                <div className="relative z-10">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div className="flex items-center gap-3 flex-1">
                      <div className={`p-2.5 rounded-lg transition-all duration-300 ${
                        isActive 
                          ? 'bg-accent-foreground/20 scale-110 rotate-3' 
                          : 'bg-sidebar-accent/20 group-hover:bg-accent/20 group-hover:scale-110 group-hover:rotate-3'
                      }`}>
                        <Icon className={`w-5 h-5 transition-colors duration-300 ${
                          isActive ? 'text-accent-foreground' : 'text-sidebar-foreground group-hover:text-accent'
                        }`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-bold text-base flex items-center gap-2">
                          {isActive && (
                            <span className="w-2 h-2 rounded-full bg-accent-foreground animate-pulse"></span>
                          )}
                          {activity.name}
                        </div>
                      </div>
                    </div>
                    <ArrowRight className={`w-4 h-4 transition-all duration-300 ${
                      isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0'
                    }`} />
                  </div>
                  <div className={`text-sm mt-2 transition-all duration-300 ${
                    isActive ? 'opacity-100 font-medium' : 'opacity-70 group-hover:opacity-100'
                  }`}>
                    {activity.subtitle}
                  </div>
                </div>

                {/* Active indicator line */}
                {isActive && (
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-accent-foreground/30 via-accent-foreground to-accent-foreground/30"></div>
                )}
              </Link>
            )
          })}
        </nav>

        {/* Footer */}
        <div className="border-t border-sidebar-border/50 pt-6 space-y-3 group hover:border-accent/50 transition-colors duration-300">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-muted-foreground group-hover:text-accent transition-colors duration-300" />
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">@Clean and Green Energy</p>
          </div>
        </div>
      </div>
    </aside>
  )
}

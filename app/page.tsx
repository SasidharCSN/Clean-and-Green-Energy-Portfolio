"use client"

import { useEffect, useState } from "react"
import { GraduationCap, User, Hash, BookOpen, Calendar } from "lucide-react"

export default function Home() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const infoItems = [
    { icon: User, label: "Name", value: "Chiruvolu Sai Naga Sasidhar", color: "text-blue-400" },
    { icon: Hash, label: "Registration Number", value: "RA2311032010049", color: "text-green-400" },
    { icon: BookOpen, label: "Section", value: "Z-2", color: "text-yellow-400" },
    { icon: GraduationCap, label: "Branch", value: "CSE (IoT)", color: "text-purple-400" },
    { icon: BookOpen, label: "Course Title", value: "Clean & Green Energy", color: "text-cyan-400" },
    { icon: Hash, label: "Course Code", value: "21EEO307T", color: "text-pink-400" },
  ]

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-8 relative overflow-hidden">
      {/* Animated background grid pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(to right, white 1px, transparent 1px),
                           linear-gradient(to bottom, white 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-[500px] h-[500px] bg-accent/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-accent/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className={`max-w-5xl w-full relative z-10 transition-all duration-1000 ${
        mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}>
        {/* Main Title Section */}
        <div className="text-center mb-16">
          <div className="inline-block mb-6">
            <div className="relative">
              <h1 className="text-7xl md:text-8xl font-extrabold text-foreground tracking-tight mb-4">
                Clean & Green
              </h1>
              <div className="absolute -bottom-2 left-0 right-0 h-3 bg-accent/30 blur-xl"></div>
            </div>
            <div className="relative mt-2">
              <h2 className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-foreground via-foreground/80 to-foreground/60 bg-clip-text text-transparent">
                Energy Portfolio
              </h2>
              <div className="absolute -bottom-2 left-1/4 right-1/4 h-2 bg-accent/40 blur-lg"></div>
            </div>
            <div className="flex items-center justify-center gap-2 mt-8">
              <div className="h-1.5 w-16 bg-accent rounded-full shadow-lg shadow-accent/50"></div>
              <div className="h-1.5 w-8 bg-accent/60 rounded-full"></div>
              <div className="h-1.5 w-16 bg-accent rounded-full shadow-lg shadow-accent/50"></div>
            </div>
          </div>
        </div>

        {/* Student Information Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {infoItems.map((item, index) => {
            const Icon = item.icon
            return (
              <div 
                key={index}
                className="group relative bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl p-6 hover:border-accent/50 hover:shadow-2xl hover:shadow-accent/10 hover:-translate-y-2 transition-all duration-500 cursor-pointer overflow-hidden"
                style={{ 
                  animationDelay: `${200 + index * 100}ms`,
                  animation: mounted ? 'fadeInUp 0.6s ease-out forwards' : 'none'
                }}
              >
                {/* Animated background gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent/0 via-accent/0 to-accent/0 group-hover:from-accent/5 group-hover:via-accent/5 group-hover:to-accent/10 transition-all duration-500"></div>
                
                {/* Content */}
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`p-3 rounded-xl bg-accent/10 ${item.color} group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="h-px flex-1 bg-gradient-to-r from-border to-transparent group-hover:from-accent/50 transition-colors duration-300"></div>
                  </div>
                  
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      {item.label}
                    </p>
                    <p className="text-lg font-bold text-foreground group-hover:text-accent transition-colors duration-300">
                      {item.value}
                    </p>
                  </div>

                  {/* Hover effect indicator */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Decorative bottom element */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-4 px-8 py-4 bg-card/30 backdrop-blur-sm border border-border/50 rounded-full">
            <Calendar className="w-5 h-5 text-accent animate-pulse" />
            <span className="text-sm text-muted-foreground">Academic Portfolio • 2024</span>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  )
}

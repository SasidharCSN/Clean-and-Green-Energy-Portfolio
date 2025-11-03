"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Upload, Zap, ArrowRight, Sparkles, FileImage } from "lucide-react"

interface ActivityPageProps {
  activity: {
    id: number
    title: string
    description: string
    diagramDescription: string
    explanation: {
      source: string
      conversion: string
      output: string
      realWorld: string
    }
  }
}

export default function ActivityPage({ activity }: ActivityPageProps) {
  const storageKey = `activity-image-${activity.id}`
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  
  // Default diagrams based on activity ID
  const defaultDiagram = activity.id === 1 ? 'tidal' : activity.id === 2 ? 'biomass' : 'otec'

  // Load saved image for this specific activity when activity.id changes
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedImage = localStorage.getItem(storageKey)
      if (savedImage) {
        setUploadedImage(savedImage)
      } else {
        // Clear the image if this activity doesn't have one saved
        setUploadedImage(null)
      }
    }
  }, [activity.id, storageKey])

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        const imageData = event.target?.result as string
        setUploadedImage(imageData)
        // Save to localStorage keyed by activity ID
        if (typeof window !== 'undefined') {
          localStorage.setItem(storageKey, imageData)
        }
      }
      reader.readAsDataURL(file)
    }
  }

  const renderDefaultDiagram = () => {
    if (activity.id === 3) {
      // OTEC System Diagram
      return (
        <div className="w-full bg-card rounded-lg p-8">
          <svg viewBox="0 0 600 700" className="w-full h-auto">
            {/* Warm Surface Seawater */}
            <rect x="200" y="20" width="200" height="60" rx="8" fill="oklch(0.7 0.1 200)" stroke="oklch(1 0 0)" strokeWidth="2"/>
            <text x="300" y="45" textAnchor="middle" className="fill-foreground font-semibold">Warm Surface Seawater</text>
            <text x="300" y="65" textAnchor="middle" className="fill-foreground text-sm">25-28°C</text>
            <path d="M 300 80 L 300 120" stroke="oklch(1 0 0)" strokeWidth="3" markerEnd="url(#arrowhead)"/>
            
            {/* Evaporator */}
            <rect x="150" y="140" width="130" height="80" rx="8" fill="oklch(0.8 0.05 220)" stroke="oklch(1 0 0)" strokeWidth="2"/>
            <text x="215" y="165" textAnchor="middle" className="fill-foreground font-semibold">Evaporator</text>
            <text x="215" y="185" textAnchor="middle" className="fill-foreground text-xs">(Vaporizes</text>
            <text x="215" y="200" textAnchor="middle" className="fill-foreground text-xs">working fluid)</text>
            <path d="M 215 220 L 215 260" stroke="oklch(1 0 0)" strokeWidth="2" markerEnd="url(#arrowhead)"/>
            
            {/* Turbine */}
            <rect x="320" y="140" width="130" height="80" rx="8" fill="oklch(0.8 0.05 220)" stroke="oklch(1 0 0)" strokeWidth="2"/>
            <text x="385" y="165" textAnchor="middle" className="fill-foreground font-semibold">Turbine</text>
            <text x="385" y="185" textAnchor="middle" className="fill-foreground text-xs">Drives</text>
            <text x="385" y="200" textAnchor="middle" className="fill-foreground text-xs">Generator</text>
            <path d="M 385 220 L 385 260" stroke="oklch(1 0 0)" strokeWidth="2" markerEnd="url(#arrowhead)"/>
            
            {/* Condenser */}
            <rect x="150" y="280" width="130" height="80" rx="8" fill="oklch(0.4 0.05 220)" stroke="oklch(1 0 0)" strokeWidth="2"/>
            <text x="215" y="305" textAnchor="middle" className="fill-foreground font-semibold">Condenser</text>
            <text x="215" y="325" textAnchor="middle" className="fill-foreground text-xs">Cooled by</text>
            <text x="215" y="340" textAnchor="middle" className="fill-foreground text-xs">Deep Seawater (5°C)</text>
            <path d="M 215 360 L 215 400" stroke="oklch(1 0 0)" strokeWidth="2" markerEnd="url(#arrowhead)"/>
            
            {/* Generator */}
            <rect x="320" y="280" width="130" height="80" rx="8" fill="oklch(0.4 0.05 220)" stroke="oklch(1 0 0)" strokeWidth="2"/>
            <text x="385" y="305" textAnchor="middle" className="fill-foreground font-semibold">Generator</text>
            <text x="385" y="325" textAnchor="middle" className="fill-foreground text-xs">Produces</text>
            <text x="385" y="340" textAnchor="middle" className="fill-foreground text-xs">Electricity</text>
            <path d="M 385 360 L 385 400" stroke="oklch(1 0 0)" strokeWidth="2" markerEnd="url(#arrowhead)"/>
            
            {/* Connection arrow from evaporator to turbine */}
            <path d="M 280 180 L 320 180" stroke="oklch(1 0 0)" strokeWidth="2" markerEnd="url(#arrowhead)"/>
            {/* Return connection from condenser */}
            <path d="M 280 320 L 320 320" stroke="oklch(0.7 0.1 200)" strokeWidth="2" strokeDasharray="5,5" markerEnd="url(#arrowhead)"/>
            
            {/* Cold Deep Seawater */}
            <rect x="350" y="500" width="180" height="30" rx="6" fill="oklch(0.3 0.05 220)" stroke="oklch(1 0 0)" strokeWidth="2"/>
            <text x="440" y="520" textAnchor="middle" className="fill-foreground font-semibold">Cold Deep Seawater</text>
            <line x1="440" y1="430" x2="440" y2="500" stroke="oklch(0.3 0.05 220)" strokeWidth="2"/>
            
            {/* Clean Electricity Output */}
            <rect x="200" y="620" width="200" height="60" rx="8" fill="oklch(0.9 0.15 100)" stroke="oklch(1 0 0)" strokeWidth="3"/>
            <text x="300" y="645" textAnchor="middle" className="fill-foreground font-bold text-lg">Clean Electricity Output</text>
            <text x="300" y="665" textAnchor="middle" className="fill-foreground text-sm font-semibold">24/7 Continuous Power</text>
            
            {/* Arrow markers */}
            <defs>
              <marker id="arrowhead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                <polygon points="0 0, 10 3, 0 6" className="fill-foreground"/>
              </marker>
            </defs>
          </svg>
        </div>
      )
    }
    return null
  }

  return (
    <div className="p-12 max-w-5xl mx-auto animate-in fade-in duration-700 relative">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-[0.015] pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
          backgroundSize: '60px 60px'
        }}></div>
      </div>

      <div className="relative z-10">
        {/* Header */}
        <div className="mb-16 group">
          <div className="flex items-center gap-4 mb-6">
            <div className="p-3 rounded-xl bg-gradient-to-br from-accent/20 to-accent/10 border border-accent/20 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
              <Zap className="w-6 h-6 text-accent" />
            </div>
            <div className="flex-1">
              <h1 className="text-5xl md:text-6xl font-extrabold text-foreground mb-3 bg-gradient-to-r from-foreground via-foreground/90 to-foreground/70 bg-clip-text text-transparent">
                {activity.title}
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-4 leading-relaxed font-medium">
                {activity.description}
              </p>
              <div className="flex items-center gap-3">
                <div className="h-2 w-24 bg-gradient-to-r from-accent to-accent/60 rounded-full shadow-lg shadow-accent/50 group-hover:w-40 transition-all duration-500"></div>
                <Sparkles className="w-4 h-4 text-accent animate-pulse" />
              </div>
            </div>
          </div>
        </div>

        {/* Diagram Section */}
        <section className="mb-20">
          <div className="mb-8">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-2 rounded-lg bg-accent/10 border border-accent/20">
                <FileImage className="w-5 h-5 text-accent" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-2 flex items-center gap-3">
                  Block Diagram & Architecture
                </h2>
                <p className="text-muted-foreground">Upload or create your system architecture diagram</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-accent/40 bg-card/50 backdrop-blur-sm p-8 md:p-12 transition-all duration-500 hover:border-accent/80 hover:bg-accent/10 hover:shadow-2xl hover:shadow-accent/20 group relative overflow-hidden">
            {/* Animated background */}
            <div className="absolute inset-0 bg-gradient-to-br from-accent/0 via-accent/0 to-accent/0 group-hover:from-accent/5 group-hover:via-accent/5 group-hover:to-accent/10 transition-all duration-500"></div>
            
            {uploadedImage ? (
              <div className="relative rounded-xl overflow-hidden bg-muted group-hover:scale-[1.02] transition-transform duration-500 shadow-2xl">
                <img
                  src={uploadedImage || "/placeholder.svg"}
                  alt="Uploaded diagram"
                  className="w-full h-auto max-h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute top-4 right-4 p-2 bg-accent/90 backdrop-blur-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <FileImage className="w-4 h-4 text-accent-foreground" />
                </div>
              </div>
            ) : (
              <div>
                {renderDefaultDiagram()}
                <label className="block cursor-pointer mt-8 group/upload">
                  <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                  <div className="flex flex-col items-center justify-center py-8 gap-4 border border-border rounded-xl bg-card/30 backdrop-blur-sm transition-all duration-300 group-hover/upload:border-accent/50 group-hover/upload:bg-accent/5 group-hover/upload:scale-[1.02]">
                    <div className="p-4 bg-gradient-to-br from-accent/20 to-accent/10 rounded-2xl group-hover/upload:bg-accent/30 group-hover/upload:scale-110 group-hover/upload:rotate-3 transition-all duration-300 group-hover/upload:shadow-xl group-hover/upload:shadow-accent/30 border border-accent/20">
                      <Upload className="w-8 h-8 text-accent group-hover/upload:rotate-12 transition-transform duration-300" />
                    </div>
                    <div className="text-center space-y-2">
                      <p className="text-foreground font-semibold text-base group-hover/upload:text-accent transition-colors duration-300 flex items-center justify-center gap-2">
                        <ArrowRight className="w-4 h-4 group-hover/upload:translate-x-1 transition-transform duration-300" />
                        Upload your own diagram
                      </p>
                      <p className="text-muted-foreground text-sm">PNG, JPG, or GIF (max 5MB)</p>
                    </div>
                  </div>
                </label>
              </div>
            )}
          </div>
        </section>

        {/* Explanation Section */}
        <section className="mb-16 space-y-6">
          <div className="flex items-center gap-4 mb-8">
            <div className="p-2 rounded-lg bg-accent/10 border border-accent/20">
              <Sparkles className="w-5 h-5 text-accent" />
            </div>
            <h2 className="text-3xl font-bold text-foreground">
              Explanation & Analysis
            </h2>
            <div className="flex-1 h-px bg-gradient-to-r from-accent/50 via-accent/20 to-transparent"></div>
          </div>

          <div className="grid gap-6">
            {/* Source of Energy */}
            <div className="group relative space-y-4 p-8 rounded-2xl border-2 border-border/50 bg-card/50 backdrop-blur-sm hover:border-accent/50 hover:bg-accent/10 hover:shadow-2xl hover:shadow-accent/10 hover:-translate-y-1 transition-all duration-500 overflow-hidden cursor-pointer">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/0 via-accent/0 to-accent/0 group-hover:from-accent/5 group-hover:via-accent/5 group-hover:to-accent/10 transition-all duration-500"></div>
              <div className="relative z-10">
                <h3 className="text-2xl font-bold text-foreground flex items-center gap-3 mb-4 group-hover:text-accent transition-colors duration-300">
                  <div className="p-2 rounded-lg bg-accent/20 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                    <Zap className="w-5 h-5 text-accent" />
                  </div>
                  Source of energy
                </h3>
                <p className="text-foreground leading-relaxed text-lg pl-12 group-hover:translate-x-2 transition-transform duration-300">
                  {activity.explanation.source}
                </p>
              </div>
            </div>

            {/* Conversion Process */}
            <div className="group relative space-y-4 p-8 rounded-2xl border-2 border-border/50 bg-card/50 backdrop-blur-sm hover:border-accent/50 hover:bg-accent/10 hover:shadow-2xl hover:shadow-accent/10 hover:-translate-y-1 transition-all duration-500 overflow-hidden cursor-pointer">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/0 via-accent/0 to-accent/0 group-hover:from-accent/5 group-hover:via-accent/5 group-hover:to-accent/10 transition-all duration-500"></div>
              <div className="relative z-10">
                <h3 className="text-2xl font-bold text-foreground flex items-center gap-3 mb-4 group-hover:text-accent transition-colors duration-300">
                  <div className="p-2 rounded-lg bg-accent/20 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                    <ArrowRight className="w-5 h-5 text-accent" />
                  </div>
                  Conversion process
                </h3>
                <p className="text-foreground leading-relaxed text-lg pl-12 group-hover:translate-x-2 transition-transform duration-300">
                  {activity.explanation.conversion}
                </p>
              </div>
            </div>

            {/* Output/Utilization */}
            <div className="group relative space-y-4 p-8 rounded-2xl border-2 border-border/50 bg-card/50 backdrop-blur-sm hover:border-accent/50 hover:bg-accent/10 hover:shadow-2xl hover:shadow-accent/10 hover:-translate-y-1 transition-all duration-500 overflow-hidden cursor-pointer">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/0 via-accent/0 to-accent/0 group-hover:from-accent/5 group-hover:via-accent/5 group-hover:to-accent/10 transition-all duration-500"></div>
              <div className="relative z-10">
                <h3 className="text-2xl font-bold text-foreground flex items-center gap-3 mb-4 group-hover:text-accent transition-colors duration-300">
                  <div className="p-2 rounded-lg bg-accent/20 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                    <Sparkles className="w-5 h-5 text-accent" />
                  </div>
                  Output/utilization
                </h3>
                <p className="text-foreground leading-relaxed text-lg pl-12 group-hover:translate-x-2 transition-transform duration-300">
                  {activity.explanation.output}
                </p>
              </div>
            </div>

            {/* Real-world Application Relevance */}
            <div className="group relative space-y-4 p-8 rounded-2xl border-2 border-border/50 bg-card/50 backdrop-blur-sm hover:border-accent/50 hover:bg-accent/10 hover:shadow-2xl hover:shadow-accent/10 hover:-translate-y-1 transition-all duration-500 overflow-hidden cursor-pointer">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/0 via-accent/0 to-accent/0 group-hover:from-accent/5 group-hover:via-accent/5 group-hover:to-accent/10 transition-all duration-500"></div>
              <div className="relative z-10">
                <h3 className="text-2xl font-bold text-foreground flex items-center gap-3 mb-4 group-hover:text-accent transition-colors duration-300">
                  <div className="p-2 rounded-lg bg-accent/20 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                    <FileImage className="w-5 h-5 text-accent" />
                  </div>
                  Real-world application relevance
                </h3>
                <p className="text-foreground leading-relaxed text-lg pl-12 group-hover:translate-x-2 transition-transform duration-300">
                  {activity.explanation.realWorld}
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

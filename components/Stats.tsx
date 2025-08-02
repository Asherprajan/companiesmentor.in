"use client"

import { useState, useEffect } from "react"
import { Users, TrendingUp, CheckCircle, Star, Sparkles } from "lucide-react"

interface HeroStats {
  value: string
  label: string
  icon: React.ComponentType<{ className?: string }>
}

// Color theme: blue, indigo, purple, yellow, green, white (same as Hero)
const stats: HeroStats[] = [
  { value: "500+", label: "Happy Clients", icon: Users },
  { value: "95%", label: "Success Rate", icon: TrendingUp },
  { value: "24/7", label: "Support", icon: CheckCircle },
]

function StatCard({ stat }: { stat: HeroStats }) {
  const Icon = stat.icon
  return (
    <div className="text-center group">
      <div className="flex items-center justify-center w-8 h-8 sm:w-12 sm:h-12 bg-gradient-to-br from-blue-500/20 to-purple-500/20 backdrop-blur-sm rounded-lg sm:rounded-xl mx-auto mb-2 sm:mb-3 group-hover:scale-110 transition-transform duration-300">
        <Icon className="w-4 h-4 sm:w-6 sm:h-6 text-blue-400" />
      </div>
      <div className="text-lg sm:text-2xl font-bold text-white mb-1">{stat.value}</div>
      <div className="text-xs sm:text-sm text-white/70 leading-tight">{stat.label}</div>
    </div>
  )
}

export default function Stats() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section
      className="relative py-16 sm:py-24 bg-gradient-to-br from-blue-900 via-blue-900 to-indigo-900 overflow-hidden"
      aria-labelledby="stats-heading"
    >
      {/* Enhanced Animated Background - Matching Hero */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.15),transparent_50%)]" />
        <div className="absolute top-0 left-0 w-full h-full">
          <div className={`absolute top-10 left-4 sm:top-20 sm:left-10 w-48 h-48 sm:w-72 sm:h-72 bg-gradient-to-br from-blue-500/30 to-purple-500/30 rounded-full blur-3xl transition-all duration-1000 ${
            isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
          }`} />
          <div className={`absolute top-20 right-4 sm:top-40 sm:right-20 w-64 h-64 sm:w-96 sm:h-96 bg-gradient-to-br from-indigo-500/30 to-blue-500/30 rounded-full blur-3xl transition-all duration-1000 delay-300 ${
            isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
          }`} />
          <div className={`absolute bottom-10 left-1/4 sm:bottom-20 w-56 h-56 sm:w-80 sm:h-80 bg-gradient-to-br from-purple-500/30 to-indigo-500/30 rounded-full blur-3xl transition-all duration-1000 delay-600 ${
            isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
          }`} />
        </div>
      </div>

      {/* Enhanced Floating Elements - Matching Hero */}
      <div className="absolute inset-0 pointer-events-none">
        <div className={`absolute top-10 left-4 md:left-20 transition-all duration-1000 delay-500 hidden md:block ${
          isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 border border-white/20 shadow-lg">
            <Star className="w-4 h-4 text-yellow-400 fill-current" />
            <span className="text-white text-sm font-medium">Trusted by 500+ Companies</span>
          </div>
        </div>
        
        <div className={`absolute top-20 right-4 md:right-20 transition-all duration-1000 delay-700 hidden md:block ${
          isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 border border-white/20 shadow-lg">
            <CheckCircle className="w-4 h-4 text-green-400" />
            <span className="text-white text-sm font-medium">ISO Certified</span>
          </div>
        </div>
      </div>

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className={`mb-10 text-center transition-all duration-1000 delay-200 ${
          isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          {/* Enhanced Header with Badge */}
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
            <Sparkles className="w-4 h-4 text-blue-400" />
            <span className="text-white/90 text-sm font-medium">Our Impact</span>
          </div>
          
          <h2
            id="stats-heading"
            className="text-3xl sm:text-4xl font-bold text-white mb-3 tracking-tight"
          >
            Our Impact in Numbers
          </h2>
          <p className="text-white/80 text-base sm:text-lg max-w-2xl mx-auto">
            We celebrate our journey with you—measured by the trust, results, and support we provide every day.
          </p>
        </div>
        <div className={`grid grid-cols-3 gap-3 sm:gap-6 max-w-2xl mx-auto transition-all duration-1000 delay-800 ${
          isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          {stats.map((stat) => (
            <StatCard key={stat.label} stat={stat} />
          ))}
        </div>
      </div>
    </section>
  )
}
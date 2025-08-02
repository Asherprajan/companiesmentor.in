"use client"

import { useState, useEffect, useCallback } from "react"
import Link from "next/link"
import { ArrowRight, Play, Star, CheckCircle, Users, TrendingUp, Sparkles } from "lucide-react"

interface HeroStats {
  value: string
  label: string
  icon: React.ComponentType<{ className?: string }>
}

const stats: HeroStats[] = [
  { value: "500+", label: "Happy Clients", icon: Users },
  { value: "95%", label: "Success Rate", icon: TrendingUp },
  { value: "24/7", label: "Support", icon: CheckCircle },
]

// Enhanced consultation form with better styling
function ConsultationForm() {
  return (
    <div className="relative">
      {/* Glow effect behind the form */}
      <div className="absolute -inset-1 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-indigo-500/20 rounded-2xl blur-xl" />
      
      <div className="relative bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-6 sm:p-8 shadow-2xl">
        {/* Form Header */}
        <div className="text-center mb-6 sm:mb-8">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full px-4 py-2 mb-4">
            <Sparkles className="w-4 h-4 text-blue-400" />
            <span className="text-white/90 text-sm font-medium">Free Consultation</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">Start Your Journey Today</h3>
          <p className="text-white/70 text-sm">Get expert guidance for your business</p>
        </div>

        {/* Enhanced Form */}
        <form className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="relative">
              <input
                type="text"
                placeholder="First Name"
                className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-200 text-sm"
              />
              <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 opacity-0 hover:opacity-100 transition-opacity duration-200 pointer-events-none" />
            </div>
            <div className="relative">
              <input
                type="text"
                placeholder="Last Name"
                className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-200 text-sm"
              />
              <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-500/10 to-indigo-500/10 opacity-0 hover:opacity-100 transition-opacity duration-200 pointer-events-none" />
            </div>
          </div>

          <div className="relative">
            <input
              type="email"
              placeholder="Email Address"
              className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-200 text-sm"
            />
            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-indigo-500/10 to-blue-500/10 opacity-0 hover:opacity-100 transition-opacity duration-200 pointer-events-none" />
          </div>

          <div className="relative">
            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-200 text-sm"
            />
            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 opacity-0 hover:opacity-100 transition-opacity duration-200 pointer-events-none" />
          </div>

          <div className="relative">
            <select className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-200 text-sm">
              <option value="" className="text-gray-900">Select Business Type</option>
              <option value="startup" className="text-gray-900">Startup</option>
              <option value="sme" className="text-gray-900">Small Business</option>
              <option value="enterprise" className="text-gray-900">Enterprise</option>
            </select>
            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-500/10 to-indigo-500/10 opacity-0 hover:opacity-100 transition-opacity duration-200 pointer-events-none" />
          </div>

          <div className="relative">
            <textarea
              rows={3}
              placeholder="Tell us about your project..."
              className="w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all duration-200 resize-none text-sm"
            />
            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-indigo-500/10 to-blue-500/10 opacity-0 hover:opacity-100 transition-opacity duration-200 pointer-events-none" />
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 text-white font-semibold py-3 rounded-xl hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 transform hover:-translate-y-0.5 text-sm sm:text-base relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative z-10">Get Free Consultation</span>
          </button>
        </form>

        <div className="mt-4 text-center">
          <p className="text-xs text-white/50 flex items-center justify-center">
            <CheckCircle className="w-3 h-3 mr-1" />
            We respect your privacy. Your data is secure.
          </p>
        </div>
      </div>
    </div>
  )
}

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)

  const handleVideoPlay = useCallback(() => {
    setIsPlaying(true)
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900">
      {/* Enhanced Animated Background */}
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

      {/* Enhanced Floating Elements */}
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

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 min-h-screen flex items-center py-16 sm:py-0">
        <div className="w-full max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            
            {/* Left: Enhanced Hero Content */}
            <div className="text-center lg:text-left space-y-6 sm:space-y-8 order-2 lg:order-1">
              
              {/* Enhanced Badge */}
              <div className={`inline-flex items-center space-x-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm rounded-full px-4 py-2 border border-white/20 transition-all duration-1000 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}>
                <div className="w-2 h-2 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full animate-pulse" />
                <span className="text-white/90 text-sm font-medium">Leading Business Solutions</span>
              </div>

              {/* Enhanced Main Heading */}
              <div className="space-y-4 sm:space-y-6">
                <h1 className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight transition-all duration-1000 delay-200 ${
                  isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}>
                  <span className="bg-gradient-to-r from-white via-blue-100 to-indigo-100 bg-clip-text text-transparent">
                    Transform Your
                  </span>
                  <br />
                  <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
                    Business Today
                  </span>
                </h1>

                <p className={`text-base sm:text-lg md:text-xl text-white/80 max-w-2xl mx-auto lg:mx-0 leading-relaxed transition-all duration-1000 delay-400 ${
                  isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}>
                  Unlock your business potential with our comprehensive solutions. 
                  From strategy to execution, we're your trusted partner for growth.
                </p>
              </div>

              {/* Enhanced CTA Buttons */}
              <div className={`flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start transition-all duration-1000 delay-600 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}>
                <Link 
                  href="/contact"
                  className="group inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl hover:shadow-blue-500/25 transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 text-sm sm:text-base relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <span className="relative z-10">Get Started</span>
                  <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform duration-300 relative z-10" />
                </Link>
                
                <button
                  onClick={handleVideoPlay}
                  className="group inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-1 text-sm sm:text-base"
                >
                  <Play className="w-4 h-4 sm:w-5 sm:h-5 mr-2 group-hover:scale-110 transition-transform duration-300" />
                  Watch Demo
                </button>
              </div>

              {/* Enhanced Stats */}
              <div className={`grid grid-cols-3 gap-3 sm:gap-6 pt-6 sm:pt-8 transition-all duration-1000 delay-800 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}>
                {stats.map((stat, index) => {
                  const Icon = stat.icon
                  return (
                    <div key={stat.label} className="text-center group">
                      <div className="flex items-center justify-center w-8 h-8 sm:w-12 sm:h-12 bg-gradient-to-br from-blue-500/20 to-purple-500/20 backdrop-blur-sm rounded-lg sm:rounded-xl mx-auto mb-2 sm:mb-3 group-hover:scale-110 transition-transform duration-300">
                        <Icon className="w-4 h-4 sm:w-6 sm:h-6 text-blue-400" />
                      </div>
                      <div className="text-lg sm:text-2xl font-bold text-white mb-1">{stat.value}</div>
                      <div className="text-xs sm:text-sm text-white/70 leading-tight">{stat.label}</div>
                    </div>
                  )
                })}
              </div>

              {/* Mobile: Enhanced form */}
              <div className="block lg:hidden mt-8">
                <ConsultationForm />
              </div>
            </div>

            {/* Right: Enhanced Visual Element */}
            <div className={`relative transition-all duration-1000 delay-500 order-1 lg:order-2 hidden lg:block ${
              isLoaded ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95'
            }`}>
              
              {/* Enhanced Main Card */}
              <div className="relative">
                <ConsultationForm />
                
                {/* Enhanced Floating Elements */}
                <div className="absolute -top-4 -right-4 w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center shadow-lg hidden sm:flex animate-pulse">
                  <CheckCircle className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                </div>
                <div className="absolute -bottom-4 -left-4 w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center shadow-lg hidden sm:flex animate-pulse">
                  <Star className="w-4 h-4 sm:w-6 sm:h-6 text-white fill-current" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
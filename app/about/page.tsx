import { Users, Target, Award, TrendingUp } from "lucide-react"
import AnimatedCard from "@/components/AnimatedCard"

export default function AboutPage() {
  const values = [
    {
      icon: Target,
      title: "Mission-Driven",
      description:
        "We are committed to empowering businesses with the right guidance and support to achieve sustainable growth.",
    },
    {
      icon: Users,
      title: "Client-Centric",
      description:
        "Every solution is tailored to meet the unique needs and challenges of our clients, ensuring maximum value.",
    },
    {
      icon: Award,
      title: "Excellence",
      description:
        "We maintain the highest standards of quality and professionalism in all our services and interactions.",
    },
    {
      icon: TrendingUp,
      title: "Growth-Focused",
      description:
        "Our strategies are designed to drive long-term success and sustainable business growth for our clients.",
    },
  ]

  const team = [
    {
      name: "Rajesh Gupta",
      role: "Founder & CEO",
      experience: "15+ years in corporate consulting",
      image: "/placeholder.svg?height=300&width=300",
    },
    {
      name: "Priya Mehta",
      role: "Head of Operations",
      experience: "12+ years in business operations",
      image: "/placeholder.svg?height=300&width=300",
    },
    {
      name: "Amit Sharma",
      role: "Legal Advisor",
      experience: "10+ years in corporate law",
      image: "/placeholder.svg?height=300&width=300",
    },
  ]

  return (
    <div className="pt-16 relative bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 min-h-screen overflow-hidden">
      {/* Glassmorphic Animated Background */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-10 left-4 sm:top-20 sm:left-10 w-48 h-48 sm:w-72 sm:h-72 bg-gradient-to-br from-blue-500/30 to-purple-500/30 rounded-full blur-3xl opacity-80" />
        <div className="absolute bottom-10 left-1/4 sm:bottom-20 w-56 h-56 sm:w-80 sm:h-80 bg-gradient-to-br from-purple-500/30 to-indigo-500/30 rounded-full blur-3xl opacity-80" />
        <div className="absolute top-1/2 right-0 w-40 h-40 bg-gradient-to-br from-indigo-500/20 to-blue-500/20 rounded-full blur-2xl opacity-60" />
      </div>

      {/* Our Story */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-white/80">
                <p>
                  Founded in 2015, CompaniesMentor.in emerged from a simple yet powerful vision: to make business
                  registration and corporate services accessible, affordable, and efficient for every entrepreneur.
                </p>
                <p>
                  What started as a small consulting firm has grown into a comprehensive business solutions provider,
                  serving over 1000+ clients across India. Our journey has been marked by continuous innovation,
                  unwavering commitment to quality, and a deep understanding of the challenges faced by startups and
                  SMEs.
                </p>
                <p>
                  Today, we stand as a trusted partner for businesses at every stage of their journey, from initial
                  registration to scaling operations and achieving sustainable growth.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-2 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-indigo-500/20 rounded-2xl blur-xl" />
              <img
                src="/placeholder.svg?height=500&width=600"
                alt="CompaniesMentor.in office"
                className="relative rounded-2xl shadow-2xl border border-white/20 bg-white/10 backdrop-blur-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent mb-4">
              Our Values
            </h2>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <AnimatedCard
                  key={value.title}
                  delay={index * 0.1}
                  className="p-8 text-center bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <Icon className="w-8 h-8 text-blue-400" />
                  </div>
                  <h3 className="text-xl font-semibold bg-gradient-to-r from-blue-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent mb-4">
                    {value.title}
                  </h3>
                  <p className="text-white/70">{value.description}</p>
                </AnimatedCard>
              )
            })}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent mb-4">
              Leadership Team
            </h2>
            <p className="text-xl text-white/70">
              Meet the experts driving our mission forward
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <AnimatedCard
                key={member.name}
                delay={index * 0.1}
                className="p-8 text-center bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              >
                <div className="relative w-32 h-32 mx-auto mb-6">
                  <div className="absolute -inset-1 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full blur-lg" />
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="relative w-32 h-32 rounded-full object-cover border border-white/20 bg-white/10"
                  />
                </div>
                <h3 className="text-xl font-semibold bg-gradient-to-r from-blue-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent mb-2">
                  {member.name}
                </h3>
                <p className="text-blue-300 font-medium mb-2">{member.role}</p>
                <p className="text-white/70 text-sm">{member.experience}</p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance bg-gradient-to-r from-blue-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
              Why Businesses Trust Us
            </h2>
            <p className="text-xl text-white/80 max-w-3xl mx-auto text-balance">
              Our commitment to excellence has made us the preferred choice for thousands of businesses
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                number: "1000+",
                label: "Successful Registrations",
                description: "Companies launched with our support",
              },
              {
                number: "99%",
                label: "Client Satisfaction",
                description: "Based on client feedback and reviews",
              },
              {
                number: "24/7",
                label: "Support Available",
                description: "Round-the-clock assistance when you need it",
              },
            ].map((stat, index) => (
              <AnimatedCard
                key={stat.label}
                delay={index * 0.1}
                className="p-8 text-center bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              >
                <div className="text-4xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{stat.label}</h3>
                <p className="text-white/80">{stat.description}</p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

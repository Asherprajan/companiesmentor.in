import { CheckCircle, Sparkles } from "lucide-react";
import AnimatedCard from "./AnimatedCard";

const features = [
  "Expert team with 10+ years of experience",
  "End-to-end business solutions under one roof",
  "Transparent pricing with no hidden costs",
  "Dedicated support throughout your journey",
  "Fast turnaround time with quality assurance",
  "Post-service support and maintenance",
];

export default function WhyChooseUs() {
  return (
    <section className="relative py-20 sm:py-28 md:py-36 bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_40%,rgba(59,130,246,0.10),transparent_60%)]" />
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-16 left-8 sm:top-24 sm:left-16 w-56 h-56 sm:w-80 sm:h-80 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full blur-3xl" />
          <div className="absolute top-32 right-8 sm:top-48 sm:right-24 w-72 h-72 sm:w-96 sm:h-96 bg-gradient-to-br from-indigo-500/20 to-blue-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-16 left-1/3 sm:bottom-24 w-64 h-64 sm:w-96 sm:h-96 bg-gradient-to-br from-purple-500/20 to-indigo-500/20 rounded-full blur-3xl" />
        </div>
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16 items-center">
          {/* Features Card */}
          <AnimatedCard className="p-8 sm:p-12 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 shadow-2xl">
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span className="text-white/90 text-sm font-medium">Why Choose Us</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-blue-100 to-indigo-100 bg-clip-text text-transparent mb-4 sm:mb-6">
              Why Choose CompaniesMentor.in?
            </h2>
            <div className="space-y-3 sm:space-y-4">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-start space-x-3 sm:space-x-4 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-indigo-500/10 backdrop-blur-sm p-3 sm:p-4 rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-200"
                >
                  <div className="w-7 h-7 sm:w-9 sm:h-9 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 shadow">
                    <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                  </div>
                  <span className="text-base sm:text-lg text-white/90 font-medium leading-relaxed">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </AnimatedCard>

          {/* Illustration Card */}
          <AnimatedCard className="relative overflow-hidden rounded-2xl shadow-2xl bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-indigo-500/10 border border-white/20 flex items-center justify-center min-h-[350px] sm:min-h-[450px]">
            <img
              src="/images/why-choose-us-team.svg"
              alt="Business team collaboration"
              className="rounded-2xl w-full h-full object-cover object-center"
              style={{ minHeight: 350, maxHeight: 500 }}
            />
            {/* Decorative Glow */}
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-gradient-to-br from-blue-500/30 to-purple-500/30 rounded-full blur-2xl opacity-40" />
          </AnimatedCard>
        </div>
      </div>
    </section>
  );
}
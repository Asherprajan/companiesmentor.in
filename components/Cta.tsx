import { Sparkles, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Cta() {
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
        <div className="bg-white/10 backdrop-blur-xl rounded-2xl sm:rounded-3xl border border-white/20 p-8 sm:p-12 md:p-16 shadow-2xl max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
            <Sparkles className="w-4 h-4 text-blue-400" />
            <span className="text-white/90 text-sm font-medium">Get Started Today</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-white via-blue-100 to-indigo-100 bg-clip-text text-transparent mb-4 sm:mb-6">
            Ready to Start Your Business Journey?
          </h2>
          <p className="text-lg sm:text-xl text-white/80 mb-6 sm:mb-8 max-w-2xl mx-auto leading-relaxed">
            Join hundreds of successful businesses who trust us with their corporate needs. Let's build something amazing together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-300 transform hover:-translate-y-1 text-base sm:text-lg group border border-white/20"
            >
              Get Free Consultation
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-1 text-base sm:text-lg"
            >
              View All Services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
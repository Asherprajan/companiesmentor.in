import { Sparkles, Star } from "lucide-react";
import AnimatedCard from "./AnimatedCard";

const testimonials = [
  {
    name: "Rajesh Kumar",
    company: "TechStart Solutions",
    content:
      "CompaniesMentor.in helped us navigate the complex process of company registration seamlessly. Their expertise saved us months of paperwork.",
    rating: 5,
    avatar: "👨‍💼",
  },
  {
    name: "Priya Sharma",
    company: "Green Earth Enterprises",
    content:
      "Excellent service for GST filing and compliance. The team is knowledgeable and always available for support.",
    rating: 5,
    avatar: "👩‍💼",
  },
  {
    name: "Amit Patel",
    company: "Digital Marketing Pro",
    content:
      "Their trademark services were exceptional. Professional, efficient, and cost-effective. Highly recommended!",
    rating: 5,
    avatar: "👨‍💻",
  },
];

export default function Testimonials() {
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
        <div className="text-center mb-12 sm:mb-16">
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span className="text-white/90 text-sm font-medium">Testimonials</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-white via-blue-100 to-indigo-100 bg-clip-text text-transparent mb-3 sm:mb-4">
              What Our Clients Say
            </h2>
            <p className="text-lg sm:text-xl text-white/80 leading-relaxed">
              Success stories from businesses we've helped grow
            </p>
          </div>
   

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          {testimonials.map((testimonial, index) => (
            <AnimatedCard
              key={testimonial.name}
              delay={index * 0.1}
              className="relative p-8 sm:p-10 card-hover bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 group overflow-hidden flex flex-col h-full"
            >
              {/* Floating Glow */}
              <div className="absolute -top-8 -right-8 w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-500 opacity-25 rounded-full blur-2xl group-hover:scale-110 transition-transform duration-300" />

              <div className="flex items-center mb-6">
                <div className="text-3xl sm:text-4xl mr-4">{testimonial.avatar}</div>
                <div className="flex items-center space-x-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-400 fill-current drop-shadow"
                    />
                  ))}
                </div>
              </div>
              <p className="text-base sm:text-lg text-white/90 mb-6 italic leading-relaxed">
                "{testimonial.content}"
              </p>
              <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 backdrop-blur-sm p-4 rounded-xl border border-white/20 mt-auto">
                <div className="font-semibold text-blue-200 text-base sm:text-lg">
                  {testimonial.name}
                </div>
                <div className="text-sm sm:text-base text-white/70">{testimonial.company}</div>
              </div>
            </AnimatedCard>
          ))}
        </div>
      </div>
    </section>
  );
}
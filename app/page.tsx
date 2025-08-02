import Link from "next/link"
import { Star, Sparkles, ArrowRight } from "lucide-react"
import AnimatedCard from "@/components/AnimatedCard"
import Hero from "@/components/Hero"
import Stats from "@/components/Stats"
import Services from "@/components/Services"
import WhyChooseUs from "@/components/WhyChooseUs"
import Testimonials from "@/components/Testimonials"
import Footer from "@/components/Footer"
import Cta from "@/components/Cta"
export default function HomePage() {
  


 

  return (
    <div className="overflow-hidden">
      <Hero />
      <Stats />
      <Services />
      <WhyChooseUs />
      <Testimonials />
      <Cta />
    </div>
  )
}

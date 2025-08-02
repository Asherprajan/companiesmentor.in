"use client"

import {
  Sparkles,
  ArrowRight,
  Building2,
  FileText,
  BadgePercent,
  Barcode,
  Award,
  Briefcase,
} from "lucide-react"
import Link from "next/link"
import AnimatedCard from "@/components/AnimatedCard"

const services = [
  {
    title: "Company Registration",
    description: "Complete assistance for private limited, LLP, and partnership firm registration.",
    icon: Building2, // Building2 for company/office
    color: "from-blue-500 to-blue-600",
    gradient: "from-blue-500/20 to-purple-500/20",
    link: "/services/company-registration",
    features: [
      "Private Limited, LLP, Partnership",
      "End-to-end documentation",
      "Expert legal guidance",
    ],
  },
  {
    title: "GST Filing",
    description: "Expert GST registration, filing, and compliance management services.",
    icon: FileText, // FileText for filing/documents
    color: "from-green-500 to-green-600",
    gradient: "from-green-500/20 to-emerald-500/20",
    link: "/services/gst-filing",
    features: [
      "GST Registration",
      "Monthly/Quarterly Filing",
      "Compliance Alerts",
    ],
  },
  {
    title: "Trademark Services",
    description: "Protect your brand with comprehensive trademark registration and management.",
    icon: BadgePercent, // BadgePercent for trademark/brand
    color: "from-purple-500 to-purple-600",
    gradient: "from-purple-500/20 to-indigo-500/20",
    link: "/services/trademark",
    features: [
      "Trademark Search",
      "Filing & Objection Handling",
      "Renewal & Watch",
    ],
  },
  {
    title: "MSME & Barcode",
    description: "MSME registration and barcode services for your business growth.",
    icon: Barcode, // Barcode for barcode/MSME
    color: "from-orange-500 to-orange-600",
    gradient: "from-orange-500/20 to-red-500/20",
    link: "/services/msme-barcode",
    features: [
      "MSME/Udyam Registration",
      "Barcode Procurement",
      "Growth Advisory",
    ],
  },
  {
    title: "ISO Certification",
    description: "Quality management system certification for enhanced credibility.",
    icon: Award, // Award for certification
    color: "from-indigo-500 to-indigo-600",
    gradient: "from-indigo-500/20 to-blue-500/20",
    link: "/services/iso-certification",
    features: [
      "ISO 9001, 14001, 22000",
      "Audit Preparation",
      "Fast-track Certification",
    ],
  },
  {
    title: "Business Consulting",
    description: "Strategic guidance and mentoring for startups and growing businesses.",
    icon: Briefcase, // Briefcase for consulting/business
    color: "from-teal-500 to-teal-600",
    gradient: "from-teal-500/20 to-cyan-500/20",
    link: "/services/business-consulting",
    features: [
      "Startup Mentoring",
      "Business Planning",
      "Growth Strategy",
    ],
  },
]

export default function Services() {
  return (
    <section className="relative py-20 sm:py-28 md:py-36 bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 overflow-hidden">
      {/* Redesigned Animated Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_40%,rgba(59,130,246,0.10),transparent_60%)]" />
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-16 left-8 sm:top-24 sm:left-16 w-56 h-56 sm:w-80 sm:h-80 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full blur-3xl" />
          <div className="absolute top-32 right-8 sm:top-48 sm:right-24 w-72 h-72 sm:w-96 sm:h-96 bg-gradient-to-br from-indigo-500/20 to-blue-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-16 left-1/3 sm:bottom-24 w-64 h-64 sm:w-96 sm:h-96 bg-gradient-to-br from-purple-500/20 to-indigo-500/20 rounded-full blur-3xl" />
        </div>
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 sm:mb-24 gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm rounded-full px-4 py-2 mb-4">
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span className="text-white/90 text-sm font-medium">Our Services</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-blue-100 to-indigo-100 bg-clip-text text-transparent mb-3">
              Solutions for Every Stage of Your Business
            </h2>
            <p className="text-lg sm:text-xl text-white/80 leading-relaxed">
              From registration to growth, we offer a full suite of business services to help you succeed.
            </p>
          </div>
          <div className="flex-shrink-0">
            <Link
              href="/services"
              className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200 text-base sm:text-lg focus:outline-none focus:ring-2 ring-blue-400 group"
            >
              View All Services
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <AnimatedCard
                key={service.title}
                delay={index * 0.1}
                className="relative flex flex-col h-full p-8 sm:p-10 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 card-hover group overflow-hidden"
              >
                {/* Floating Glow */}
                <div className={`absolute -top-8 -right-8 w-20 h-20 bg-gradient-to-br ${service.color} opacity-25 rounded-full blur-2xl group-hover:scale-110 transition-transform duration-300`} />

                {/* Icon */}
                <div className={`relative z-10 flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-6 bg-gradient-to-br ${service.color} rounded-xl sm:rounded-2xl shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-10 h-10 sm:w-14 sm:h-14 text-white" aria-hidden="true" />
                </div>

                {/* Title */}
                <h3 className="text-xl sm:text-2xl font-semibold bg-gradient-to-r from-blue-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent mb-3">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-base sm:text-lg text-white/80 mb-4 leading-relaxed">{service.description}</p>

                {/* Features List */}
                <ul className="mb-6 flex-1 space-y-2 text-left">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center space-x-2">
                      <span className="inline-block w-2 h-2 rounded-full bg-gradient-to-br from-blue-400 via-purple-400 to-indigo-400 mr-2" />
                      <span className="text-sm sm:text-base text-white/90">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Learn More Button */}
                <Link
                  href={service.link}
                  className="mt-auto inline-flex items-center justify-center px-4 py-2 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 text-white font-semibold rounded-lg shadow hover:shadow-lg hover:shadow-blue-500/25 hover:scale-105 transition-all duration-200 text-sm sm:text-base focus:outline-none focus:ring-2 ring-blue-400 group"
                >
                  Learn More
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                </Link>
              </AnimatedCard>
            );
          })}
        </div>
      </div>
    </section>
  )
}
import { CheckCircle, ArrowRight } from "lucide-react"
import Link from "next/link"
import AnimatedCard from "@/components/AnimatedCard"

export default function ServicesPage() {
  const services = [
    {
      title: "Company Registration",
      description: "Complete assistance for all types of business registrations",
      features: [
        "Private Limited Company Registration",
        "Limited Liability Partnership (LLP)",
        "Partnership Firm Registration",
        "Sole Proprietorship Setup",
        "One Person Company (OPC)",
        "Section 8 Company Registration",
      ],
      price: "Starting from ₹6,999",
      popular: true,
    },
    {
      title: "GST Services",
      description: "Comprehensive GST registration and compliance solutions",
      features: [
        "GST Registration",
        "Monthly GST Filing",
        "GST Return Preparation",
        "Input Tax Credit Management",
        "GST Audit Support",
        "GST Compliance Consulting",
      ],
      price: "Starting from ₹2,999",
      popular: false,
    },
    {
      title: "Trademark & IP",
      description: "Protect your brand with comprehensive IP services",
      features: [
        "Trademark Registration",
        "Trademark Search & Analysis",
        "Copyright Registration",
        "Patent Filing Support",
        "Design Registration",
        "IP Portfolio Management",
      ],
      price: "Starting from ₹4,999",
      popular: false,
    },
    {
      title: "MSME & Certifications",
      description: "Government registrations and quality certifications",
      features: [
        "MSME/Udyam Registration",
        "Import Export Code (IEC)",
        "Professional Tax Registration",
        "Shop & Establishment License",
        "FSSAI License",
        "Digital Signature Certificate",
      ],
      price: "Starting from ₹1,999",
      popular: false,
    },
    {
      title: "ISO Certification",
      description: "Quality management system certifications",
      features: [
        "ISO 9001:2015 Certification",
        "ISO 14001:2015 Certification",
        "ISO 45001:2018 Certification",
        "ISO 27001:2013 Certification",
        "Documentation Support",
        "Audit Preparation",
      ],
      price: "Starting from ₹15,999",
      popular: false,
    },
    {
      title: "Business Consulting",
      description: "Strategic guidance for business growth and development",
      features: [
        "Business Plan Development",
        "Financial Planning & Analysis",
        "Market Research & Analysis",
        "Compliance Advisory",
        "Growth Strategy Consulting",
        "Investor Pitch Preparation",
      ],
      price: "Starting from ₹9,999",
      popular: false,
    },
  ]

  const additionalServices = [
    "Annual Compliance Services",
    "Accounting & Bookkeeping",
    "Tax Planning & Filing",
    "Legal Documentation",
    "Business Valuation",
    "Due Diligence Support",
    "Merger & Acquisition Support",
    "Corporate Restructuring",
  ]

  return (
    <div className="pt-16 relative bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 min-h-screen overflow-hidden">
      {/* Glassmorphic Animated Background */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-10 left-4 sm:top-20 sm:left-10 w-48 h-48 sm:w-72 sm:h-72 bg-gradient-to-br from-blue-500/30 to-purple-500/30 rounded-full blur-3xl opacity-80" />
        <div className="absolute bottom-10 left-1/4 sm:bottom-20 w-56 h-56 sm:w-80 sm:h-80 bg-gradient-to-br from-purple-500/30 to-indigo-500/30 rounded-full blur-3xl opacity-80" />
        <div className="absolute top-1/2 right-0 w-40 h-40 bg-gradient-to-br from-indigo-500/20 to-blue-500/20 rounded-full blur-2xl opacity-60" />
      </div>

      {/* Hero Section */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
              Our Services
            </h1>
            <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto">
              Comprehensive business solutions designed to support your growth at every stage
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <AnimatedCard
                key={service.title}
                delay={index * 0.1}
                className={`p-8 relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl ${
                  service.popular ? "ring-2 ring-orange-400 border-orange-400" : ""
                }`}
              >
                {service.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                    <span className="bg-gradient-to-r from-orange-400 to-orange-500 text-white px-4 py-1 rounded-full text-sm font-semibold shadow-lg">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent mb-2">
                    {service.title}
                  </h3>
                  <p className="text-white/80 mb-4">{service.description}</p>
                  <div className="text-2xl font-bold text-orange-400">{service.price}</div>
                </div>

                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start space-x-3">
                      <CheckCircle className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                      <span className="text-white/90 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/contact"
                  className={`w-full inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                    service.popular
                      ? "bg-gradient-to-r from-orange-400 to-orange-500 hover:from-orange-500 hover:to-orange-400 text-white focus:ring-orange-400"
                      : "bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white focus:ring-blue-500"
                  }`}
                >
                  Get Started
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent mb-4">
              Additional Services
            </h2>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              We also provide specialized services to meet your unique business requirements
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalServices.map((service, index) => (
              <AnimatedCard
                key={service}
                delay={index * 0.05}
                className="p-6 text-center bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              >
                <h3 className="font-semibold bg-gradient-to-r from-blue-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent mb-2">
                  {service}
                </h3>
                <Link
                  href="/contact"
                  className="text-orange-400 text-sm hover:underline focus:outline-none focus:ring-2 focus:ring-orange-400 rounded"
                >
                  Learn More →
                </Link>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent mb-4">
              Our Process
            </h2>
            <p className="text-xl text-white/70">Simple, transparent, and efficient - here's how we work</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Consultation",
                description: "Free consultation to understand your requirements and recommend the best solutions.",
              },
              {
                step: "02",
                title: "Documentation",
                description: "We help you prepare and organize all necessary documents for your application.",
              },
              {
                step: "03",
                title: "Filing & Processing",
                description: "Our experts handle all filing procedures and follow up with relevant authorities.",
              },
              {
                step: "04",
                title: "Delivery & Support",
                description: "Receive your certificates and ongoing support for compliance and maintenance.",
              },
            ].map((process, index) => (
              <AnimatedCard
                key={process.step}
                delay={index * 0.1}
                className="p-8 text-center bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-orange-500 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4 shadow-lg">
                  {process.step}
                </div>
                <h3 className="text-xl font-semibold bg-gradient-to-r from-blue-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent mb-4">
                  {process.title}
                </h3>
                <p className="text-white/80">{process.description}</p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            Choose the service that fits your needs or contact us for a customized solution. Our experts are ready to
            help you succeed.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 rounded-lg font-semibold bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white text-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Get Free Consultation
            </Link>
            <Link
              href="tel:+919876543210"
              className="inline-flex items-center justify-center px-8 py-4 rounded-lg font-semibold bg-gradient-to-r from-orange-400 to-orange-500 hover:from-orange-500 hover:to-orange-400 text-white text-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-orange-400"
            >
              Call Now: +91 98765 43210
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

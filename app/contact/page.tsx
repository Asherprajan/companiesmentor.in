"use client"

import type React from "react"

import { useState } from "react"
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react"
import AnimatedCard from "@/components/AnimatedCard"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")

  const services = [
    "Company Registration",
    "GST Services",
    "Trademark & IP",
    "MSME & Certifications",
    "ISO Certification",
    "Business Consulting",
    "Other",
  ]

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000))
      setSubmitStatus("success")
      setFormData({ name: "", email: "", phone: "", service: "", message: "" })
    } catch (error) {
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
    }
  }

  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      details: ["+91 98765 43210", "+91 87654 32109"],
      description: "Mon-Sat 9:00 AM - 7:00 PM",
    },
    {
      icon: Mail,
      title: "Email",
      details: ["info@companiesmentor.in", "support@companiesmentor.in"],
      description: "We reply within 24 hours",
    },
    {
      icon: MapPin,
      title: "Office",
      details: ["Business District, Mumbai", "Maharashtra, India - 400001"],
      description: "Visit us for consultation",
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: ["Monday - Saturday: 9:00 AM - 7:00 PM", "Sunday: 10:00 AM - 4:00 PM"],
      description: "Extended hours available",
    },
  ]

  return (
    <div className="pt-16 min-h-screen relative bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 overflow-hidden">
      {/* Glassmorphic Animated Background */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-10 left-4 sm:top-20 sm:left-10 w-48 h-48 sm:w-72 sm:h-72 bg-gradient-to-br from-blue-500/30 to-purple-500/30 rounded-full blur-3xl opacity-80" />
        <div className="absolute bottom-10 left-1/4 sm:bottom-20 w-56 h-56 sm:w-80 sm:h-80 bg-gradient-to-br from-purple-500/30 to-indigo-500/30 rounded-full blur-3xl opacity-80" />
        <div className="absolute top-1/2 right-0 w-40 h-40 bg-gradient-to-br from-indigo-500/20 to-blue-500/20 rounded-full blur-2xl opacity-60" />
      </div>

      {/* Hero Section */}

      {/* Contact Form & Info */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <AnimatedCard className="p-8 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-xl">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent mb-6">
                Get Free Consultation
              </h2>
              <p className="text-white/80 mb-8">
                Fill out the form below and our experts will get back to you within 24 hours.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-white/80 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-400"
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-white/80 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-400"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-white/80 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-white/80 mb-2">
                    Service Required *
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
                  >
                    <option value="">Select a service</option>
                    {services.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-white/80 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    placeholder="Tell us more about your requirements..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-500 text-white font-semibold py-3 rounded-lg shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Submitting...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="ml-2 w-5 h-5" />
                    </>
                  )}
                </button>

                {submitStatus === "success" && (
                  <div className="bg-green-100/80 p-4 rounded-lg border border-green-300">
                    <p className="text-green-900">
                      Thank you! Your message has been sent successfully. We'll get back to you soon.
                    </p>
                  </div>
                )}

                {submitStatus === "error" && (
                  <div className="bg-red-100/80 p-4 rounded-lg border border-red-300">
                    <p className="text-red-900">
                      Sorry, there was an error sending your message. Please try again or contact us directly.
                    </p>
                  </div>
                )}
              </form>
            </AnimatedCard>

            {/* Contact Information */}
            <div className="space-y-8">
              <AnimatedCard className="p-8 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-xl">
                <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent mb-6">
                  Get in Touch
                </h2>
                <p className="text-white/80 mb-8">
                  We're here to help you succeed. Reach out to us through any of the following channels.
                </p>
              </AnimatedCard>

              <div className="space-y-6">
                {contactInfo.map((info, index) => {
                  const Icon = info.icon
                  return (
                    <AnimatedCard
                      key={info.title}
                      delay={index * 0.1}
                      className="p-6 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-xl"
                    >
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500/30 to-purple-500/30 rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg">
                          <Icon className="w-6 h-6 text-blue-400" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold bg-gradient-to-r from-blue-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent mb-2">
                            {info.title}
                          </h3>
                          {info.details.map((detail, detailIndex) => (
                            <p key={detailIndex} className="text-white/80 mb-1">
                              {detail}
                            </p>
                          ))}
                          <p className="text-sm text-white/60">{info.description}</p>
                        </div>
                      </div>
                    </AnimatedCard>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="backdrop-blur-xl bg-white/10 border border-white/20 shadow-xl p-8 rounded-2xl inline-block">
              <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent mb-4">
                Visit Our Office
              </h2>
              <p className="text-xl text-white/80">Located in the heart of Mumbai's business district</p>
            </div>
          </div>

          <AnimatedCard className="overflow-hidden bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-xl">
            <div className="aspect-video flex items-center justify-center">
              <div className="text-center">
                <div className="mx-auto mb-4 w-20 h-20 flex items-center justify-center rounded-full bg-gradient-to-br from-blue-500/30 to-purple-500/30 shadow-lg">
                  <MapPin className="w-10 h-10 text-blue-400" />
                </div>
                <p className="text-white/80">Interactive map would be embedded here</p>
                <p className="text-sm text-white/60 mt-2">Business District, Mumbai, Maharashtra, India</p>
              </div>
            </div>
          </AnimatedCard>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="backdrop-blur-xl bg-white/10 border border-white/20 shadow-xl p-8 rounded-2xl inline-block">
              <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-xl text-white/80">Quick answers to common questions</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                question: "How long does company registration take?",
                answer: "Typically 7-15 working days depending on the type of company and document completeness.",
              },
              {
                question: "What documents are required for GST registration?",
                answer:
                  "PAN card, Aadhaar card, business registration certificate, bank account details, and business address proof.",
              },
              {
                question: "Do you provide post-registration support?",
                answer:
                  "Yes, we offer comprehensive post-registration support including compliance, filing, and ongoing consultation.",
              },
              {
                question: "Are your services available pan-India?",
                answer:
                  "Yes, we provide services across all states and union territories in India through our network of partners.",
              },
            ].map((faq, index) => (
              <AnimatedCard
                key={index}
                delay={index * 0.1}
                className="p-6 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-xl"
              >
                <h3 className="text-lg font-semibold bg-gradient-to-r from-blue-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent mb-3">
                  {faq.question}
                </h3>
                <p className="text-white/80">{faq.answer}</p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

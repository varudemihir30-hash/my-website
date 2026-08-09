"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, Clock, CheckCircle, ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionLabel from "@/components/ui/SectionLabel";
import { COMPANY } from "@/lib/data";

const SERVICE_OPTIONS = [
  "Architectural CAD Drafting",
  "Structural Drafting",
  "MEP Services",
  "BIM Modeling",
  "CAD Conversion",
  "Manufacturing / SolidWorks",
  "Other",
];

export default function ContactPageContent() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    company: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate submission
    await new Promise((res) => setTimeout(res, 1500));
    setSubmitted(true);
    setLoading(false);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <>
      {/* Hero */}
      <section className="relative pt-40 pb-0 tablet:pt-48 bg-[#ffffff] overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]">
          <div
            className="w-full h-full"
            style={{
              backgroundImage:
                "linear-gradient(rgba(201,169,110,1) 1px, transparent 1px), linear-gradient(90deg, rgba(201,169,110,1) 1px, transparent 1px)",
              backgroundSize: "80px 80px",
            }}
          />
        </div>

        {/* Hero background image */}
        <div className="relative overflow-hidden h-[350px] tablet:h-[450px] mt-10">
          <Image
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&q=80"
            alt="Contact"
            fill
            className="object-cover opacity-20"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#ffffff]/60 to-[#ffffff]" />
          <div className="container-main relative z-10 h-full flex items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            >
              <SectionLabel>Get In Touch</SectionLabel>
              <h1
                className="text-[#222222] font-semibold leading-[0.93] tracking-tight"
                style={{ fontSize: "clamp(2.5rem, 4vw + 1rem, 6rem)" }}
              >
                Let&apos;s Build
                <br />
                <span className="text-[#222222]">Something Great</span>
              </h1>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding bg-[#ffffff]">
        <div className="container-main">
          <div className="grid grid-cols-1 desktop:grid-cols-5 gap-12 desktop:gap-20">
            {/* Left: Info */}
            <div className="desktop:col-span-2">
              <ScrollReveal>
                <p className="body-large text-[#222222] mb-10 leading-relaxed">
                  Share your project requirements with us. We&apos;ll review
                  your drawings and scope, then provide a detailed quote within
                  24 hours.
                </p>

                <div className="space-y-6 mb-10">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 border border-[#0F3D91]/30 flex items-center justify-center shrink-0">
                      <Mail size={16} className="text-[#222222]" />
                    </div>
                    <div>
                      <p className="text-xs text-[#555555] tracking-wider uppercase mb-1">
                        Email
                      </p>
                      <a
                        href={`mailto:${COMPANY.email}`}
                        className="text-[#0a2d6e] hover:text-[#222222] transition-colors duration-300 text-sm"
                      >
                        {COMPANY.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 border border-[#0F3D91]/30 flex items-center justify-center shrink-0">
                      <Phone size={16} className="text-[#222222]" />
                    </div>
                    <div>
                      <p className="text-xs text-[#555555] tracking-wider uppercase mb-1">
                        Phone
                      </p>
                      <a
                        href={`tel:${COMPANY.phone}`}
                        className="text-[#0a2d6e] hover:text-[#222222] transition-colors duration-300 text-sm"
                      >
                        {COMPANY.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 border border-[#0F3D91]/30 flex items-center justify-center shrink-0">
                      <Clock size={16} className="text-[#222222]" />
                    </div>
                    <div>
                      <p className="text-xs text-[#555555] tracking-wider uppercase mb-1">
                        Response Time
                      </p>
                      <p className="text-[#0a2d6e] text-sm">
                        Within 24 hours, Mon–Sat
                      </p>
                    </div>
                  </div>
                </div>

                <div className="border border-[#e8e8e8] p-6">
                  <p className="text-xs text-[#555555] tracking-[0.15em] uppercase mb-4">
                    What Happens Next
                  </p>
                  <div className="space-y-4">
                    {[
                      "We review your requirements",
                      "Our team analyzes the scope",
                      "You receive a detailed quote",
                      "Project kickoff within days",
                    ].map((step, i) => (
                      <div key={step} className="flex items-start gap-3">
                        <span className="text-[#222222] text-xs font-medium mt-0.5 shrink-0">
                          0{i + 1}
                        </span>
                        <p className="text-[#222222] text-sm">{step}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Right: Form */}
            <div className="desktop:col-span-3">
              <ScrollReveal delay={0.15}>
                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex flex-col items-center justify-center text-center py-20 border border-[#e8e8e8]"
                    >
                      <CheckCircle
                        size={48}
                        className="text-[#222222] mb-6"
                        strokeWidth={1}
                      />
                      <h3 className="text-[#222222] font-semibold text-2xl mb-3">
                        Message Received!
                      </h3>
                      <p className="text-[#222222] max-w-sm leading-relaxed">
                        Thank you for reaching out. Our team will review your
                        requirements and get back to you within 24 hours.
                      </p>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      onSubmit={handleSubmit}
                      className="space-y-5"
                    >
                      <div className="grid grid-cols-1 mobile:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-xs text-[#555555] tracking-[0.1em] uppercase mb-2">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            name="name"
                            required
                            value={formState.name}
                            onChange={handleChange}
                            placeholder="John Smith"
                            className="w-full bg-[#f0f0f0] border border-[#d0dff5] text-[#222222] px-4 py-3.5 text-sm placeholder:text-[#444444] focus:outline-none focus:border-[#0F3D91] transition-colors duration-300"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-[#555555] tracking-[0.1em] uppercase mb-2">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            name="email"
                            required
                            value={formState.email}
                            onChange={handleChange}
                            placeholder="john@company.com"
                            className="w-full bg-[#f0f0f0] border border-[#d0dff5] text-[#222222] px-4 py-3.5 text-sm placeholder:text-[#444444] focus:outline-none focus:border-[#0F3D91] transition-colors duration-300"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs text-[#555555] tracking-[0.1em] uppercase mb-2">
                          Company Name
                        </label>
                        <input
                          type="text"
                          name="company"
                          value={formState.company}
                          onChange={handleChange}
                          placeholder="Your Architecture / Engineering Firm"
                          className="w-full bg-[#f0f0f0] border border-[#d0dff5] text-[#222222] px-4 py-3.5 text-sm placeholder:text-[#444444] focus:outline-none focus:border-[#0F3D91] transition-colors duration-300"
                        />
                      </div>

                      <div>
                        <label className="block text-xs text-[#555555] tracking-[0.1em] uppercase mb-2">
                          Service Required *
                        </label>
                        <div className="relative">
                          <select
                            name="service"
                            required
                            value={formState.service}
                            onChange={handleChange}
                            className="w-full bg-[#f0f0f0] border border-[#d0dff5] text-[#222222] px-4 py-3.5 text-sm appearance-none focus:outline-none focus:border-[#0F3D91] transition-colors duration-300 cursor-pointer"
                          >
                            <option value="" className="text-[#444444]">
                              Select a service
                            </option>
                            {SERVICE_OPTIONS.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                          <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2">
                            <svg
                              className="w-4 h-4 text-[#555555]"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={1.5}
                                d="M19 9l-7 7-7-7"
                              />
                            </svg>
                          </div>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs text-[#555555] tracking-[0.1em] uppercase mb-2">
                          Project Description *
                        </label>
                        <textarea
                          name="message"
                          required
                          value={formState.message}
                          onChange={handleChange}
                          rows={6}
                          placeholder="Tell us about your project — scope, timeline, software preferences, file formats needed..."
                          className="w-full bg-[#f0f0f0] border border-[#d0dff5] text-[#222222] px-4 py-3.5 text-sm placeholder:text-[#444444] focus:outline-none focus:border-[#0F3D91] transition-colors duration-300 resize-none"
                        />
                      </div>

                      <motion.button
                        type="submit"
                        disabled={loading}
                        className="w-full flex items-center justify-center gap-3 py-4 bg-[#984216] text-[#ffffff] font-semibold text-sm tracking-wide hover:bg-[#7a3412] transition-colors duration-300 disabled:opacity-70 group"
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                      >
                        {loading ? (
                          <span className="flex items-center gap-2">
                            <svg
                              className="animate-spin h-4 w-4"
                              fill="none"
                              viewBox="0 0 24 24"
                            >
                              <circle
                                className="opacity-25"
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="4"
                              />
                              <path
                                className="opacity-75"
                                fill="currentColor"
                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                              />
                            </svg>
                            Sending...
                          </span>
                        ) : (
                          <>
                            Send Message & Get Free Quote
                            <ArrowRight
                              size={16}
                              className="group-hover:translate-x-1 transition-transform duration-300"
                            />
                          </>
                        )}
                      </motion.button>

                      <p className="text-xs text-[#444444] text-center">
                        By submitting, you agree to our Privacy Policy. Your
                        information is protected under NDA.
                      </p>
                    </motion.form>
                  )}
                </AnimatePresence>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

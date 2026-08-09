"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function CTASection() {
  return (
    <section className="section-padding bg-[#984216] relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#ffffff]/[0.05] rounded-full blur-[100px]" />
      </div>

      <div className="container-main relative z-10">
        <div className="border border-[#ffffff]/30 p-10 tablet:p-16 desktop:p-20 text-center max-w-4xl mx-auto">
          <ScrollReveal>
            <p className="text-xs font-medium tracking-[0.25em] uppercase text-[#ffffff]/70 mb-6">
              Ready to Collaborate?
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2
              className="text-[#ffffff] font-semibold mb-6 text-balance leading-tight"
              style={{ fontSize: "clamp(2rem, 3vw + 0.5rem, 3.5rem)" }}
            >
              Want to discuss a project?
              <br />
              <span className="text-[#ffffff]">We&apos;d love to hear from you.</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="body-large text-[#ffffff]/80 max-w-xl mx-auto mb-10">
              Tell us about your CAD and engineering needs. We&apos;ll review
              your requirements and provide a detailed quote within 24 hours.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.3}>
            <div className="flex flex-col mobile:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 px-10 py-5 bg-[#ffffff] text-[#984216] font-semibold text-sm tracking-wide hover:bg-[#f0f0f0] transition-all duration-300 group"
              >
                Start a Project
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform duration-300"
                />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-3 px-10 py-5 border border-[#ffffff]/40 text-[#ffffff] font-medium text-sm hover:border-[#ffffff] hover:bg-[#ffffff]/10 transition-all duration-300"
              >
                Explore Services
              </Link>
            </div>
          </ScrollReveal>

          {/* Trust badges */}
          <ScrollReveal delay={0.4} className="mt-12 pt-10 border-t border-[#ffffff]/20">
            <div className="flex flex-wrap justify-center gap-6 tablet:gap-10">
              {[
                "NDA Protected",
                "24/7 Support",
                "ISO Quality",
                "Global Delivery",
                "Free Quote",
              ].map((badge) => (
                <div key={badge} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#ffffff]" />
                  <span className="text-xs text-[#ffffff]/70 font-medium tracking-wide">
                    {badge}
                  </span>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

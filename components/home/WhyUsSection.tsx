"use client";

import { motion } from "framer-motion";
import { VALUE_PROPS } from "@/lib/data";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionLabel from "@/components/ui/SectionLabel";

export default function WhyUsSection() {
  return (
    <section className="section-padding bg-[#0d0d0d]">
      <div className="container-main">
        <div className="flex flex-col desktop:flex-row gap-14 desktop:gap-20">
          {/* Left: Heading */}
          <div className="desktop:w-2/5">
            <ScrollReveal>
              <SectionLabel>Why Choose Us</SectionLabel>
              <h2 className="heading-section text-[#f5f5f0] mb-6 text-balance">
                Engineered for Your Success
              </h2>
              <p className="body-large text-[#888888] max-w-sm">
                We combine technical excellence with operational efficiency to
                deliver results that transform your business.
              </p>
            </ScrollReveal>

            {/* Large decorative text */}
            <ScrollReveal delay={0.2} className="mt-16 hidden desktop:block">
              <div
                className="font-semibold text-[#1a1a1a] leading-none select-none"
                style={{ fontSize: "clamp(6rem, 10vw, 12rem)" }}
              >
                60%
              </div>
              <p className="text-[#555555] text-sm mt-2">
                Average cost savings vs. in-house teams
              </p>
            </ScrollReveal>
          </div>

          {/* Right: Value Props Grid */}
          <div className="desktop:w-3/5">
            <div className="grid grid-cols-1 mobile:grid-cols-2 gap-0">
              {VALUE_PROPS.map((prop, i) => (
                <ScrollReveal key={prop.number} delay={i * 0.08}>
                  <motion.div
                    className="group p-6 border border-[#1a1a1a] hover:border-[#c9a96e]/30 transition-all duration-500 hover:bg-[#111111]"
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.3 }}
                  >
                    <span className="block text-3xl font-semibold text-[#1e1e1e] group-hover:text-[#c9a96e]/20 transition-colors duration-500 mb-4 leading-none">
                      {prop.number}
                    </span>
                    <h3 className="text-[#f5f5f0] font-semibold text-base mb-3 group-hover:text-[#c9a96e] transition-colors duration-300">
                      {prop.title}
                    </h3>
                    <p className="text-[#888888] text-sm leading-relaxed">
                      {prop.description}
                    </p>
                  </motion.div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

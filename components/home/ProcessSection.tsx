"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { PROCESS_STEPS } from "@/lib/data";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionLabel from "@/components/ui/SectionLabel";

export default function ProcessSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const lineHeight = useTransform(scrollYProgress, [0.1, 0.9], ["0%", "100%"]);

  return (
    <section ref={containerRef} className="section-padding bg-[#ffffff]">
      <div className="container-main">
        <ScrollReveal className="text-center mb-16 tablet:mb-20">
          <SectionLabel className="justify-center">
            How We Work
          </SectionLabel>
          <h2 className="heading-section text-[#222222] text-balance">
            From Requirement<br />to Delivery
          </h2>
          <p className="body-large text-[#222222] max-w-xl mx-auto mt-5">
            A streamlined 8-step process ensures every project is delivered on
            time, on spec, and beyond expectations.
          </p>
        </ScrollReveal>

        <div className="relative">
          {/* Vertical timeline line (desktop) */}
          <div className="hidden desktop:block absolute left-[calc(50%-1px)] top-0 bottom-0 w-px bg-[#e8e8e8]">
            <motion.div
              className="absolute top-0 left-0 w-full bg-[#0F3D91]"
              style={{ height: lineHeight }}
            />
          </div>

          <div className="space-y-0">
            {PROCESS_STEPS.map((step, i) => {
              const isEven = i % 2 === 0;
              return (
                <ScrollReveal
                  key={step.step}
                  delay={i * 0.06}
                  direction={isEven ? "left" : "right"}
                >
                  <div
                    className={`desktop:flex items-center gap-8 py-6 ${
                      isEven ? "desktop:flex-row" : "desktop:flex-row-reverse"
                    }`}
                  >
                    {/* Content */}
                    <div
                      className={`desktop:w-5/12 ${
                        isEven ? "desktop:text-right" : "desktop:text-left"
                      }`}
                    >
                      <div
                        className={`inline-flex items-center gap-3 mb-3 ${
                          isEven ? "desktop:flex-row-reverse desktop:w-full desktop:justify-start" : ""
                        }`}
                      >
                        <div className="w-8 h-px bg-[#0F3D91] hidden desktop:block" />
                        <span className="text-[#222222] text-xs font-medium tracking-[0.15em]">
                          Step {step.step}
                        </span>
                      </div>
                      <h3 className="text-[#222222] font-semibold text-xl mb-2">
                        {step.title}
                      </h3>
                      <p className="text-[#222222] text-sm leading-relaxed">
                        {step.description}
                      </p>
                    </div>

                    {/* Center dot */}
                    <div className="hidden desktop:flex desktop:w-2/12 items-center justify-center">
                      <div className="w-4 h-4 rounded-full border-2 border-[#0F3D91] bg-[#ffffff] z-10" />
                    </div>

                    {/* Empty side */}
                    <div className="hidden desktop:block desktop:w-5/12" />
                  </div>

                  {/* Mobile divider */}
                  <div className="desktop:hidden border-b border-[#e8e8e8] mt-4" />
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

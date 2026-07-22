"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/lib/data";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionLabel from "@/components/ui/SectionLabel";

export default function ServicesSection() {
  const [activeService, setActiveService] = useState(0);

  return (
    <section className="section-padding bg-[#0a0a0a]">
      <div className="container-main">
        <div className="flex flex-col desktop:flex-row gap-14 desktop:gap-20">
          {/* Left: Service List */}
          <div className="desktop:w-1/2">
            <ScrollReveal>
              <SectionLabel>What We Do</SectionLabel>
              <h2 className="heading-section text-[#f5f5f0] mb-8 text-balance">
                Comprehensive CAD & Engineering Solutions
              </h2>
              <p className="body-large text-[#888888] mb-12 max-w-lg">
                From architectural drafting to advanced BIM coordination, we
                deliver precision-engineered deliverables that meet the highest
                industry standards.
              </p>
            </ScrollReveal>

            <div className="space-y-0">
              {SERVICES.map((service, i) => (
                <ScrollReveal key={service.id} delay={i * 0.07}>
                  <button
                    className={`w-full text-left py-5 border-b border-[#1a1a1a] group transition-all duration-300 ${
                      activeService === i ? "border-[#c9a96e]" : "hover:border-[#333333]"
                    }`}
                    onMouseEnter={() => setActiveService(i)}
                    onClick={() => setActiveService(i)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <span
                          className={`text-xs font-medium tracking-[0.1em] transition-colors duration-300 ${
                            activeService === i ? "text-[#c9a96e]" : "text-[#444444]"
                          }`}
                        >
                          0{i + 1}
                        </span>
                        <span
                          className={`font-medium text-lg transition-colors duration-300 ${
                            activeService === i
                              ? "text-[#f5f5f0]"
                              : "text-[#888888] group-hover:text-[#f5f5f0]"
                          }`}
                        >
                          {service.title}
                        </span>
                      </div>
                      <ArrowUpRight
                        size={18}
                        className={`transition-all duration-300 ${
                          activeService === i
                            ? "text-[#c9a96e] translate-x-0 -translate-y-0"
                            : "text-[#444444] group-hover:text-[#888888]"
                        }`}
                      />
                    </div>
                    <AnimatePresence>
                      {activeService === i && (
                        <motion.p
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="text-sm text-[#888888] mt-2 ml-9 overflow-hidden"
                        >
                          {service.description}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </button>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal delay={0.4} className="mt-10">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-sm text-[#c9a96e] hover:text-[#e8d5a3] font-medium transition-colors duration-300 group"
              >
                View All Services
                <ArrowUpRight
                  size={16}
                  className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300"
                />
              </Link>
            </ScrollReveal>
          </div>

          {/* Right: Image Preview */}
          <div className="desktop:w-1/2 desktop:sticky desktop:top-24 desktop:self-start">
            <div className="relative aspect-[4/3] desktop:aspect-[3/4] overflow-hidden bg-[#111111]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
                >
                  <Image
                    src={SERVICES[activeService].image}
                    alt={SERVICES[activeService].title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 992px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </motion.div>
              </AnimatePresence>

              {/* Service details overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeService}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, delay: 0.1 }}
                  >
                    <p className="text-[#c9a96e] text-xs tracking-[0.15em] uppercase font-medium mb-2">
                      Deliverables
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {SERVICES[activeService].items.slice(0, 4).map((item) => (
                        <span
                          key={item}
                          className="px-3 py-1 bg-black/50 backdrop-blur-sm border border-white/10 text-xs text-[#f5f5f0]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Dot indicators */}
              <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col gap-2">
                {SERVICES.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveService(i)}
                    className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                      activeService === i
                        ? "bg-[#c9a96e] h-6"
                        : "bg-white/30 hover:bg-white/60"
                    }`}
                    aria-label={`View ${SERVICES[i].title}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

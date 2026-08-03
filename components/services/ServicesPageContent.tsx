"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { SERVICES, DELIVERABLES } from "@/lib/data";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionLabel from "@/components/ui/SectionLabel";
import CTASection from "@/components/home/CTASection";

export default function ServicesPageContent() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-40 pb-20 tablet:pt-48 tablet:pb-28 bg-[#ffffff] overflow-hidden">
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
        <div className="container-main relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          >
            <SectionLabel>Our Services</SectionLabel>
            <h1
              className="text-[#222222] font-semibold leading-[0.93] tracking-tight mb-6 max-w-3xl"
              style={{ fontSize: "clamp(2.5rem, 4vw + 1rem, 6rem)" }}
            >
              From an Idea /{" "}
              <span className="text-[#222222]">To a Masterpiece</span>
            </h1>
            <p className="body-large text-[#222222] max-w-lg">
              Comprehensive CAD outsourcing and engineering design services
              tailored for Architecture, Engineering, Construction, and
              Manufacturing professionals.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Detail */}
      <section className="bg-[#ffffff] pb-0">
        {SERVICES.map((service, i) => {
          const isEven = i % 2 === 0;
          return (
            <div
              key={service.id}
              id={service.id}
              className="border-t border-[#e8e8e8] py-20 tablet:py-28"
            >
              <div className="container-main">
                <div
                  className={`flex flex-col desktop:flex-row gap-12 desktop:gap-20 items-center ${
                    !isEven ? "desktop:flex-row-reverse" : ""
                  }`}
                >
                  {/* Image */}
                  <ScrollReveal
                    className="desktop:w-1/2"
                    direction={isEven ? "left" : "right"}
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-[#f0f0f0] img-zoom">
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        className="object-cover opacity-80"
                        sizes="(max-width: 992px) 100vw, 50vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1.5 bg-[#FF7A00] text-[#ffffff] text-xs font-semibold tracking-wider uppercase">
                          0{i + 1}
                        </span>
                      </div>
                    </div>
                  </ScrollReveal>

                  {/* Content */}
                  <ScrollReveal
                    className="desktop:w-1/2"
                    direction={!isEven ? "left" : "right"}
                    delay={0.1}
                  >
                    <SectionLabel>{service.title}</SectionLabel>
                    <h2
                      className="text-[#222222] font-semibold leading-tight tracking-tight mb-5"
                      style={{ fontSize: "clamp(1.75rem, 2.5vw + 0.5rem, 3rem)" }}
                    >
                      {service.title}
                    </h2>
                    <p className="text-[#222222] leading-relaxed mb-8 text-base">
                      {service.description}
                    </p>

                    <div className="space-y-3 mb-8">
                      {service.items.map((item) => (
                        <div key={item} className="flex items-center gap-3">
                          <div className="w-5 h-5 border border-[#0F3D91] flex items-center justify-center shrink-0">
                            <Check size={11} className="text-[#222222]" />
                          </div>
                          <span className="text-sm text-[#0a2d6e]">{item}</span>
                        </div>
                      ))}
                    </div>

                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 text-sm text-[#222222] hover:text-[#e8d5a3] font-medium transition-colors duration-300 group border-b border-[#0F3D91]/30 hover:border-[#0F3D91] pb-1"
                    >
                      Get a Quote for {service.title}
                      <ArrowRight
                        size={14}
                        className="group-hover:translate-x-1 transition-transform duration-300"
                      />
                    </Link>
                  </ScrollReveal>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Deliverables */}
      <section className="section-padding bg-[#f0f0f0]">
        <div className="container-main">
          <ScrollReveal className="text-center mb-12">
            <SectionLabel className="justify-center">Deliverables</SectionLabel>
            <h2 className="heading-section text-[#222222]">
              What You Receive
            </h2>
            <p className="body-large text-[#222222] max-w-lg mx-auto mt-4">
              All deliverables are organized, labeled, and ready for
              immediate use in your workflow.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-2 tablet:grid-cols-3 desktop:grid-cols-4 gap-3 max-w-4xl mx-auto">
            {DELIVERABLES.map((d, i) => (
              <ScrollReveal key={d} delay={i * 0.05}>
                <motion.div
                  className="group p-4 border border-[#1e1e1e] hover:border-[#0F3D91]/40 bg-[#ffffff] text-center transition-all duration-300"
                  whileHover={{ y: -2 }}
                >
                  <div className="w-2 h-2 rounded-full bg-[#0F3D91] mx-auto mb-3" />
                  <p className="text-[#0a2d6e] group-hover:text-[#222222] text-sm font-medium transition-colors duration-300">
                    {d}
                  </p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}

"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionLabel from "@/components/ui/SectionLabel";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import CTASection from "@/components/home/CTASection";
import { COMPANY, VALUE_PROPS } from "@/lib/data";

const TEAM_MEMBERS = [
  {
    name: "Alex Morgan",
    role: "Founder & CEO",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80",
    bio: "20+ years in AEC industry. Pioneer of offshore CAD outsourcing model.",
  },
  {
    name: "Sarah Chen",
    role: "Head of BIM",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
    bio: "Revit-certified expert with 15 years of BIM coordination experience.",
  },
  {
    name: "Raj Patel",
    role: "Chief Technical Officer",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
    bio: "Structural engineering specialist with expertise in Tekla and AutoCAD.",
  },
  {
    name: "Maria Santos",
    role: "Client Relations Director",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
    bio: "Building long-term partnerships with AEC firms across 40+ countries.",
  },
];

const CERTIFICATIONS = [
  "ISO 9001:2015 Quality Management",
  "Autodesk Certified Professional",
  "Revit Architecture Certified",
  "OSHA Safety Standards",
  "GDPR Compliant",
  "NDA Protected Workflows",
];

export default function AboutPageContent() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-40 pb-20 tablet:pt-48 bg-[#ffffff] overflow-hidden">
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
            className="max-w-4xl"
          >
            <SectionLabel>About Us</SectionLabel>
            <h1
              className="text-[#222222] font-semibold leading-[0.93] tracking-tight mb-6"
              style={{ fontSize: "clamp(2.5rem, 4vw + 1rem, 6rem)" }}
            >
              Backing Engineers &{" "}
              <span className="text-[#222222]">Architects</span>
              <br />
              Since {COMPANY.founded}
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Hero Image + Mission */}
      <section className="bg-[#ffffff] pb-0">
        <div className="container-main">
          <div className="grid grid-cols-1 desktop:grid-cols-2 gap-0 border border-[#e8e8e8]">
            <div className="relative aspect-square desktop:aspect-auto min-h-[400px] overflow-hidden img-zoom">
              <Image
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=900&q=80"
                alt="AS CAD Outsourcing Office"
                fill
                className="object-cover"
                sizes="(max-width: 992px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent" />
            </div>

            <div className="p-8 tablet:p-12 desktop:p-16 flex flex-col justify-center bg-[#ffffff]">
              <ScrollReveal>
                <SectionLabel>Our Mission</SectionLabel>
                <h2
                  className="text-[#222222] font-semibold leading-tight tracking-tight mb-6"
                  style={{ fontSize: "clamp(1.75rem, 2vw + 0.5rem, 2.75rem)" }}
                >
                  Empowering the World&apos;s Builders with Precision Design
                </h2>
                <p className="text-[#222222] leading-relaxed mb-6">
                  AS CAD Outsourcing was founded on a simple premise: the world&apos;s
                  best architects and engineers deserve world-class drafting support
                  at a fraction of the cost. We built a global team of specialized
                  CAD professionals to make that possible.
                </p>
                <p className="text-[#222222] leading-relaxed mb-8">
                  Today, we partner with firms across 40+ countries, delivering
                  precision-engineered CAD drawings, BIM models, and technical
                  documentation that meet the highest international standards.
                </p>

                <div className="space-y-3">
                  {CERTIFICATIONS.map((cert) => (
                    <div key={cert} className="flex items-center gap-3">
                      <div className="w-5 h-5 border border-[#0F3D91] flex items-center justify-center shrink-0">
                        <Check size={11} className="text-[#222222]" />
                      </div>
                      <span className="text-sm text-[#0a2d6e]">{cert}</span>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section-padding bg-[#f0f0f0]">
        <div className="container-main">
          <div className="grid grid-cols-2 desktop:grid-cols-4 gap-8 tablet:gap-12">
            {COMPANY.stats.map((stat, i) => (
              <ScrollReveal key={stat.label} delay={i * 0.1}>
                <div className="text-center">
                  <div
                    className="font-semibold text-[#222222] leading-none mb-2"
                    style={{ fontSize: "clamp(2.5rem, 3vw + 1rem, 4.5rem)" }}
                  >
                    <AnimatedCounter value={stat.value} />
                  </div>
                  <p className="text-[#555555] text-sm font-medium">{stat.label}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-[#ffffff]">
        <div className="container-main">
          <ScrollReveal className="text-center mb-14">
            <SectionLabel className="justify-center">Our Values</SectionLabel>
            <h2 className="heading-section text-[#222222]">What Drives Us</h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 mobile:grid-cols-2 desktop:grid-cols-3 gap-4">
            {VALUE_PROPS.slice(0, 6).map((prop, i) => (
              <ScrollReveal key={prop.number} delay={i * 0.08}>
                <motion.div
                  className="group p-8 border border-[#e8e8e8] hover:border-[#0F3D91]/30 hover:bg-[#ffffff] transition-all duration-400"
                  whileHover={{ y: -3 }}
                >
                  <div className="text-4xl font-bold text-[#e8e8e8] group-hover:text-[#222222]/15 mb-5 leading-none transition-colors duration-400">
                    {prop.number}
                  </div>
                  <h3 className="text-[#222222] font-semibold mb-3 group-hover:text-[#222222] transition-colors duration-300">
                    {prop.title}
                  </h3>
                  <p className="text-[#222222] text-sm leading-relaxed">
                    {prop.description}
                  </p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding bg-[#ffffff]">
        <div className="container-main">
          <ScrollReveal className="text-center mb-14">
            <SectionLabel className="justify-center">Our Team</SectionLabel>
            <h2 className="heading-section text-[#222222]">The Experts Behind the Work</h2>
            <p className="body-large text-[#222222] max-w-lg mx-auto mt-4">
              Our leadership team brings decades of combined experience in CAD,
              BIM, and engineering design.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 mobile:grid-cols-2 desktop:grid-cols-4 gap-5">
            {TEAM_MEMBERS.map((member, i) => (
              <ScrollReveal key={member.name} delay={i * 0.1}>
                <motion.div
                  className="group"
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-[#f0f0f0] mb-4 img-zoom">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                      sizes="(max-width: 480px) 100vw, (max-width: 992px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-400">
                      <p className="text-[#0a2d6e] text-xs">{member.bio}</p>
                    </div>
                  </div>
                  <h3 className="text-[#222222] font-semibold mb-1">{member.name}</h3>
                  <p className="text-[#222222] text-sm">{member.role}</p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-[#f0f0f0]">
        <div className="container-main">
          <ScrollReveal className="text-center mb-14">
            <SectionLabel className="justify-center">Our Journey</SectionLabel>
            <h2 className="heading-section text-[#222222]">Built Over Two Decades</h2>
          </ScrollReveal>

          <div className="max-w-3xl mx-auto space-y-0">
            {[
              { year: "2005", event: "AS CAD Outsourcing founded with a team of 5 expert drafters" },
              { year: "2008", event: "Expanded into BIM modeling with Autodesk Revit adoption" },
              { year: "2012", event: "Reached 100 global clients across 15 countries" },
              { year: "2016", event: "Launched MEP coordination and clash detection services" },
              { year: "2019", event: "ISO 9001:2015 certification achieved" },
              { year: "2022", event: "Expanded manufacturing and SolidWorks services" },
              { year: "2024", event: "500+ projects delivered across 40+ countries" },
            ].map((item, i) => (
              <ScrollReveal key={item.year} delay={i * 0.07}>
                <div className="flex gap-6 py-6 border-b border-[#e8e8e8] group">
                  <div className="w-16 shrink-0">
                    <span className="text-[#222222] font-semibold text-sm">{item.year}</span>
                  </div>
                  <div className="w-px bg-[#e8e8e8] shrink-0 relative">
                    <div className="absolute top-2 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full border border-[#0F3D91] bg-[#f0f0f0]" />
                  </div>
                  <p className="text-[#222222] group-hover:text-[#222222] text-sm leading-relaxed transition-colors duration-300 pt-1">
                    {item.event}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}

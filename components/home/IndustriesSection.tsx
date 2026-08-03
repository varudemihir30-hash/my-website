"use client";

import { motion } from "framer-motion";
import {
  Building,
  HardHat,
  MapPin,
  Triangle,
  Zap,
  Factory,
  Palette,
  Home,
  Wrench,
  Hammer,
} from "lucide-react";
import { INDUSTRIES } from "@/lib/data";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionLabel from "@/components/ui/SectionLabel";

const ICON_MAP: Record<string, React.ReactNode> = {
  Building: <Building size={22} />,
  HardHat: <HardHat size={22} />,
  MapPin: <MapPin size={22} />,
  Triangle: <Triangle size={22} />,
  Zap: <Zap size={22} />,
  Factory: <Factory size={22} />,
  Palette: <Palette size={22} />,
  Home: <Home size={22} />,
  Wrench: <Wrench size={22} />,
  Hammer: <Hammer size={22} />,
};

export default function IndustriesSection() {
  return (
    <section className="section-padding bg-[#f0f0f0]">
      <div className="container-main">
        <div className="flex flex-col desktop:flex-row gap-12 desktop:gap-20 items-start">
          {/* Left */}
          <div className="desktop:w-1/3 desktop:sticky desktop:top-28">
            <ScrollReveal>
              <SectionLabel>Industries Served</SectionLabel>
              <h2 className="heading-section text-[#222222] mb-5 text-balance">
                Built for Every AEC Vertical
              </h2>
              <p className="body-large text-[#222222]">
                We serve the full spectrum of Architecture, Engineering,
                Construction, and Manufacturing sectors with specialized
                expertise.
              </p>
            </ScrollReveal>
          </div>

          {/* Right: Industry Grid */}
          <div className="desktop:w-2/3">
            <div className="grid grid-cols-2 tablet:grid-cols-3 desktop:grid-cols-2 wide:grid-cols-3 gap-3">
              {INDUSTRIES.map((industry, i) => (
                <ScrollReveal key={industry.label} delay={i * 0.06}>
                  <motion.div
                    className="group p-5 border border-[#1e1e1e] hover:border-[#0F3D91]/40 bg-[#ffffff] hover:bg-[#131313] transition-all duration-400 cursor-default"
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="text-[#555555] group-hover:text-[#222222] transition-colors duration-300 mb-3">
                      {ICON_MAP[industry.icon]}
                    </div>
                    <p className="text-[#0a2d6e] group-hover:text-[#222222] text-sm font-medium transition-colors duration-300">
                      {industry.label}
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

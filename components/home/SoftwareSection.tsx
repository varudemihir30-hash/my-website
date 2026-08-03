"use client";

import { motion } from "framer-motion";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionLabel from "@/components/ui/SectionLabel";

const SOFTWARE_LIST = [
  "AutoCAD",
  "Autodesk Revit",
  "SolidWorks",
  "Tekla Structures",
  "SketchUp",
  "Navisworks",
  "3ds Max",
  "Civil 3D",
  "MicroStation",
  "ArchiCAD",
];

export default function SoftwareSection() {
  return (
    <section className="section-padding bg-[#ffffff] overflow-hidden">
      <div className="container-main">
        <ScrollReveal className="text-center mb-14">
          <SectionLabel className="justify-center">
            Software Expertise
          </SectionLabel>
          <h2 className="heading-section text-[#222222]">
            Every Tool. Every Standard.
          </h2>
        </ScrollReveal>
      </div>

      {/* Scrolling ticker */}
      <div className="relative py-6 border-y border-[#e8e8e8] overflow-hidden">
        <motion.div
          className="flex gap-12 whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {[...SOFTWARE_LIST, ...SOFTWARE_LIST].map((sw, i) => (
            <div
              key={`${sw}-${i}`}
              className="flex items-center gap-4 shrink-0"
            >
              <span className="text-[#222222] text-lg font-medium">&mdash;</span>
              <span className="text-[#555555] hover:text-[#222222] text-sm font-medium tracking-wider uppercase transition-colors duration-300 cursor-default">
                {sw}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom content */}
      <div className="container-main mt-14">
        <div className="grid grid-cols-2 tablet:grid-cols-4 gap-px bg-[#e8e8e8]">
          {[
            { label: "DWG Files", desc: "AutoCAD native" },
            { label: "RVT Files", desc: "Revit native" },
            { label: "IFC Models", desc: "Open BIM standard" },
            { label: "PDF / 3D", desc: "Universal delivery" },
          ].map((item) => (
            <div
              key={item.label}
              className="bg-[#ffffff] p-6 text-center group hover:bg-[#f0f0f0] transition-colors duration-300"
            >
              <p className="text-[#222222] font-semibold text-lg mb-1 group-hover:text-[#222222] transition-colors duration-300">
                {item.label}
              </p>
              <p className="text-[#555555] text-xs tracking-wide">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

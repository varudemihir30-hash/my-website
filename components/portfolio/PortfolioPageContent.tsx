"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO_ITEMS } from "@/lib/data";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionLabel from "@/components/ui/SectionLabel";
import CTASection from "@/components/home/CTASection";

const ALL_CATEGORIES = ["All", "Architectural", "Structural", "MEP", "BIM", "Manufacturing"];

// Extended portfolio for demo
const EXTENDED_PORTFOLIO = [
  ...PORTFOLIO_ITEMS,
  {
    id: "cad-conversion-japan",
    title: "Paper to CAD, Japan",
    category: "Architectural",
    description: "Converting 500+ legacy paper drawings to AutoCAD format.",
    image: "https://images.unsplash.com/photo-1555441333-3f66ad9af1dc?w=800&q=80",
    tags: ["AutoCAD", "CAD Conversion"],
  },
  {
    id: "mep-office-tower-singapore",
    title: "MEP Office Tower, Singapore",
    category: "MEP",
    description: "Full MEP drafting and coordination for 35-storey commercial tower.",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80",
    tags: ["Revit MEP", "Coordination"],
  },
  {
    id: "rebar-detailing-uae",
    title: "Rebar Detailing, UAE",
    category: "Structural",
    description: "Detailed rebar drawings for a large residential complex.",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80",
    tags: ["Rebar", "Structural"],
  },
];

export default function PortfolioPageContent() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered =
    activeFilter === "All"
      ? EXTENDED_PORTFOLIO
      : EXTENDED_PORTFOLIO.filter((item) => item.category === activeFilter);

  return (
    <>
      {/* Hero */}
      <section className="relative pt-40 pb-16 tablet:pt-48 bg-[#ffffff] overflow-hidden">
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
            <SectionLabel>Our Portfolio</SectionLabel>
            <h1
              className="text-[#222222] font-semibold leading-[0.93] tracking-tight mb-6 max-w-3xl"
              style={{ fontSize: "clamp(2.5rem, 4vw + 1rem, 6rem)" }}
            >
              500+ Projects.
              <br />
              <span className="text-[#222222]">Zero Compromises.</span>
            </h1>
            <p className="body-large text-[#222222] max-w-lg">
              A selection of our CAD drafting, BIM modeling, and engineering
              design projects delivered across 40+ countries.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter + Grid */}
      <section className="section-padding bg-[#ffffff]">
        <div className="container-main">
          {/* Filter Tabs */}
          <motion.div
            className="flex flex-wrap gap-2 mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            {ALL_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                  activeFilter === cat
                    ? "bg-[#FF7A00] text-[#ffffff]"
                    : "border border-[#d0dff5] text-[#222222] hover:border-[#0F3D91]/40 hover:text-[#222222]"
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>

          {/* Portfolio Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              className="grid grid-cols-1 mobile:grid-cols-2 desktop:grid-cols-3 gap-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {filtered.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.5 }}
                >
                  <Link
                    href={`/portfolio/${item.id}`}
                    className="group block relative overflow-hidden bg-[#f0f0f0] aspect-[4/3]"
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover opacity-75 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                      sizes="(max-width: 480px) 100vw, (max-width: 992px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                    {/* Tags */}
                    <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                      {item.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 bg-black/70 backdrop-blur-sm border border-white/10 text-[10px] text-[#0a2d6e] font-medium tracking-wide"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Arrow */}
                    <div className="absolute top-4 right-4 w-8 h-8 bg-[#FF7A00] text-[#ffffff] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-y-2 group-hover:translate-y-0">
                      <ArrowUpRight size={14} />
                    </div>

                    {/* Bottom */}
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <span className="text-[#222222] text-[10px] tracking-[0.2em] uppercase font-medium">
                        {item.category}
                      </span>
                      <h3 className="text-[#222222] font-semibold text-base mt-1 group-hover:text-white transition-colors duration-300">
                        {item.title}
                      </h3>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <p className="text-[#555555]">No projects found in this category.</p>
            </div>
          )}
        </div>
      </section>

      <CTASection />
    </>
  );
}

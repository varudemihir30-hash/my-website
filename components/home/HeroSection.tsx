"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import Image from "next/image";

const CATEGORY_CARDS = [
  {
    label: "Architectural",
    sublabel: "CAD & BIM",
    image:
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=80",
    href: "/services#architectural",
  },
  {
    label: "Structural",
    sublabel: "Drafting & Steel",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80",
    href: "/services#structural",
  },
  {
    label: "MEP",
    sublabel: "Mechanical, Electrical, Plumbing",
    image:
      "https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=600&q=80",
    href: "/services#mep",
  },
];

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-end overflow-hidden bg-[#0a0a0a]"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#0d0d0d] to-[#111111]" />

      {/* Grid lines decoration */}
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

      {/* Hero text content */}
      <motion.div
        className="container-main relative z-10 pt-32 pb-16 desktop:pt-40"
        style={{ y, opacity }}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
          className="flex items-center gap-3 mb-8"
        >
          <div className="w-10 h-px bg-[#c9a96e]" />
          <span className="text-xs font-medium tracking-[0.25em] uppercase text-[#c9a96e]">
            B2B CAD Outsourcing Partner
          </span>
        </motion.div>

        <div className="max-w-5xl">
          <motion.h1
            className="font-semibold text-[#f5f5f0] leading-[0.92] tracking-tight mb-8"
            style={{ fontSize: "clamp(3rem, 5.5vw + 1rem, 7.5rem)" }}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.4, 0, 0.2, 1] }}
          >
            <span className="block">The Precision</span>
            <span className="block text-[#c9a96e]">of Engineering</span>
            <span className="block">&amp; The Art of</span>
            <span className="block">Design</span>
          </motion.h1>

          <motion.p
            className="text-[#aaaaaa] max-w-xl leading-relaxed mb-10"
            style={{ fontSize: "clamp(1rem, 1vw + 0.25rem, 1.2rem)" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7, ease: [0.4, 0, 0.2, 1] }}
          >
            Expert CAD drafting, BIM modeling, and engineering design support
            for Architecture, Engineering, Construction, and Manufacturing firms
            — delivering up to 60% cost savings.
          </motion.p>

          <motion.div
            className="flex flex-col mobile:flex-row gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9, ease: [0.4, 0, 0.2, 1] }}
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#c9a96e] text-[#0a0a0a] font-semibold text-sm tracking-wide hover:bg-[#e8d5a3] transition-all duration-300 group"
            >
              Start a Project
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform duration-300"
              />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-3 px-8 py-4 border border-[#333333] text-[#f5f5f0] font-medium text-sm hover:border-[#c9a96e] hover:text-[#c9a96e] transition-all duration-300"
            >
              Explore Services
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* Category Cards */}
      <motion.div
        className="relative z-10 container-main pb-12"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 1.1, ease: [0.4, 0, 0.2, 1] }}
      >
        <div className="grid grid-cols-1 mobile:grid-cols-3 gap-3">
          {CATEGORY_CARDS.map((card, i) => (
            <Link
              key={card.label}
              href={card.href}
              className="group relative overflow-hidden aspect-[4/3] mobile:aspect-[3/4] desktop:aspect-[4/3] bg-[#111111]"
            >
              <Image
                src={card.image}
                alt={card.label}
                fill
                className="object-cover opacity-50 group-hover:opacity-70 group-hover:scale-105 transition-all duration-700"
                sizes="(max-width: 480px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <p className="text-[#c9a96e] text-xs tracking-[0.15em] uppercase font-medium mb-1">
                  {card.sublabel}
                </p>
                <h3 className="text-[#f5f5f0] font-semibold text-lg">
                  {card.label}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <ChevronDown size={20} className="text-[#555555]" />
        </motion.div>
      </motion.div>
    </section>
  );
}

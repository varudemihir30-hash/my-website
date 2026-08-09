"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO_ITEMS } from "@/lib/data";
import ScrollReveal from "@/components/ui/ScrollReveal";
import SectionLabel from "@/components/ui/SectionLabel";

export default function PortfolioPreview() {
  const [first, ...rest] = PORTFOLIO_ITEMS.slice(0, 3);
  const pair = rest.slice(0, 2);

  return (
    <section className="section-padding bg-[#ffffff]">
      <div className="container-main">
        {/* Header */}
        <div className="flex flex-col tablet:flex-row items-start tablet:items-end justify-between mb-12 tablet:mb-16 gap-6">
          <ScrollReveal>
            <SectionLabel>Our Work</SectionLabel>
            <h2 className="heading-section text-[#222222]">
              Projects That<br />Define Excellence
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 text-sm text-[#222222] hover:text-[#984216] font-medium transition-colors duration-300 group pb-1 border-b border-[#0F3D91]/30 hover:border-[#984216]"
            >
              View All Projects
              <ArrowUpRight
                size={16}
                className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300"
              />
            </Link>
          </ScrollReveal>
        </div>

        {/* Portfolio Grid: 1 large + 2 below */}
        <div className="flex flex-col gap-4">
          {/* First image — full width, tall */}
          <ScrollReveal>
            <motion.div
              className="group relative"
              whileHover={{ y: -4 }}
              transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
            >
              <Link href={`/portfolio/${first.id}`} className="block">
                <div className="relative overflow-hidden bg-[#ffffff] aspect-[16/9] border border-[#eeeeee] w-full">
                  <Image
                    src={first.image}
                    alt={first.title}
                    fill
                    className="object-contain group-hover:scale-102 transition-all duration-700"
                    sizes="100vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  <div className="absolute top-4 left-4 flex gap-2">
                    {first.tags.slice(0, 2).map((tag) => (
                      <span key={tag} className="px-2.5 py-1 bg-black/60 backdrop-blur-sm border border-white/10 text-[10px] text-white font-medium tracking-wide">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="absolute top-4 right-4 w-9 h-9 bg-[#984216] text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-y-2 group-hover:translate-y-0">
                    <ArrowUpRight size={16} />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <span className="text-white/70 text-xs tracking-[0.15em] uppercase font-medium">{first.category}</span>
                    <h3 className="text-white font-semibold text-xl mt-1">{first.title}</h3>
                    <p className="text-white/70 text-sm mt-1">{first.description}</p>
                  </div>
                </div>
              </Link>
            </motion.div>
          </ScrollReveal>

          {/* Two images side by side */}
          <div className="grid grid-cols-1 tablet:grid-cols-2 gap-4">
            {pair.map((item, i) => (
              <ScrollReveal key={item.id} delay={i * 0.1}>
                <motion.div
                  className="group relative"
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                >
                  <Link href={`/portfolio/${item.id}`} className="block">
                    <div className="relative overflow-hidden bg-[#ffffff] aspect-[4/3] border border-[#eeeeee]">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-contain group-hover:scale-102 transition-all duration-700"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                      <div className="absolute top-4 left-4 flex gap-2">
                        {item.tags.slice(0, 2).map((tag) => (
                          <span key={tag} className="px-2.5 py-1 bg-black/60 backdrop-blur-sm border border-white/10 text-[10px] text-white font-medium tracking-wide">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="absolute top-4 right-4 w-9 h-9 bg-[#984216] text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-y-2 group-hover:translate-y-0">
                        <ArrowUpRight size={16} />
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 p-5">
                        <span className="text-white/70 text-xs tracking-[0.15em] uppercase font-medium">{item.category}</span>
                        <h3 className="text-white font-semibold text-lg mt-1">{item.title}</h3>
                        <p className="text-white/70 text-sm mt-1 line-clamp-2">{item.description}</p>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

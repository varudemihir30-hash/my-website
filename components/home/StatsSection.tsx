"use client";

import { COMPANY } from "@/lib/data";
import ScrollReveal from "@/components/ui/ScrollReveal";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

export default function StatsSection() {
  return (
    <section className="bg-[#0F3D91] py-14 tablet:py-16">
      <div className="container-main">
        <div className="grid grid-cols-2 desktop:grid-cols-4 gap-8 tablet:gap-12">
          {COMPANY.stats.map((stat, i) => (
            <ScrollReveal key={stat.label} delay={i * 0.1} direction="up">
              <div className="text-center tablet:text-left">
                <div
                  className="font-semibold text-[#ffffff] leading-none mb-2"
                  style={{ fontSize: "clamp(2.5rem, 3vw + 1rem, 4.5rem)" }}
                >
                  <AnimatedCounter value={stat.value} />
                </div>
                <p className="text-[#ffffff]/70 text-sm font-medium tracking-wide">
                  {stat.label}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

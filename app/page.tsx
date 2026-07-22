import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import StatsSection from "@/components/home/StatsSection";
import ServicesSection from "@/components/home/ServicesSection";
import WhyUsSection from "@/components/home/WhyUsSection";
import ProcessSection from "@/components/home/ProcessSection";
import IndustriesSection from "@/components/home/IndustriesSection";
import SoftwareSection from "@/components/home/SoftwareSection";
import PortfolioPreview from "@/components/home/PortfolioPreview";
import CTASection from "@/components/home/CTASection";

export const metadata: Metadata = {
  title: "AS CAD Outsourcing | Expert CAD Drafting, BIM & Engineering Services",
  description:
    "Leading B2B CAD outsourcing company delivering Architectural Drafting, BIM Modeling, Structural, MEP, and Manufacturing design services with up to 60% cost savings.",
};

export default function Home() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <ServicesSection />
      <WhyUsSection />
      <ProcessSection />
      <IndustriesSection />
      <SoftwareSection />
      <PortfolioPreview />
      <CTASection />
    </>
  );
}

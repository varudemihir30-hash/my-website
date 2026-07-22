import type { Metadata } from "next";
import PortfolioPageContent from "@/components/portfolio/PortfolioPageContent";

export const metadata: Metadata = {
  title: "Portfolio — CAD & BIM Projects",
  description:
    "Browse our portfolio of 500+ CAD drafting, BIM modeling, and engineering design projects across Architectural, Structural, MEP, and Manufacturing sectors.",
};

export default function PortfolioPage() {
  return <PortfolioPageContent />;
}

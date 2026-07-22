import type { Metadata } from "next";
import ServicesPageContent from "@/components/services/ServicesPageContent";

export const metadata: Metadata = {
  title: "CAD & BIM Services",
  description:
    "Explore our comprehensive CAD outsourcing services: Architectural Drafting, Structural, MEP, BIM Modeling, CAD Conversion, and Manufacturing design support.",
};

export default function ServicesPage() {
  return <ServicesPageContent />;
}

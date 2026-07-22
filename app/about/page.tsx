import type { Metadata } from "next";
import AboutPageContent from "@/components/about/AboutPageContent";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about AS CAD Outsourcing — our mission, values, and the expert team behind precision CAD drafting and BIM modeling services worldwide.",
};

export default function AboutPage() {
  return <AboutPageContent />;
}

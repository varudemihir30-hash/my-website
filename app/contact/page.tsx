import type { Metadata } from "next";
import ContactPageContent from "@/components/contact/ContactPageContent";

export const metadata: Metadata = {
  title: "Contact Us — Get a Free Quote",
  description:
    "Contact AS CAD Outsourcing for a free project quote. Share your CAD drafting, BIM modeling, or engineering design requirements — we respond within 24 hours.",
};

export default function ContactPage() {
  return <ContactPageContent />;
}

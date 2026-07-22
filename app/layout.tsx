import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: {
    default: "AS CAD Outsourcing | Expert CAD Drafting & BIM Services",
    template: "%s | AS CAD Outsourcing",
  },
  description:
    "AS CAD Outsourcing — Your trusted B2B partner for Architectural CAD Drafting, BIM Modeling, Structural, MEP, and Manufacturing design services. Save up to 60% on CAD costs with our expert team.",
  keywords: [
    "CAD outsourcing",
    "BIM modeling",
    "architectural drafting",
    "structural drafting",
    "MEP drafting",
    "AutoCAD services",
    "Revit modeling",
    "CAD conversion",
    "engineering design support",
    "AEC outsourcing",
  ],
  authors: [{ name: "AS CAD Outsourcing" }],
  creator: "AS CAD Outsourcing",
  publisher: "AS CAD Outsourcing",
  metadataBase: new URL("https://ascadoutsourcing.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ascadoutsourcing.com",
    title: "AS CAD Outsourcing | Expert CAD Drafting & BIM Services",
    description:
      "Expert CAD drafting, BIM modeling, and engineering design support for AEC and Manufacturing firms. Up to 60% cost savings.",
    siteName: "AS CAD Outsourcing",
  },
  twitter: {
    card: "summary_large_image",
    title: "AS CAD Outsourcing | Expert CAD Drafting & BIM Services",
    description:
      "Expert CAD drafting, BIM modeling, and engineering design support for AEC firms worldwide.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="noise-overlay">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

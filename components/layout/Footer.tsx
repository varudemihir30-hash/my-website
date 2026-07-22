import Link from "next/link";
import { NAV_LINKS, COMPANY } from "@/lib/data";
import { Mail, Phone, Linkedin, Twitter } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#080808] border-t border-[#1a1a1a]">
      {/* Main Footer */}
      <div className="container-main py-16 tablet:py-20">
        <div className="grid grid-cols-1 tablet:grid-cols-2 desktop:grid-cols-4 gap-12 tablet:gap-10">
          {/* Brand */}
          <div className="desktop:col-span-2">
            <Link href="/" className="flex items-center gap-2 group mb-6 w-fit">
              <div className="w-6 h-6 border border-[#c9a96e] rotate-45 flex items-center justify-center">
                <div className="w-2 h-2 bg-[#c9a96e]" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-[#f5f5f0] font-semibold text-sm tracking-wider">
                  AS CAD
                </span>
                <span className="text-[#c9a96e] text-[9px] tracking-[0.25em] uppercase font-medium">
                  Outsourcing
                </span>
              </div>
            </Link>
            <p className="text-[#888888] text-sm leading-relaxed max-w-sm mb-6">
              Your trusted B2B CAD outsourcing partner delivering precision
              drafting, BIM modeling, and engineering design support to AEC and
              Manufacturing firms worldwide.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="mailto:info@ascadoutsourcing.com"
                className="text-[#888888] hover:text-[#c9a96e] transition-colors duration-300"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#888888] hover:text-[#c9a96e] transition-colors duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#888888] hover:text-[#c9a96e] transition-colors duration-300"
                aria-label="Twitter"
              >
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs font-medium tracking-[0.2em] uppercase text-[#c9a96e] mb-6">
              Navigation
            </h4>
            <ul className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#888888] hover:text-[#f5f5f0] transition-colors duration-300 link-underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs font-medium tracking-[0.2em] uppercase text-[#c9a96e] mb-6">
              Services
            </h4>
            <ul className="flex flex-col gap-3">
              {[
                "Architectural CAD",
                "Structural Drafting",
                "MEP Services",
                "BIM Modeling",
                "CAD Conversion",
                "Manufacturing",
              ].map((s) => (
                <li key={s}>
                  <Link
                    href="/services"
                    className="text-sm text-[#888888] hover:text-[#f5f5f0] transition-colors duration-300 link-underline"
                  >
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Contact Bar */}
      <div className="border-t border-[#1a1a1a]">
        <div className="container-main py-6">
          <div className="flex flex-col tablet:flex-row items-start tablet:items-center justify-between gap-4">
            <div className="flex flex-col tablet:flex-row gap-4 tablet:gap-8">
              <a
                href={`mailto:${COMPANY.email}`}
                className="flex items-center gap-2 text-sm text-[#888888] hover:text-[#c9a96e] transition-colors duration-300"
              >
                <Mail size={14} />
                {COMPANY.email}
              </a>
              <a
                href={`tel:${COMPANY.phone}`}
                className="flex items-center gap-2 text-sm text-[#888888] hover:text-[#c9a96e] transition-colors duration-300"
              >
                <Phone size={14} />
                {COMPANY.phone}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#1a1a1a]">
        <div className="container-main py-5">
          <div className="flex flex-col tablet:flex-row items-start tablet:items-center justify-between gap-3">
            <p className="text-xs text-[#555555]">
              © {currentYear} {COMPANY.name}. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link
                href="/privacy"
                className="text-xs text-[#555555] hover:text-[#888888] transition-colors duration-300"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-xs text-[#555555] hover:text-[#888888] transition-colors duration-300"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

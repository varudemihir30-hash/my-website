"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/data";
import clsx from "clsx";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        className={clsx(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          isScrolled
            ? "bg-[#0a0a0a]/95 backdrop-blur-md border-b border-[#222222]"
            : "bg-transparent"
        )}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
      >
        <div className="container-main">
          <div className="flex items-center justify-between h-16 tablet:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="flex items-center gap-1.5">
                <div className="w-6 h-6 border border-[#c9a96e] rotate-45 flex items-center justify-center group-hover:bg-[#c9a96e] transition-colors duration-300">
                  <div className="w-2 h-2 bg-[#c9a96e] group-hover:bg-[#0a0a0a] transition-colors duration-300" />
                </div>
                <div className="flex flex-col leading-none">
                  <span className="text-[#f5f5f0] font-semibold text-sm tracking-wider">
                    AS CAD
                  </span>
                  <span className="text-[#c9a96e] text-[9px] tracking-[0.25em] uppercase font-medium">
                    Outsourcing
                  </span>
                </div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden desktop:flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={clsx(
                    "link-underline text-sm font-medium transition-colors duration-300",
                    pathname === link.href
                      ? "text-[#c9a96e]"
                      : "text-[#aaaaaa] hover:text-[#f5f5f0]"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* CTA */}
            <div className="hidden desktop:flex items-center gap-4">
              <Link
                href="/contact"
                className="px-5 py-2.5 text-sm font-medium bg-[#c9a96e] text-[#0a0a0a] hover:bg-[#e8d5a3] transition-colors duration-300"
              >
                Get a Quote
              </Link>
            </div>

            {/* Mobile Toggle */}
            <button
              className="desktop:hidden text-[#f5f5f0] p-1"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-[#0a0a0a] flex flex-col"
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
          >
            <div className="container-main pt-24 pb-10 flex flex-col h-full">
              <nav className="flex flex-col gap-2 flex-1">
                {NAV_LINKS.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.06, duration: 0.4 }}
                  >
                    <Link
                      href={link.href}
                      className={clsx(
                        "block py-4 border-b border-[#222222] text-2xl font-semibold transition-colors duration-300",
                        pathname === link.href
                          ? "text-[#c9a96e]"
                          : "text-[#f5f5f0] hover:text-[#c9a96e]"
                      )}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="pt-8"
              >
                <Link
                  href="/contact"
                  className="block w-full text-center py-4 bg-[#c9a96e] text-[#0a0a0a] font-semibold text-sm tracking-widest uppercase hover:bg-[#e8d5a3] transition-colors"
                >
                  Get a Quote
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

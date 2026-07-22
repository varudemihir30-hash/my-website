"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import clsx from "clsx";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  external?: boolean;
}

export default function Button({
  children,
  href,
  onClick,
  variant = "primary",
  size = "md",
  className,
  type = "button",
  disabled = false,
  external = false,
}: ButtonProps) {
  const base =
    "inline-flex items-center gap-2 font-medium transition-all duration-300 cursor-pointer relative overflow-hidden group";

  const variants = {
    primary:
      "bg-[#c9a96e] text-[#0a0a0a] hover:bg-[#e8d5a3] rounded-none",
    secondary:
      "bg-[#f5f5f0] text-[#0a0a0a] hover:bg-white rounded-none",
    outline:
      "border border-[#c9a96e] text-[#c9a96e] hover:bg-[#c9a96e] hover:text-[#0a0a0a] rounded-none",
    ghost:
      "text-[#f5f5f0] hover:text-[#c9a96e] border-b border-transparent hover:border-[#c9a96e] rounded-none px-0",
  };

  const sizes = {
    sm: "px-5 py-2.5 text-sm",
    md: "px-7 py-3.5 text-sm",
    lg: "px-10 py-5 text-base",
  };

  const classes = clsx(
    base,
    variants[variant],
    variant !== "ghost" ? sizes[size] : "text-sm",
    disabled && "opacity-50 pointer-events-none",
    className
  );

  const content = (
    <motion.span
      className="relative z-10 flex items-center gap-2"
      whileHover={variant !== "ghost" ? { x: 2 } : undefined}
      transition={{ duration: 0.2 }}
    >
      {children}
    </motion.span>
  );

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {content}
    </button>
  );
}

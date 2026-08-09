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
      "bg-[#984216] text-[#ffffff] hover:bg-[#7a3412] rounded-none",
    secondary:
      "bg-[#984216] text-[#ffffff] hover:bg-white rounded-none",
    outline:
      "border border-[#0F3D91] text-[#222222] hover:bg-[#0F3D91] hover:text-[#ffffff] rounded-none",
    ghost:
      "text-[#222222] hover:text-[#222222] border-b border-transparent hover:border-[#0F3D91] rounded-none px-0",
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

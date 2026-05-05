"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface PillButtonProps {
  children: React.ReactNode;
  variant?: "gold" | "outline" | "outline-white" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
  onClick?: () => void;
  className?: string;
  icon?: React.ReactNode;
}

export function PillButton({
  children,
  variant = "gold",
  size = "md",
  href,
  onClick,
  className,
  icon,
}: PillButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 font-medium tracking-wide transition-all duration-300 rounded-full cursor-pointer";

  const variantStyles = {
    gold: "bg-gold text-black hover:bg-gold-light hover:shadow-[0_0_30px_rgba(212,175,55,0.4)]",
    outline:
      "border border-text-primary/20 text-text-primary hover:border-gold hover:text-gold hover:shadow-[0_0_20px_rgba(212,175,55,0.15)]",
    "outline-white":
      "border border-white/30 text-white hover:border-gold hover:text-gold hover:shadow-[0_0_20px_rgba(212,175,55,0.15)]",
    ghost: "text-text-secondary hover:text-gold",
  };

  const sizeStyles = {
    sm: "px-5 py-2 text-xs",
    md: "px-7 py-3 text-sm",
    lg: "px-10 py-4 text-base",
  };

  const combined = cn(baseStyles, variantStyles[variant], sizeStyles[size], className);

  const content = (
    <motion.span
      className={combined}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </motion.span>
  );

  if (href) {
    return (
      <a href={href} className="inline-block">
        {content}
      </a>
    );
  }

  return (
    <button onClick={onClick} className="inline-block">
      {content}
    </button>
  );
}

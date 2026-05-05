"use client";

import { ScrollReveal } from "./ScrollReveal";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center" | "right";
  light?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  light = false,
}: SectionHeadingProps) {
  const alignClass = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  };

  return (
    <ScrollReveal className={`mb-10 sm:mb-16 ${alignClass[align]}`}>
      {eyebrow && (
        <span className="inline-block text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-3 sm:mb-4">
          {eyebrow}
        </span>
      )}
      <h2
        className={`text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] ${
          light ? "text-black" : "text-text-primary"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 sm:mt-5 text-text-secondary text-base sm:text-lg max-w-2xl mx-auto leading-relaxed px-2 sm:px-0">
          {subtitle}
        </p>
      )}
    </ScrollReveal>
  );
}

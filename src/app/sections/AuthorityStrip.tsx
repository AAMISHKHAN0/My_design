"use client";

import { motion } from "framer-motion";
import { ScrollReveal } from "@/components/ScrollReveal";

const stats = [
  { value: "2.5M+", label: "Followers" },
  { value: "8.2%", label: "Engagement Rate" },
  { value: "150+", label: "Brand Partners" },
  { value: "45M+", label: "Monthly Impressions" },
];

export function AuthorityStrip() {
  return (
    <section className="py-12 sm:py-16 border-y border-border bg-bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 md:gap-4">
          {stats.map((stat, i) => (
            <ScrollReveal key={stat.label} delay={i * 0.1}>
              <motion.div
                className="text-center"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-gold tracking-tight">
                  {stat.value}
                </div>
                <div className="mt-1 sm:mt-2 text-text-muted text-xs sm:text-sm font-medium tracking-wide uppercase">
                  {stat.label}
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/SectionHeading";
import { ScrollReveal } from "@/components/ScrollReveal";
import { ExternalLink } from "lucide-react";

const features = [
  {
    title: "Paris Fashion Week",
    category: "Fashion",
    image:
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80",
    engagement: "1.2M views",
  },
  {
    title: "Santorini Summer",
    category: "Travel",
    image:
      "https://images.unsplash.com/photo-1527631746610-bca00a040d60?w=800&q=80",
    engagement: "890K views",
  },
  {
    title: "Luxury Skincare Routine",
    category: "Beauty",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80",
    engagement: "2.1M views",
  },
];

export function FeaturedContent() {
  return (
    <section className="py-16 sm:py-24 md:py-32 bg-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="Featured"
          title="Latest Campaigns"
          subtitle="High-impact content that drives engagement and brand affinity across platforms."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {features.map((feature, i) => (
            <ScrollReveal key={feature.title} delay={i * 0.15}>
              <motion.div
                className="group relative rounded-[2rem] overflow-hidden bg-bg-card border border-border cursor-pointer"
                whileHover={{ y: -8 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="relative aspect-[16/10] sm:aspect-[4/5] overflow-hidden">
                  <img
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80" />

                  {/* Top Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-4 py-1.5 bg-gold/90 text-black text-xs font-bold tracking-wider uppercase rounded-full">
                      {feature.category}
                    </span>
                  </div>

                  {/* Hover Icon */}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center">
                      <ExternalLink className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-text-primary mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gold text-sm font-medium">{feature.engagement}</p>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

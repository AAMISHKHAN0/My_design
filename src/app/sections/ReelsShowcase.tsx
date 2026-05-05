"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/SectionHeading";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Play, ChevronLeft, ChevronRight } from "lucide-react";

const reels = [
  {
    title: "Morning Routine",
    views: "3.4M",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80",
  },
  {
    title: "NYC Street Style",
    views: "2.1M",
    image:
      "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&q=80",
  },
  {
    title: "Bali Retreat",
    views: "4.7M",
    image:
      "https://images.unsplash.com/photo-1527631746610-bca00a040d60?w=600&q=80",
  },
  {
    title: "GRWM: Gala Night",
    views: "1.8M",
    image:
      "https://images.unsplash.com/photo-1566737236500-c8ac43014a67?w=600&q=80",
  },
  {
    title: "Luxury Haul",
    views: "5.2M",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&q=80",
  },
];

export function ReelsShowcase() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (scrollRef.current) {
      const amount = 340;
      scrollRef.current.scrollBy({
        left: dir === "left" ? -amount : amount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="reels" className="py-16 sm:py-24 md:py-32 bg-bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between mb-10 sm:mb-16">
          <div>
            <SectionHeading
              eyebrow="Viral Content"
              title="Trending Reels"
              subtitle="Short-form content that captures millions of views and drives cultural conversations."
              align="left"
            />
          </div>
          <div className="hidden md:flex gap-2">
            <motion.button
              onClick={() => scroll("left")}
              className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-text-secondary cursor-pointer"
              whileHover={{ scale: 1.1, borderColor: "#d4af37", color: "#d4af37" }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>
            <motion.button
              onClick={() => scroll("right")}
              className="w-12 h-12 rounded-full border border-border flex items-center justify-center text-text-secondary cursor-pointer"
              whileHover={{ scale: 1.1, borderColor: "#d4af37", color: "#d4af37" }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {reels.map((reel, i) => (
            <ScrollReveal key={reel.title} delay={i * 0.1} className="snap-start shrink-0">
              <motion.div
                className="relative w-[260px] sm:w-[280px] md:w-[320px] aspect-[9/16] rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden group cursor-pointer"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.4 }}
              >
                <img
                  src={reel.image}
                  alt={reel.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-16 h-16 bg-gold/90 rounded-full flex items-center justify-center backdrop-blur-sm">
                    <Play className="w-6 h-6 text-black ml-1" fill="black" />
                  </div>
                </div>

                {/* Info */}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="text-lg font-bold text-text-primary mb-1">
                    {reel.title}
                  </h3>
                  <p className="text-gold text-sm font-medium">{reel.views} views</p>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

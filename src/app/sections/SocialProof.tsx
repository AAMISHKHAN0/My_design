"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/SectionHeading";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Star } from "lucide-react";

const testimonials = [
  {
    quote:
      "Elara doesn't just promote products — she creates desire. Our campaign with her delivered a 340% ROI.",
    author: "Sarah Chen",
    role: "Marketing Director, L'Oréal",
    rating: 5,
  },
  {
    quote:
      "The most professional influencer we've partnered with. Her content quality and audience engagement are unmatched.",
    author: "Marcus Webb",
    role: "Brand Manager, Gucci",
    rating: 5,
  },
  {
    quote:
      "Working with Elara transformed our brand perception. She brought an authenticity that resonated deeply with our target demographic.",
    author: "Isabella Rossi",
    role: "CMO, Valentino Beauty",
    rating: 5,
  },
];

export function SocialProof() {
  return (
    <section className="py-16 sm:py-24 md:py-32 bg-bg-card border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="Testimonials"
          title="What Brands Say"
          subtitle="Real partnerships. Measurable results. Lasting impressions."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {testimonials.map((testimonial, i) => (
            <ScrollReveal key={testimonial.author} delay={i * 0.15}>
              <motion.div
                className="h-full rounded-[1.5rem] sm:rounded-[2rem] bg-bg border border-border p-6 sm:p-8 flex flex-col"
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
              >
                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: testimonial.rating }).map((_, j) => (
                    <Star
                      key={j}
                      className="w-4 h-4 text-gold fill-gold"
                    />
                  ))}
                </div>

                <blockquote className="text-text-primary text-lg leading-relaxed mb-8 flex-1">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold/30 to-gold/10 flex items-center justify-center text-gold font-bold text-sm">
                    {testimonial.author
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <div className="font-semibold text-text-primary text-sm">
                      {testimonial.author}
                    </div>
                    <div className="text-text-muted text-xs">{testimonial.role}</div>
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

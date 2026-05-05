"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/SectionHeading";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Quote } from "lucide-react";

export function About() {
  return (
    <section className="py-16 sm:py-24 md:py-32 bg-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-20 items-center">
          {/* Image */}
          <ScrollReveal direction="left">
            <div className="relative">
              <motion.div
                className="rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden aspect-[3/4]"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.6 }}
              >
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&q=80"
                  alt="Elara Voss"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              {/* Floating Badge */}
              <motion.div
                className="absolute -bottom-4 -right-2 sm:-bottom-6 sm:-right-6 bg-gold text-black px-4 sm:px-6 py-2 sm:py-4 rounded-full font-bold text-xs sm:text-sm"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.5 }}
              >
                5+ Years of Influence
              </motion.div>
            </div>
          </ScrollReveal>

          {/* Text */}
          <div>
            <SectionHeading
              eyebrow="About"
              title="The Woman Behind The Brand"
              align="left"
            />

            <ScrollReveal delay={0.1}>
              <p className="text-text-secondary text-base sm:text-lg leading-relaxed mb-4 sm:mb-6">
                Elara Voss is a luxury fashion and lifestyle influencer based in
                Los Angeles. With a refined eye for aesthetics and an authentic
                voice that resonates with millions, she has built a brand
                synonymous with elegance, aspiration, and cultural relevance.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <p className="text-text-secondary text-base sm:text-lg leading-relaxed mb-6 sm:mb-10">
                From front-row seats at Fashion Week to exclusive brand
                partnerships with the world&apos;s most coveted labels, Elara curates
                content that defines what it means to live beautifully in the
                modern era.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <div className="relative pl-6 sm:pl-8 border-l-2 border-gold">
                <Quote className="absolute -left-3 -top-1 w-5 h-5 sm:w-6 sm:h-6 text-gold bg-bg" />
                <blockquote className="text-text-primary text-lg sm:text-xl md:text-2xl font-medium italic leading-relaxed">
                  Style is not just what you wear. It is how you move through the
                  world.
                </blockquote>
                <cite className="block mt-3 sm:mt-4 text-gold text-xs sm:text-sm font-semibold not-italic tracking-wide uppercase">
                  — Elara Voss
                </cite>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}

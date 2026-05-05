"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/SectionHeading";
import { ScrollReveal } from "@/components/ScrollReveal";
import { PillButton } from "@/components/PillButton";
import { ArrowRight, Mail } from "lucide-react";

const brands = [
  "CHANEL",
  "DIOR",
  "GUCCI",
  "PRADA",
  "BALENCIAGA",
  "VERSACE",
  "VALENTINO",
  "BURBERRY",
  "GIVENCHY",
  "SAINT LAURENT",
];

export function BrandCollaboration() {
  return (
    <section id="collaborate" className="py-16 sm:py-24 md:py-32 bg-bg-card border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="Partnerships"
          title="Brands I've Worked With"
          subtitle="Trusted by luxury houses and global brands to create authentic, high-impact campaigns."
        />

        {/* Marquee Brands */}
        <ScrollReveal>
          <div className="relative overflow-hidden py-10 mb-16">
            <motion.div
              className="flex gap-12 whitespace-nowrap"
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                duration: 25,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              {[...brands, ...brands].map((brand, i) => (
                <span
                  key={`${brand}-${i}`}
                  className="text-xl sm:text-2xl md:text-3xl font-black text-text-muted/30 hover:text-gold transition-colors duration-500 cursor-default select-none"
                >
                  {brand}
                </span>
              ))}
            </motion.div>
          </div>
        </ScrollReveal>

        {/* CTA Card */}
        <ScrollReveal>
          <div className="relative rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden bg-gradient-to-br from-bg-elevated to-bg border border-border p-6 sm:p-10 md:p-16 text-center">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-gold/5 rounded-full blur-3xl" />

            <div className="relative z-10 max-w-2xl mx-auto">
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-text-primary mb-3 sm:mb-4">
                Ready to Collaborate?
              </h3>
              <p className="text-text-secondary text-base sm:text-lg mb-6 sm:mb-8 leading-relaxed">
                Whether it is a product launch, brand campaign, or long-term
                ambassadorship, let&apos;s create something extraordinary together.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <PillButton variant="gold" size="lg" href="mailto:hello@elaravoss.com">
                  <Mail className="w-4 h-4" /> Get in Touch
                </PillButton>
                <PillButton
                  variant="outline"
                  size="lg"
                  href="#"
                >
                  Download Media Kit <ArrowRight className="w-4 h-4" />
                </PillButton>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

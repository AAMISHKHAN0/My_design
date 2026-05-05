"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/SectionHeading";
import { ScrollReveal } from "@/components/ScrollReveal";
import { PillButton } from "@/components/PillButton";
import { ShoppingBag, Sparkles } from "lucide-react";
import { useState } from "react";

export function ShopPlaceholder() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <section className="py-16 sm:py-24 md:py-32 bg-bg relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] bg-gold/5 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <SectionHeading
          eyebrow="Shop"
          title="The Collection"
          subtitle="Curated pieces from my wardrobe, beauty essentials, and lifestyle favorites — coming soon."
        />

        <ScrollReveal>
          <div className="max-w-2xl mx-auto text-center">
            <motion.div
              className="inline-flex items-center gap-2 px-5 py-2 bg-gold/10 border border-gold/20 rounded-full text-gold text-sm font-semibold mb-8"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Sparkles className="w-4 h-4" />
              Launching Q3 2025
            </motion.div>

            <div className="grid grid-cols-3 gap-4 mb-10">
              {[
                "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80",
                "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=400&q=80",
                "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=400&q=80",
              ].map((src, i) => (
                <motion.div
                  key={i}
                  className="aspect-square rounded-[1rem] sm:rounded-[1.5rem] overflow-hidden border border-border opacity-40"
                  whileHover={{ opacity: 1, scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <img
                    src={src}
                    alt="Coming soon"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              ))}
            </div>

            {!submitted ? (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              >
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 px-6 py-4 bg-bg-card border border-border rounded-full text-text-primary placeholder:text-text-muted focus:outline-none focus:border-gold transition-colors"
                />
                <PillButton variant="gold" size="md">
                  <ShoppingBag className="w-4 h-4" /> Notify Me
                </PillButton>
              </form>
            ) : (
              <motion.div
                className="text-gold font-semibold text-lg"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                You are on the list. We will be in touch.
              </motion.div>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

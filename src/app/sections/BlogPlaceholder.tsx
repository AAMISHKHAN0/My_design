"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/SectionHeading";
import { ScrollReveal } from "@/components/ScrollReveal";
import { ArrowUpRight, Calendar } from "lucide-react";

const posts = [
  {
    title: "How to Build a Capsule Wardrobe That Actually Works",
    excerpt:
      "The 15-piece system that transformed my closet and simplified my mornings.",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&q=80",
    date: "Jan 15, 2025",
    readTime: "6 min read",
  },
  {
    title: "My Skincare Routine: The Products I Actually Use",
    excerpt:
      "No sponsorships, no filters. The real products behind the glow.",
    image:
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&q=80",
    date: "Jan 08, 2025",
    readTime: "8 min read",
  },
  {
    title: "Paris Fashion Week Diary: Behind the Seams",
    excerpt:
      "An exclusive look at the shows, fittings, and chaos behind the glamour.",
    image:
      "https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?w=600&q=80",
    date: "Dec 22, 2024",
    readTime: "10 min read",
  },
];

export function BlogPlaceholder() {
  return (
    <section className="py-16 sm:py-24 md:py-32 bg-bg-card border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="Journal"
          title="From The Blog"
          subtitle="Style guides, travel diaries, and the stories behind the content."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {posts.map((post, i) => (
            <ScrollReveal key={post.title} delay={i * 0.15}>
              <motion.article
                className="group cursor-pointer"
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
              >
                <div className="relative rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden aspect-[16/10] sm:aspect-[4/3] mb-4 sm:mb-5 border border-border">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowUpRight className="w-4 h-4 text-white" />
                  </div>
                </div>

                <div className="flex items-center gap-3 text-text-muted text-xs mb-3">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {post.date}
                  </span>
                  <span>{post.readTime}</span>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-text-primary mb-1 sm:mb-2 group-hover:text-gold transition-colors leading-snug">
                  {post.title}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed line-clamp-2 sm:line-clamp-none">
                  {post.excerpt}
                </p>
              </motion.article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

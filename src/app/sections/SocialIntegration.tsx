"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/SectionHeading";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SocialIcon } from "@/components/SocialIcon";

const platforms = [
  {
    name: "Instagram",
    handle: "@elaravoss",
    followers: "2.5M",
    icon: "instagram" as const,
    bgColor: "bg-[#E1306C]",
    href: "https://instagram.com",
  },
  {
    name: "TikTok",
    handle: "@elaravoss",
    followers: "4.1M",
    icon: "tiktok" as const,
    bgColor: "bg-black",
    href: "https://tiktok.com",
  },
  {
    name: "YouTube",
    handle: "Elara Voss",
    followers: "850K",
    icon: "youtube" as const,
    bgColor: "bg-[#FF0000]",
    href: "https://youtube.com",
  },
  {
    name: "X / Twitter",
    handle: "@elaravoss",
    followers: "320K",
    icon: "x" as const,
    bgColor: "bg-black",
    href: "https://x.com",
  },
];

export function SocialIntegration() {
  return (
    <section className="py-16 sm:py-24 md:py-32 bg-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="Connect"
          title="Find Me Everywhere"
          subtitle="Follow along for daily style inspiration, behind-the-scenes content, and exclusive updates."
        />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {platforms.map((platform, i) => (
            <ScrollReveal key={platform.name} delay={i * 0.1}>
              <motion.a
                href={platform.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-[1.5rem] sm:rounded-[2rem] bg-bg-card border border-border p-5 sm:p-8 hover:border-gold/30 transition-all duration-500"
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
              >
                <div
                  className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full ${platform.bgColor} flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  <SocialIcon platform={platform.icon} className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-text-primary mb-1">
                  {platform.name}
                </h3>
                <p className="text-text-muted text-xs sm:text-sm mb-3 sm:mb-4">{platform.handle}</p>
                <div className="text-gold font-black text-xl sm:text-2xl tracking-tight">
                  {platform.followers}
                  <span className="text-text-muted text-xs sm:text-sm font-normal ml-1">
                    followers
                  </span>
                </div>
              </motion.a>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

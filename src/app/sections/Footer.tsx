"use client";

import { motion } from "framer-motion";
import { PillButton } from "@/components/PillButton";
import { ArrowRight, Mail } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#" },
  { label: "About", href: "#about" },
  { label: "Reels", href: "#reels" },
  { label: "Collaborate", href: "#collaborate" },
  { label: "Shop", href: "#shop" },
  { label: "Blog", href: "#blog" },
];

const socials = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "TikTok", href: "https://tiktok.com" },
  { label: "YouTube", href: "https://youtube.com" },
  { label: "X", href: "https://x.com" },
];

export function Footer() {
  return (
    <footer className="bg-bg pt-16 sm:pt-24 pb-8 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* CTA */}
        <div className="text-center mb-12 sm:mb-20">
          <motion.h2
            className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-4 sm:mb-6"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-gold-light to-gold">
              LET&apos;S CREATE
            </span>
            <br />
            <span className="text-text-primary">TOGETHER</span>
          </motion.h2>
          <motion.p
            className="text-text-secondary text-lg max-w-xl mx-auto mb-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Open to partnerships, brand campaigns, and creative collaborations.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <PillButton variant="gold" size="lg" href="mailto:hello@elaravoss.com">
              <Mail className="w-4 h-4" /> Get in Touch
            </PillButton>
          </motion.div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10 mb-12 sm:mb-16 pb-12 sm:pb-16 border-b border-border">
          <div className="col-span-2 md:col-span-2">
            <div className="text-2xl font-black tracking-tight text-text-primary mb-4">
              ELARA<span className="text-gold">VOSS</span>
            </div>
            <p className="text-text-muted text-sm leading-relaxed max-w-sm">
              Luxury fashion and lifestyle influencer creating aspirational
              content for a global audience.
            </p>
          </div>

          <div>
            <h4 className="text-text-primary font-semibold text-sm mb-4 tracking-wide uppercase">
              Navigation
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-text-muted hover:text-gold transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-text-primary font-semibold text-sm mb-4 tracking-wide uppercase">
              Social
            </h4>
            <ul className="space-y-3">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-text-muted hover:text-gold transition-colors text-sm inline-flex items-center gap-1 group"
                  >
                    {social.label}
                    <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-text-muted text-xs">
          <p> 2025 Elara Voss. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gold transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-gold transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

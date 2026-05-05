"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { label: "Home", href: "#" },
  { label: "Reels", href: "#reels" },
  { label: "About", href: "#about" },
  { label: "Collaborate", href: "#collaborate" },
  { label: "Blog", href: "#blog" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled
            ? "bg-bg/80 backdrop-blur-xl border-b border-border"
            : "bg-transparent"
        )}
        data-scrolled={scrolled}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className={cn(
            "text-xl font-black tracking-tight transition-colors",
            scrolled ? "text-text-primary" : "text-white"
          )}>
            ELARA<span className="text-gold">VOSS</span>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-6">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={cn(
                  "text-sm transition-colors font-medium",
                  scrolled 
                    ? "text-text-secondary hover:text-gold" 
                    : "text-white/80 hover:text-white"
                )}
              >
                {link.label}
              </a>
            ))}
            <a
              href="mailto:hello@elaravoss.com"
              className="px-5 py-2 text-sm font-medium bg-gold text-black rounded-full hover:bg-gold-light transition-colors"
            >
              Contact
            </a>
            <ThemeToggle />
          </div>

          {/* Mobile Toggle + Theme */}
          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <button
              className={cn(
                "w-10 h-10 flex items-center justify-center",
                scrolled ? "text-text-primary" : "text-white"
              )}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-bg/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {links.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                className="text-2xl font-bold text-text-primary hover:text-gold transition-colors"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </motion.a>
            ))}
            <motion.a
              href="mailto:hello@elaravoss.com"
              className="mt-4 px-8 py-3 bg-gold text-black rounded-full font-semibold"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              onClick={() => setMenuOpen(false)}
            >
              Contact
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks, siteConfig } from "@/lib/data";
import { useBooking } from "@/context/BookingContext";

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { openBooking } = useBooking();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled
            ? "py-4 px-6 lg:px-10 bg-warm-white/92 backdrop-blur-xl border-b border-gold/15"
            : "py-6 lg:py-7 px-6 lg:px-10 bg-transparent"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
      >
        {/* Logo */}
        <a href="#" className="flex items-center gap-1.5">
          <span className="text-gold text-[10px]">✦</span>
          <span
            className={`font-display text-[22px] font-medium tracking-[3px] transition-colors duration-300 ${
              scrolled ? "text-charcoal" : "text-cream"
            }`}
          >
            JOCEL
          </span>
          <span
            className={`font-body text-[13px] font-light italic ml-1 transition-colors duration-300 ${
              scrolled ? "text-muted" : "text-white/70"
            }`}
          >
            beauty lounge
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <motion.a
              key={link.label}
              href={link.href}
              className={`font-sans text-[11px] font-medium tracking-[3px] uppercase no-underline transition-colors duration-300 ${
                scrolled ? "text-charcoal" : "text-cream"
              }`}
              whileHover={{ opacity: 0.6 }}
            >
              {link.label}
            </motion.a>
          ))}
          <motion.button
            type="button"
            onClick={openBooking}
            className="font-sans text-[11px] font-medium tracking-[2px] uppercase bg-gold text-warm-white px-6 py-2.5 no-underline"
            whileHover={{ scale: 1.03, backgroundColor: "#D4B87A" }}
            whileTap={{ scale: 0.97 }}
          >
            Book Now
          </motion.button>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="lg:hidden z-[60] relative"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? (
            <X
              size={24}
              className="text-charcoal"
            />
          ) : (
            <Menu
              size={24}
              className={scrolled ? "text-charcoal" : "text-cream"}
            />
          )}
        </button>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[55] bg-warm-white flex flex-col items-center justify-center gap-8"
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="font-display text-3xl text-charcoal no-underline"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </motion.a>
            ))}
            <motion.button
              type="button"
              onClick={() => {
                openBooking();
                setMenuOpen(false);
              }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: navLinks.length * 0.08, duration: 0.5 }}
              className="mt-4 bg-gold text-warm-white font-sans text-sm tracking-[2px] uppercase px-10 py-4 no-underline"
            >
              Book Now
            </motion.button>

            {/* Social links in mobile menu */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex gap-6 mt-8"
            >
              <a
                href={siteConfig.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans text-[10px] tracking-[2px] uppercase text-muted"
              >
                Instagram
              </a>
              <a
                href={siteConfig.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans text-[10px] tracking-[2px] uppercase text-muted"
              >
                Facebook
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

"use client";

import { motion } from "framer-motion";
import FadeInUp from "@/components/shared/FadeInUp";
import SectionHeader from "@/components/shared/SectionHeader";
import { galleryImages, siteConfig } from "@/lib/data";

export default function GallerySection() {
  return (
    <section id="gallery" className="bg-charcoal section-padding">
      <div className="max-w-[1400px] mx-auto">
        <SectionHeader
          label="@jocelbeautylounge"
          title="Beauty"
          titleAccent="Gallery"
          subtitle="Follow us on Instagram & Facebook for daily inspiration"
          light
        />

        {/* Image Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {galleryImages.map((img, i) => (
            <FadeInUp key={i} delay={i * 0.08}>
              <motion.div
                className={`overflow-hidden cursor-pointer relative ${
                  i % 3 === 0 ? "h-[280px] md:h-[400px]" : "h-[240px] md:h-[320px]"
                }`}
                whileHover={{ scale: 0.98 }}
                transition={{ duration: 0.3 }}
              >
                <motion.img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{
                    duration: 0.6,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
                {/* Hover Overlay */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute inset-0 bg-gold/25 flex items-center justify-center"
                >
                  <span className="text-cream text-2xl">✦</span>
                </motion.div>
              </motion.div>
            </FadeInUp>
          ))}
        </div>

        {/* Social Links */}
        <FadeInUp delay={0.3}>
          <div className="flex justify-center gap-8 mt-14">
            <motion.a
              href={siteConfig.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans text-xs tracking-[3px] uppercase text-gold no-underline flex items-center gap-2"
              whileHover={{ opacity: 0.7 }}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="5" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
              </svg>
              Instagram
            </motion.a>
            <motion.a
              href={siteConfig.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans text-xs tracking-[3px] uppercase text-gold no-underline flex items-center gap-2"
              whileHover={{ opacity: 0.7 }}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
              </svg>
              Facebook
            </motion.a>
          </div>
        </FadeInUp>
      </div>
    </section>
  );
}

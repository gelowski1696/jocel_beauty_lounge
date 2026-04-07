"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import FadeInUp from "@/components/shared/FadeInUp";
import SectionHeader from "@/components/shared/SectionHeader";
import { services } from "@/lib/data";

export default function ServicesSection() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section id="services" className="bg-cream section-padding">
      <div className="max-w-[1200px] mx-auto">
        <SectionHeader
          label="What We Offer"
          title="Our"
          titleAccent="Services"
        />

        {/* Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {services.map((service, i) => (
            <FadeInUp key={service.title} delay={i * 0.12}>
              <motion.div
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="relative overflow-hidden cursor-pointer h-[420px] md:h-[520px] bg-charcoal"
                whileHover={{ y: -8 }}
                transition={{
                  duration: 0.4,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {/* Image */}
                <motion.img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover absolute inset-0"
                  animate={{
                    scale: hoveredIdx === i ? 1.08 : 1,
                    filter:
                      hoveredIdx === i
                        ? "brightness(0.4)"
                        : "brightness(0.55)",
                  }}
                  transition={{
                    duration: 0.6,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />

                {/* Content Overlay */}
                <div className="absolute inset-0 z-[2] flex flex-col justify-end p-6 md:p-7">
                  <span className="font-sans text-[9px] tracking-[4px] uppercase text-gold mb-2">
                    {service.price}
                  </span>
                  <h3 className="font-display text-2xl md:text-[32px] font-medium text-cream mb-1">
                    {service.title}
                  </h3>
                  <span className="font-body text-base italic text-rose-soft mb-3">
                    {service.tagline}
                  </span>

                  <AnimatePresence>
                    {hoveredIdx === i && (
                      <motion.p
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.35 }}
                        className="font-sans text-[13px] font-light leading-relaxed text-cream/80 m-0"
                      >
                        {service.description}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>

                {/* Arrow */}
                <motion.div
                  className="absolute top-5 right-5 z-[3] w-10 h-10 border border-gold/40 flex items-center justify-center text-gold text-lg"
                  animate={{
                    rotate: hoveredIdx === i ? 0 : -45,
                  }}
                  transition={{ duration: 0.3 }}
                >
                  →
                </motion.div>
              </motion.div>
            </FadeInUp>
          ))}
        </div>
      </div>
    </section>
  );
}

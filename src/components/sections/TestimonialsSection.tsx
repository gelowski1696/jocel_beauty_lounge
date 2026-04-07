"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import FadeInUp from "@/components/shared/FadeInUp";
import SectionHeader from "@/components/shared/SectionHeader";
import { testimonials } from "@/lib/data";

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="testimonials"
      className="bg-warm-white section-padding relative overflow-hidden"
    >
      {/* Giant Decorative Quote */}
      <div
        className="absolute top-12 md:top-20 left-1/2 -translate-x-1/2 font-display text-[150px] md:text-[200px] text-gold/[0.08] leading-none pointer-events-none select-none"
        aria-hidden="true"
      >
        &ldquo;
      </div>

      <div className="max-w-[800px] mx-auto text-center relative z-10">
        <SectionHeader
          label="Client Love"
          title="What They"
          titleAccent="Say"
        />

        {/* Testimonial Carousel */}
        <div className="min-h-[220px] md:min-h-[200px] relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {/* Stars */}
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: testimonials[active].rating }).map(
                  (_, i) => (
                    <span key={i} className="text-gold text-base">
                      ★
                    </span>
                  )
                )}
              </div>

              {/* Quote */}
              <p className="font-body text-xl md:text-2xl font-normal italic leading-relaxed text-charcoal mb-8">
                &ldquo;{testimonials[active].text}&rdquo;
              </p>

              {/* Divider */}
              <div className="w-[30px] h-px bg-gold mx-auto mb-4" />

              {/* Name */}
              <span className="font-sans text-xs font-medium tracking-[3px] uppercase text-muted">
                {testimonials[active].name}
              </span>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dot Indicators */}
        <div className="flex justify-center gap-3 mt-12">
          {testimonials.map((_, i) => (
            <motion.button
              key={i}
              onClick={() => setActive(i)}
              className="p-0 border-none cursor-pointer transition-all duration-300"
              style={{
                width: active === i ? 32 : 8,
                height: 8,
                borderRadius: active === i ? 4 : "50%",
                background:
                  active === i ? "#C4A265" : "rgba(196,162,101,0.3)",
              }}
              whileHover={{ scale: 1.2 }}
              aria-label={`Show testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

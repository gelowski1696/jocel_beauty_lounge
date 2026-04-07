"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import FadeInUp from "@/components/shared/FadeInUp";

export default function ParallaxQuote() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-60, 60]);

  return (
    <section ref={ref} className="relative h-[350px] md:h-[450px] overflow-hidden">
      {/* Parallax Background */}
      <motion.div
        style={{ y }}
        className="absolute -inset-y-[60px] inset-x-0"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=1600&h=600&fit=crop"
          alt="Beauty atmosphere"
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-charcoal/65" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
        <FadeInUp>
          <p
            className="font-body font-light italic text-cream max-w-[700px] leading-relaxed"
            style={{ fontSize: "clamp(24px, 4vw, 48px)" }}
          >
            &ldquo;Beauty begins the moment you decide to be yourself.&rdquo;
          </p>
        </FadeInUp>
        <FadeInUp delay={0.2}>
          <span className="font-sans text-[10px] tracking-[4px] uppercase text-gold mt-6 block">
            — Coco Chanel
          </span>
        </FadeInUp>
      </div>
    </section>
  );
}

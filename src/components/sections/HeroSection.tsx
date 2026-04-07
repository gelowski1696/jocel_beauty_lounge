"use client";

import { motion } from "framer-motion";
import MagneticButton from "@/components/shared/MagneticButton";
import { useBooking } from "@/context/BookingContext";

export default function HeroSection() {
  const { openBooking } = useBooking();

  return (
    <section className="relative h-screen min-h-[700px] overflow-hidden bg-charcoal">
      {/* Background Image with Ken Burns */}
      <motion.div
        className="absolute inset-0 z-0"
        animate={{ scale: [1, 1.08] }}
        transition={{
          duration: 20,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "linear",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1600&h=1000&fit=crop&q=80"
          alt="Jocel Beauty Lounge"
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Gradient Overlay */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(180deg, rgba(44,44,44,0.45) 0%, rgba(61,43,31,0.65) 60%, rgba(44,44,44,0.85) 100%)",
        }}
      />

      {/* Decorative Corner Frame */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute z-[2] pointer-events-none border border-gold/20 hidden md:block"
        style={{ top: 60, left: 40, right: 40, bottom: 60 }}
      />

      {/* Hero Content */}
      <div className="relative z-[3] h-full flex flex-col justify-center items-center text-center px-6">
        {/* Establishment Label */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="font-sans text-[11px] font-medium tracking-mega-wide uppercase text-gold mb-7"
        >
          ✦ &nbsp; Est. Beauty Lounge &nbsp; ✦
        </motion.div>

        {/* Title - Jocel */}
        <div className="overflow-hidden mb-2">
          <motion.h1
            initial={{ y: "120%" }}
            animate={{ y: 0 }}
            transition={{
              duration: 1,
              ease: [0.22, 1, 0.36, 1],
              delay: 0.8,
            }}
            className="font-display font-normal text-cream leading-none tracking-tight"
            style={{ fontSize: "clamp(42px, 8vw, 96px)" }}
          >
            Jocel
          </motion.h1>
        </div>

        {/* Title - Beauty Lounge */}
        <div className="overflow-hidden mb-6">
          <motion.h1
            initial={{ y: "120%" }}
            animate={{ y: 0 }}
            transition={{
              duration: 1,
              ease: [0.22, 1, 0.36, 1],
              delay: 0.95,
            }}
            className="font-body font-light italic text-gold leading-none"
            style={{ fontSize: "clamp(38px, 7vw, 88px)" }}
          >
            Beauty Lounge
          </motion.h1>
        </div>

        {/* Gold Line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{
            delay: 1.3,
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="w-20 h-px bg-gold mb-7"
        />

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="font-sans text-sm font-light tracking-[3px] uppercase text-cream/75 max-w-[500px] leading-loose"
        >
          Where beauty meets artistry — Hair · Nails · Lashes · Skin
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.8 }}
          className="mt-11 flex flex-col sm:flex-row gap-4"
        >
          <MagneticButton variant="gold" onClick={openBooking}>
            Book Appointment
          </MagneticButton>
          <MagneticButton
            variant="outline"
            href="#services"
            className="!text-cream !border-cream/30 hover:!bg-cream/10"
          >
            Our Services
          </MagneticButton>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-[3] flex flex-col items-center gap-2"
      >
        <span className="font-sans text-[9px] tracking-[3px] uppercase text-cream/50">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          className="w-px h-10"
          style={{
            background:
              "linear-gradient(180deg, rgba(196,162,101,0.6) 0%, transparent 100%)",
          }}
        />
      </motion.div>
    </section>
  );
}

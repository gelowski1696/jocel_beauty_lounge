"use client";

import { motion } from "framer-motion";
import FadeInUp from "@/components/shared/FadeInUp";
import { stats } from "@/lib/data";

export default function AboutSection() {
  return (
    <section id="about" className="bg-warm-white section-padding">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Left: Image Collage */}
        <FadeInUp>
          <div className="relative w-full" style={{ paddingTop: "120%" }}>
            {/* Large image */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=500&h=650&fit=crop"
              alt="Beauty treatment at Jocel"
              className="absolute top-0 left-0 w-[72%] h-[70%] object-cover"
            />
            {/* Smaller overlapping image */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=400&h=500&fit=crop"
              alt="Jocel salon interior"
              className="absolute bottom-0 right-0 w-[60%] h-[50%] object-cover border-[6px] border-warm-white"
            />
            {/* Gold accent box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gold px-9 py-7 text-center z-10"
            >
              <span className="font-display text-4xl font-semibold text-warm-white block">
                5+
              </span>
              <span className="font-sans text-[9px] tracking-[3px] uppercase text-white/80">
                Years of Beauty
              </span>
            </motion.div>
          </div>
        </FadeInUp>

        {/* Right: Content */}
        <div>
          <FadeInUp>
            <span className="font-sans text-[11px] font-medium tracking-ultra-wide uppercase text-gold">
              Our Story
            </span>
          </FadeInUp>

          <FadeInUp delay={0.1}>
            <h2 className="font-display text-3xl md:text-[44px] font-normal text-charcoal mt-5 mb-3 leading-tight">
              Where Every Detail
              <br />
              <em className="font-body font-light text-gold not-italic">
                Is an Art Form
              </em>
            </h2>
          </FadeInUp>

          <FadeInUp delay={0.2}>
            <div className="w-[50px] h-px bg-gold my-6" />
          </FadeInUp>

          <FadeInUp delay={0.3}>
            <p className="font-body text-xl font-normal leading-relaxed text-muted mb-5">
              Jocel Beauty Lounge was born from a simple belief — that everyone
              deserves a space where they feel truly beautiful. Nestled in the
              heart of the community, our lounge combines skilled artistry with
              a warm, welcoming atmosphere.
            </p>
          </FadeInUp>

          <FadeInUp delay={0.4}>
            <p className="font-body text-xl font-normal leading-relaxed text-muted mb-9">
              From transformative hair services and intricate nail art to
              flawless lash extensions and rejuvenating skin treatments — we
              pour passion into every detail, ensuring you leave feeling your
              most radiant self.
            </p>
          </FadeInUp>

          <FadeInUp delay={0.5}>
            <div className="flex gap-10 md:gap-12">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <span className="font-display text-3xl font-medium text-charcoal block">
                    {stat.value}
                    {stat.suffix}
                  </span>
                  <span className="font-sans text-[10px] tracking-[2px] uppercase text-muted">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </FadeInUp>
        </div>
      </div>
    </section>
  );
}

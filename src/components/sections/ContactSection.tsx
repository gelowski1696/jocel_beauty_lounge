"use client";

import { motion } from "framer-motion";
import { MapPin, MessageCircle, Clock } from "lucide-react";
import FadeInUp from "@/components/shared/FadeInUp";
import SectionHeader from "@/components/shared/SectionHeader";
import MagneticButton from "@/components/shared/MagneticButton";
import { contactInfo, siteConfig } from "@/lib/data";
import { useBooking } from "@/context/BookingContext";

const iconMap = {
  MapPin,
  MessageCircle,
  Clock,
};

export default function ContactSection() {
  const { openBooking } = useBooking();

  return (
    <section id="contact" className="bg-cream section-padding">
      <div className="max-w-[1200px] mx-auto">
        <SectionHeader
          label="Get In Touch"
          title="Book Your"
          titleAccent="Visit"
        />

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
          {contactInfo.map((item, i) => {
            const Icon = iconMap[item.icon];
            return (
              <FadeInUp key={item.title} delay={i * 0.12}>
                <motion.div
                  className="text-center p-10 md:p-12 bg-warm-white border border-gold/15"
                  whileHover={{
                    y: -4,
                    borderColor: "rgba(196,162,101,0.4)",
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex justify-center mb-5">
                    <Icon size={28} className="text-gold" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-display text-xl md:text-[22px] font-medium text-charcoal mb-4">
                    {item.title}
                  </h3>
                  {item.lines.map((line, j) => (
                    <p
                      key={j}
                      className="font-body text-[17px] text-muted leading-relaxed"
                    >
                      {line}
                    </p>
                  ))}
                </motion.div>
              </FadeInUp>
            );
          })}
        </div>

        {/* Big CTA */}
        <FadeInUp delay={0.3}>
          <div className="text-center mt-16 md:mt-20">
            <MagneticButton
              variant="gold"
              className="!px-14 !py-5 !text-sm"
              onClick={openBooking}
            >
              Book Your Appointment
            </MagneticButton>
            <p className="font-body text-[15px] italic text-muted mt-4">
              or message us directly on{" "}
              <a
                href={siteConfig.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold underline"
              >
                Instagram
              </a>{" "}
              /{" "}
              <a
                href={siteConfig.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold underline"
              >
                Facebook
              </a>
            </p>
          </div>
        </FadeInUp>
      </div>
    </section>
  );
}

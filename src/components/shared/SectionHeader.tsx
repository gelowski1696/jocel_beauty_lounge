"use client";

import FadeInUp from "./FadeInUp";

interface SectionHeaderProps {
  label: string;
  title: string;
  titleAccent: string;
  subtitle?: string;
  light?: boolean;
}

export default function SectionHeader({
  label,
  title,
  titleAccent,
  subtitle,
  light = false,
}: SectionHeaderProps) {
  return (
    <div className="text-center mb-16 lg:mb-20">
      <FadeInUp>
        <span className="font-sans text-[11px] font-medium tracking-ultra-wide uppercase text-gold">
          {label}
        </span>
      </FadeInUp>
      <FadeInUp delay={0.1}>
        <h2
          className={`font-display text-4xl md:text-5xl font-normal mt-5 mb-2 leading-tight ${
            light ? "text-cream" : "text-charcoal"
          }`}
        >
          {title}{" "}
          <em className="font-body font-light text-gold not-italic">
            {titleAccent}
          </em>
        </h2>
      </FadeInUp>
      {subtitle && (
        <FadeInUp delay={0.15}>
          <p className="font-body text-lg italic text-muted">{subtitle}</p>
        </FadeInUp>
      )}
    </div>
  );
}

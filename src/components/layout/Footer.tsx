"use client";

import { siteConfig, navLinks } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-charcoal py-16 px-6 lg:px-10">
      <div className="max-w-[1200px] mx-auto">
        {/* Top Row */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-10 border-b border-gold/15 pb-10 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-gold text-[10px]">✦</span>
              <span className="font-display text-[22px] font-medium text-cream tracking-[3px]">
                JOCEL
              </span>
              <span className="font-body text-[13px] italic text-muted">
                beauty lounge
              </span>
            </div>
            <p className="font-body text-base text-muted max-w-[280px] leading-relaxed">
              Where beauty meets artistry. Your sanctuary for hair, nails,
              lashes, and skin.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <span className="font-sans text-[10px] tracking-[3px] uppercase text-gold block mb-4">
              Quick Links
            </span>
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="block font-body text-base text-muted no-underline hover:text-cream transition-colors mb-2"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Social */}
          <div>
            <span className="font-sans text-[10px] tracking-[3px] uppercase text-gold block mb-4">
              Follow Us
            </span>
            <a
              href={siteConfig.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 font-body text-base text-muted no-underline hover:text-cream transition-colors mb-2"
            >
              <svg
                width="16"
                height="16"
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
            </a>
            <a
              href={siteConfig.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 font-body text-base text-muted no-underline hover:text-cream transition-colors mb-2"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
              </svg>
              Facebook
            </a>
          </div>
        </div>

        {/* Copyright */}
        <p className="font-sans text-[11px] text-muted/60 text-center tracking-wider">
          © {new Date().getFullYear()} Jocel Beauty Lounge. All rights
          reserved. Crafted with ♥
        </p>
      </div>
    </footer>
  );
}

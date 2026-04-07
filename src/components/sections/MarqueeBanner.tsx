"use client";

import { marqueeItems } from "@/lib/data";

export default function MarqueeBanner() {
  const doubled = [...marqueeItems, ...marqueeItems];

  return (
    <section className="bg-warm-white border-y border-gold/15 py-5 overflow-hidden">
      <div className="flex animate-marquee w-max gap-0">
        {doubled.map((item, i) => (
          <span
            key={i}
            className="font-body text-lg font-light italic text-muted flex items-center whitespace-nowrap"
          >
            <span className="mx-8">{item}</span>
            <span className="text-gold text-[8px]">✦</span>
          </span>
        ))}
      </div>
    </section>
  );
}

"use client";

import { useRef, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: "primary" | "outline" | "gold";
  className?: string;
}

export default function MagneticButton({
  children,
  onClick,
  href,
  variant = "primary",
  className,
}: MagneticButtonProps) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const ref = useRef<HTMLButtonElement | HTMLAnchorElement>(null);

  const handleMouse = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.15;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.15;
    setPos({ x, y });
  };

  const baseClasses =
    "inline-block px-10 py-4 font-sans text-[13px] font-medium uppercase tracking-[2.5px] cursor-pointer transition-colors duration-300";

  const variantClasses = {
    primary: "bg-charcoal text-cream hover:bg-dark-brown",
    outline: "bg-transparent text-charcoal border border-charcoal hover:bg-charcoal hover:text-cream",
    gold: "bg-gold text-warm-white hover:bg-gold-light",
  };

  const Comp = href ? motion.a : motion.button;

  return (
    <Comp
      ref={ref as any}
      href={href}
      className={cn(baseClasses, variantClasses[variant], className)}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 300, damping: 15 }}
      onMouseMove={handleMouse}
      onMouseLeave={() => setPos({ x: 0, y: 0 })}
      onClick={onClick}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
    >
      {children}
    </Comp>
  );
}

"use client";

import React, { useRef, useCallback, ReactNode } from "react";
import { motion, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "ghost" | "coral";
  href?: string;
  onClick?: () => void;
  download?: boolean | string;
  target?: string;
  rel?: string;
  strength?: number;
}

export function MagneticButton({
  children,
  className = "",
  variant = "primary",
  href,
  onClick,
  download,
  target,
  rel,
  strength = 0.35,
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const springConfig = { damping: 15, stiffness: 150, mass: 0.1 };
  const x = useSpring(0, springConfig);
  const y = useSpring(0, springConfig);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (shouldReduceMotion || !buttonRef.current) return;
      const rect = buttonRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const distanceX = (e.clientX - centerX) * strength;
      const distanceY = (e.clientY - centerY) * strength;
      x.set(distanceX);
      y.set(distanceY);
    },
    [shouldReduceMotion, strength, x, y]
  );

  const handleMouseLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  const variantStyles = {
    primary:
      "bg-gradient-to-r from-[#5B5CF0] via-[#705CF6] to-[#8B5CF6] text-white font-semibold shadow-[0_10px_25px_-5px_rgba(91,92,240,0.35)] hover:shadow-[0_15px_35px_-5px_rgba(91,92,240,0.5)] border border-[#5B5CF0]/20",
    secondary:
      "bg-white/80 text-[#14142B] border border-[rgba(20,20,43,0.09)] shadow-[0_4px_16px_rgba(20,20,43,0.04)] hover:border-[#5B5CF0]/40 hover:bg-white hover:text-[#5B5CF0] backdrop-blur-md",
    ghost:
      "bg-transparent text-[#5A5A78] hover:text-[#14142B] hover:bg-white/60",
    coral:
      "bg-[#FF7A59] text-white font-semibold shadow-[0_10px_25px_-5px_rgba(255,122,89,0.35)] hover:shadow-[0_15px_35px_-5px_rgba(255,122,89,0.5)]",
  };

  const content = (
    <motion.div
      ref={buttonRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x, y }}
      className="inline-block"
    >
      <motion.div
        whileTap={{ scale: 0.97 }}
        className={cn(
          "relative inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 cursor-pointer overflow-hidden group",
          variantStyles[variant],
          className
        )}
      >
        {/* Subtle Light Shine Sweep */}
        <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/25 to-transparent pointer-events-none" />
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </motion.div>
    </motion.div>
  );

  if (href) {
    return (
      <a
        href={href}
        download={download}
        target={target}
        rel={rel}
        className="inline-block"
      >
        {content}
      </a>
    );
  }

  return (
    <button onClick={onClick} className="inline-block bg-transparent border-0 p-0">
      {content}
    </button>
  );
}

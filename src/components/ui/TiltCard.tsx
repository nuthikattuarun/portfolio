"use client";

import React, { useRef, useState, useCallback, ReactNode } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  maxTilt?: number;
  glare?: boolean;
  glowColor?: string;
  borderGlow?: boolean;
  onClick?: () => void;
}

export function TiltCard({
  children,
  className = "",
  containerClassName = "",
  maxTilt = 8,
  glare = true,
  glowColor = "rgba(91, 92, 240, 0.08)",
  borderGlow = true,
  onClick,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [spotlightPos, setSpotlightPos] = useState({ x: 0, y: 0, opacity: 0 });

  const springConfig = { damping: 25, stiffness: 220, mass: 0.45 };
  const rotateX = useSpring(useMotionValue(0), springConfig);
  const rotateY = useSpring(useMotionValue(0), springConfig);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (shouldReduceMotion || !cardRef.current) return;

      const rect = cardRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const normalizedX = (x / rect.width - 0.5) * 2;
      const normalizedY = (y / rect.height - 0.5) * 2;

      rotateX.set(-normalizedY * maxTilt);
      rotateY.set(normalizedX * maxTilt);

      mouseX.set(x);
      mouseY.set(y);
      setSpotlightPos({ x, y, opacity: 1 });
    },
    [maxTilt, mouseX, mouseY, rotateX, rotateY, shouldReduceMotion]
  );

  const handleMouseLeave = useCallback(() => {
    rotateX.set(0);
    rotateY.set(0);
    setSpotlightPos((prev) => ({ ...prev, opacity: 0 }));
  }, [rotateX, rotateY]);

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      style={{
        perspective: 1000,
        transformStyle: "preserve-3d",
      }}
      className={cn("relative group transition-shadow duration-500", containerClassName)}
    >
      <motion.div
        style={{
          rotateX: shouldReduceMotion ? 0 : rotateX,
          rotateY: shouldReduceMotion ? 0 : rotateY,
          transformStyle: "preserve-3d",
        }}
        whileHover={{ scale: shouldReduceMotion ? 1 : 1.015 }}
        transition={{ duration: 0.2 }}
        className={cn(
          "relative overflow-hidden rounded-3xl border border-[rgba(20,20,43,0.08)] bg-white/75 backdrop-blur-xl shadow-[0_16px_44px_-12px_rgba(91,92,240,0.1),0_2px_8px_rgba(20,20,43,0.04)] transition-all duration-300",
          "hover:border-[#5B5CF0]/35 hover:shadow-[0_24px_60px_-15px_rgba(91,92,240,0.18),0_8px_24px_rgba(20,20,43,0.06)]",
          className
        )}
      >
        {/* Soft Radial Pastel Spotlight */}
        {borderGlow && (
          <div
            className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 z-10"
            style={{
              background: `radial-gradient(400px circle at ${spotlightPos.x}px ${spotlightPos.y}px, ${glowColor}, transparent 70%)`,
            }}
          />
        )}

        {/* Specular White Glare Layer */}
        {glare && !shouldReduceMotion && (
          <div
            className="pointer-events-none absolute inset-0 z-20 rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-40 mix-blend-overlay"
            style={{
              background: `radial-gradient(350px circle at ${spotlightPos.x}px ${spotlightPos.y}px, rgba(255,255,255,0.7), transparent 60%)`,
            }}
          />
        )}

        {/* Inner Content with 3D Depth */}
        <div className="relative z-30 h-full w-full [transform-style:preserve-3d]">
          {children}
        </div>
      </motion.div>
    </motion.div>
  );
}

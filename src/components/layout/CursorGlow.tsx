"use client";

import { useEffect, useSyncExternalStore } from "react";
import { motion, useSpring } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

function subscribe(callback: () => void) {
  window.addEventListener("resize", callback);
  return () => window.removeEventListener("resize", callback);
}

export function CursorGlow() {
  const isClient = useSyncExternalStore(subscribe, () => true, () => false);
  const shouldReduceMotion = useReducedMotion();

  const springConfig = { damping: 28, stiffness: 220, mass: 0.2 };
  const cursorX = useSpring(-200, springConfig);
  const cursorY = useSpring(-200, springConfig);

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch || shouldReduceMotion) return;

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX - 160);
      cursorY.set(e.clientY - 160);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [cursorX, cursorY, shouldReduceMotion]);

  if (!isClient || shouldReduceMotion) return null;

  return (
    <motion.div
      style={{
        x: cursorX,
        y: cursorY,
      }}
      className="pointer-events-none fixed top-0 left-0 z-40 h-80 w-80 rounded-full bg-gradient-to-r from-[#5B5CF0]/10 via-[#FFE1D3]/40 to-[#8B5CF6]/15 blur-[75px] opacity-70"
    />
  );
}

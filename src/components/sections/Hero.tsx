"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight, Download, Sparkles } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { HeroSceneWrapper } from "@/components/three/HeroSceneWrapper";
import { PERSONAL_INFO } from "@/data/socials";
import { TECH_MARQUEE } from "@/data/skills";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pinTargetRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLDivElement>(null);
  const photoWrapperRef = useRef<HTMLDivElement>(null);
  const ctaGroupRef = useRef<HTMLDivElement>(null);
  const badge1Ref = useRef<HTMLDivElement>(null);
  const badge2Ref = useRef<HTMLDivElement>(null);
  const badge3Ref = useRef<HTMLDivElement>(null);
  const backTextRef = useRef<HTMLDivElement>(null);

  const isMobile = useMediaQuery("(max-width: 768px)");
  const shouldReduceMotion = useReducedMotion();

  // Mouse tilt for the photo arch frame
  const [frameTilt, setFrameTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || isMobile) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setFrameTilt({ x: x * 10, y: -y * 10 });
  };

  const handleMouseLeave = () => {
    setFrameTilt({ x: 0, y: 0 });
  };

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Disable GSAP pinning on mobile or if reduced motion is requested
    if (isMobile || shouldReduceMotion || !containerRef.current || !pinTargetRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=120%",
          pin: pinTargetRef.current,
          scrub: 1,
          anticipatePin: 1,
        },
      });

      // Stage 1 -> Stage 2 transitions
      tl.to(
        nameRef.current,
        {
          yPercent: -65,
          scale: 0.65,
          opacity: 0.35,
          ease: "power2.inOut",
        },
        0
      )
        .fromTo(
          photoWrapperRef.current,
          {
            yPercent: 90,
            scale: 0.85,
            opacity: 0,
          },
          {
            yPercent: 0,
            scale: 1,
            opacity: 1,
            ease: "power2.out",
          },
          0.1
        )
        .fromTo(
          backTextRef.current,
          {
            scale: 0.8,
            opacity: 0,
            y: 40,
          },
          {
            scale: 1,
            opacity: 0.08,
            y: 0,
            ease: "power1.out",
          },
          0.15
        )
        .fromTo(
          [badge1Ref.current, badge2Ref.current, badge3Ref.current],
          {
            y: 35,
            opacity: 0,
            scale: 0.8,
          },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            stagger: 0.1,
            ease: "back.out(1.7)",
          },
          0.4
        )
        .fromTo(
          ctaGroupRef.current,
          {
            opacity: 0,
            y: 25,
          },
          {
            opacity: 1,
            y: 0,
            ease: "power2.out",
          },
          0.65
        );
    }, containerRef);

    return () => ctx.revert();
  }, [isMobile, shouldReduceMotion]);

  return (
    <section
      ref={containerRef}
      id="home"
      className="relative w-full min-h-screen md:min-h-[220vh]"
    >
      {/* Pinned Stage Screen */}
      <div
        ref={pinTargetRef}
        className="w-full h-screen relative flex flex-col justify-between items-center pt-24 pb-8 px-4 sm:px-6 overflow-hidden"
      >
        {/* Soft R3F 3D Pastel Shapes Scene in Background */}
        <HeroSceneWrapper />

        {/* Huge Outlined Backdrop Text Behind Photo (Stage 2) */}
        <div
          ref={backTextRef}
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center whitespace-nowrap z-0 font-extrabold text-[12vw] tracking-tighter text-transparent select-none"
          style={{
            WebkitTextStroke: "2px rgba(91, 92, 240, 0.25)",
            opacity: isMobile ? 0.06 : 0,
          }}
        >
          FRONTEND DEVELOPER
        </div>

        {/* STAGE 1: Giant Centered Name & Welcome */}
        <div
          ref={nameRef}
          className="relative z-10 text-center flex flex-col items-center justify-center my-auto max-w-4xl px-4"
        >
          {/* Welcome Pill */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[rgba(20,20,43,0.08)] bg-white/80 shadow-[0_4px_20px_rgba(91,92,240,0.08)] backdrop-blur-xl text-xs sm:text-sm font-semibold text-[#5A5A78] mb-6"
          >
            <span>👋</span>
            <span>Welcome to my portfolio</span>
          </motion.div>

          {/* Giant Display Name */}
          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-[clamp(2.8rem,9vw,8rem)] font-extrabold tracking-[-0.04em] text-[#14142B] leading-[1.02] mb-5"
          >
            Arun{" "}
            <span className="bg-gradient-to-r from-[#5B5CF0] via-[#705CF6] to-[#8B5CF6] bg-clip-text text-transparent">
              Nuthikattu
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="text-base sm:text-xl md:text-2xl font-medium text-[#5A5A78] max-w-2xl leading-relaxed"
          >
            Frontend Developer crafting{" "}
            <span className="text-[#14142B] font-semibold underline decoration-[#5B5CF0]/40 underline-offset-4">
              modern digital experiences.
            </span>
          </motion.p>
        </div>

        {/* STAGE 2: Photo Reveal & Layered Badges */}
        <div
          ref={photoWrapperRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className={`relative z-20 flex flex-col items-center my-auto transition-transform duration-200 ${
            isMobile ? "opacity-100 mt-6" : "opacity-0"
          }`}
          style={{
            transform: `perspective(1000px) rotateX(${frameTilt.y}deg) rotateY(${frameTilt.x}deg)`,
          }}
        >
          {/* Rounded Arch Photo Frame */}
          <div className="relative w-64 h-80 sm:w-72 sm:h-96 rounded-[3rem] p-3 border border-white/90 bg-gradient-to-b from-[#E4E0FF]/70 via-[#FFE1D3]/50 to-white/80 shadow-[0_24px_60px_-15px_rgba(91,92,240,0.22)] backdrop-blur-2xl overflow-hidden group">
            {/* Soft Glare Effect */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-white/40 via-transparent to-transparent opacity-80" />

            <div className="relative w-full h-full rounded-[2.5rem] overflow-hidden flex items-end justify-center">
              <Image
                src="/arun.png"
                alt="Arun Nuthikattu"
                fill
                priority
                className="object-cover object-top hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>

          {/* Floating Glass Badges around Photo */}
          <div
            ref={badge1Ref}
            className="absolute -top-4 -left-6 sm:-left-16 z-30 px-3.5 py-2 rounded-2xl border border-[rgba(20,20,43,0.08)] bg-white/90 shadow-[0_8px_30px_rgba(91,92,240,0.12)] backdrop-blur-xl text-xs font-semibold text-[#14142B] flex items-center gap-2 whitespace-nowrap"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Available for opportunities</span>
          </div>

          <div
            ref={badge2Ref}
            className="absolute top-1/3 -right-6 sm:-right-20 z-30 px-3.5 py-2 rounded-2xl border border-[rgba(20,20,43,0.08)] bg-white/90 shadow-[0_8px_30px_rgba(91,92,240,0.12)] backdrop-blur-xl text-xs font-semibold text-[#5B5CF0] flex items-center gap-1.5 whitespace-nowrap"
          >
            <Sparkles size={14} className="text-[#FF7A59]" />
            <span>React · Next.js · TypeScript</span>
          </div>

          <div
            ref={badge3Ref}
            className="absolute -bottom-4 -left-4 sm:-left-12 z-30 px-3.5 py-2 rounded-2xl border border-[rgba(20,20,43,0.08)] bg-white/90 shadow-[0_8px_30px_rgba(91,92,240,0.12)] backdrop-blur-xl text-[11px] sm:text-xs font-medium text-[#5A5A78] whitespace-nowrap"
          >
            <span>2024 – Present @ </span>
            <strong className="text-[#14142B] font-semibold">Sivion Global Technologies</strong>
          </div>

          {/* Dual CTAs under photo */}
          <div
            ref={ctaGroupRef}
            className={`mt-7 flex flex-wrap items-center justify-center gap-3.5 z-30 ${
              isMobile ? "opacity-100" : "opacity-0"
            }`}
          >
            <MagneticButton href="#projects" variant="primary">
              View My Work <ArrowUpRight size={16} />
            </MagneticButton>

            <MagneticButton href={PERSONAL_INFO.resumeUrl} download variant="secondary">
              <Download size={15} /> Download Resume
            </MagneticButton>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="relative z-10 flex flex-col items-center gap-1.5 pb-2 text-xs font-medium text-[#5A5A78]">
          <span className="tracking-widest uppercase text-[10px] text-[#8E8EA8]">Scroll</span>
          <ArrowDown size={14} className="animate-bounce text-[#5B5CF0]" />
        </div>
      </div>

      {/* Stage 3: Sliding Tech-Stack Marquee Bar */}
      <div className="relative w-full py-6 border-y border-[rgba(20,20,43,0.06)] bg-white/60 backdrop-blur-md overflow-hidden z-20">
        <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_15%,white_85%,transparent)]">
          <div className="flex items-center gap-10 animate-marquee whitespace-nowrap">
            {[...TECH_MARQUEE, ...TECH_MARQUEE].map((tech, idx) => (
              <span
                key={idx}
                className="text-xs sm:text-sm font-semibold tracking-wide text-[#5A5A78] hover:text-[#5B5CF0] transition-colors cursor-default flex items-center gap-4"
              >
                <span>{tech}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#5B5CF0]/40" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

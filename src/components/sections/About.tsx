"use client";

import { motion } from "framer-motion";
import { Code2, Laptop, Sparkles, User, CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import { Counter } from "@/components/ui/Counter";
import { STATS } from "@/data/experience";

export function About() {
  const highlights = [
    {
      icon: <Code2 className="text-[#5B5CF0]" size={24} />,
      title: "Clean Architecture",
      description: "Writing maintainable, modular, and strictly typed React & Next.js systems.",
      pastelBg: "bg-[#E4E0FF]/40",
    },
    {
      icon: <Laptop className="text-[#FF7A59]" size={24} />,
      title: "Responsive Web",
      description: "Crafting fluid pixel-perfect experiences optimized for every screen.",
      pastelBg: "bg-[#FFE1D3]/50",
    },
    {
      icon: <Sparkles className="text-[#8B5CF6]" size={24} />,
      title: "Modern UI/UX",
      description: "Sculpting tactile depth, rich micro-interactions, and 3D WebGL motion.",
      pastelBg: "bg-[#E4E0FF]/35",
    },
    {
      icon: <User className="text-[#059669]" size={24} />,
      title: "User-Centric Focus",
      description: "Zeroing in on accessibility, Core Web Vitals, and effortless usability.",
      pastelBg: "bg-[#D8F5EA]/50",
    },
  ];

  return (
    <section id="about" className="py-28 max-w-[1280px] mx-auto px-6 sm:px-8 relative z-10">
      <SectionHeading
        badge="About Me"
        title="Engineering Intuitive Digital Products"
        subtitle="Bridging the space between structural software engineering and award-winning visual craftsmanship."
      />

      <div className="grid lg:grid-cols-12 gap-12 items-start mb-20">
        {/* Left Column: Large Editorial Statement */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 space-y-6 text-[#5A5A78] leading-relaxed text-base sm:text-lg"
        >
          <p className="text-xl sm:text-2xl font-bold text-[#14142B] leading-snug">
            I build modern, scalable frontend applications that combine precision engineering with playful, tactile polish.
          </p>

          <p>
            Hello! I&apos;m <strong className="text-[#14142B] font-semibold">Arun Nuthikattu</strong>, a Frontend Developer currently at <span className="text-[#5B5CF0] font-semibold">Sivion Global Technologies</span>.
          </p>

          <p>
            Over the past few years, I&apos;ve dedicated my work to pushing beyond templated web designs. I specialize in the modern React and Next.js ecosystem, writing clean TypeScript architectures and integrating fluid GSAP and Three.js interactions that make digital products memorable.
          </p>

          <div className="pt-2 grid sm:grid-cols-2 gap-3.5 text-sm text-[#14142B] font-medium">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 size={18} className="text-[#5B5CF0]" />
              <span>React 19 & Next.js App Router</span>
            </div>
            <div className="flex items-center gap-2.5">
              <CheckCircle2 size={18} className="text-[#5B5CF0]" />
              <span>TypeScript Strict Typing</span>
            </div>
            <div className="flex items-center gap-2.5">
              <CheckCircle2 size={18} className="text-[#5B5CF0]" />
              <span>Tailwind CSS & Design Tokens</span>
            </div>
            <div className="flex items-center gap-2.5">
              <CheckCircle2 size={18} className="text-[#5B5CF0]" />
              <span>Three.js & 3D WebGL Interactions</span>
            </div>
          </div>
        </motion.div>

        {/* Right Column: 4 Highlight Cards */}
        <div className="lg:col-span-6 grid sm:grid-cols-2 gap-5">
          {highlights.map((item, idx) => (
            <TiltCard key={idx} className="p-6">
              <div
                className={`w-12 h-12 rounded-2xl ${item.pastelBg} flex items-center justify-center mb-4 [transform:translateZ(20px)] border border-white/60 shadow-sm`}
              >
                {item.icon}
              </div>
              <h3 className="text-[#14142B] font-bold text-base mb-1.5 [transform:translateZ(15px)]">
                {item.title}
              </h3>
              <p className="text-[#5A5A78] text-xs sm:text-sm leading-relaxed [transform:translateZ(10px)]">
                {item.description}
              </p>
            </TiltCard>
          ))}
        </div>
      </div>

      {/* Animated Key Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-10 border-t border-[rgba(20,20,43,0.08)]">
        {STATS.map((stat, idx) => (
          <div key={idx} className="text-center p-4">
            <div className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#14142B] mb-2 tracking-tight bg-gradient-to-r from-[#5B5CF0] to-[#8B5CF6] bg-clip-text text-transparent">
              <Counter value={stat.value} />
            </div>
            <p className="text-[#14142B] font-bold text-xs sm:text-sm">{stat.label}</p>
            <p className="text-[#8E8EA8] text-[11px] sm:text-xs mt-0.5">{stat.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

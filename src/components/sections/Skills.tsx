"use client";

import { Layers, Palette, Terminal, ShieldCheck } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import { TechOrbit } from "@/components/three/TechOrbit";
import { SKILL_CATEGORIES } from "@/data/skills";

export function Skills() {
  const categoryThemes = [
    {
      icon: <Layers size={20} className="text-[#5B5CF0]" />,
      pastel: "from-[#E4E0FF]/60 via-white/80 to-white/70",
      chipActive: "bg-[#5B5CF0]/10 text-[#5B5CF0] border-[#5B5CF0]/25",
    },
    {
      icon: <Palette size={20} className="text-[#FF7A59]" />,
      pastel: "from-[#FFE1D3]/50 via-white/80 to-white/70",
      chipActive: "bg-[#FF7A59]/10 text-[#FF7A59] border-[#FF7A59]/25",
    },
    {
      icon: <Terminal size={20} className="text-[#8B5CF6]" />,
      pastel: "from-[#DCEBFF]/60 via-white/80 to-white/70",
      chipActive: "bg-[#8B5CF6]/10 text-[#8B5CF6] border-[#8B5CF6]/25",
    },
    {
      icon: <ShieldCheck size={20} className="text-[#059669]" />,
      pastel: "from-[#D8F5EA]/60 via-white/80 to-white/70",
      chipActive: "bg-[#059669]/10 text-[#059669] border-[#059669]/25",
    },
  ];

  return (
    <section id="skills" className="py-28 max-w-[1280px] mx-auto px-6 sm:px-8 relative z-10">
      <SectionHeading
        badge="Technical Arsenal"
        title="Skills & Technologies"
        subtitle="A versatile modern stack tuned for performance, design fidelity, and enterprise scalability."
      />

      {/* Bento Grid */}
      <div className="grid md:grid-cols-12 gap-6">
        {/* Tile 1: Core Frontend (Span 7) */}
        <TiltCard
          className={`md:col-span-7 p-7 flex flex-col justify-between bg-gradient-to-br ${categoryThemes[0].pastel}`}
          containerClassName="md:col-span-7"
        >
          <div>
            <div className="flex items-center gap-3 mb-4 [transform:translateZ(20px)]">
              <div className="w-10 h-10 rounded-2xl bg-white shadow-sm flex items-center justify-center border border-[rgba(20,20,43,0.06)]">
                {categoryThemes[0].icon}
              </div>
              <div>
                <h3 className="text-[#14142B] font-bold text-xl">{SKILL_CATEGORIES[0].title}</h3>
                <p className="text-xs text-[#5B5CF0] font-semibold">{SKILL_CATEGORIES[0].badge}</p>
              </div>
            </div>
            <p className="text-[#5A5A78] text-xs sm:text-sm leading-relaxed mb-6 [transform:translateZ(10px)]">
              {SKILL_CATEGORIES[0].description}
            </p>
            <div className="flex flex-wrap gap-2.5 [transform:translateZ(15px)]">
              {SKILL_CATEGORIES[0].skills.map((skill) => (
                <span
                  key={skill.name}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all duration-200 cursor-default ${
                    skill.highlight
                      ? categoryThemes[0].chipActive
                      : "bg-white/80 text-[#5A5A78] border-[rgba(20,20,43,0.07)] hover:text-[#14142B] hover:bg-white"
                  }`}
                >
                  <span>{skill.name}</span>
                  <span className="text-[10px] text-[#8E8EA8]">• {skill.level}</span>
                </span>
              ))}
            </div>
          </div>
        </TiltCard>

        {/* Tile 2: 3D Tech Orbit Centerpiece (Span 5) */}
        <TiltCard
          className="md:col-span-5 p-7 flex flex-col items-center justify-center text-center bg-gradient-to-b from-[#E4E0FF]/50 to-white/80 overflow-hidden"
          containerClassName="md:col-span-5"
        >
          <div className="relative z-10 [transform:translateZ(20px)] w-full">
            <span className="px-3 py-1 rounded-full bg-white shadow-sm border border-[rgba(20,20,43,0.07)] text-xs font-bold text-[#5B5CF0] uppercase tracking-wider inline-block mb-3">
              3D WebGL Orbit
            </span>
            <h4 className="text-[#14142B] font-extrabold text-lg sm:text-xl mb-1">
              Interactive 3D Centerpiece
            </h4>
            <p className="text-[#5A5A78] text-xs max-w-xs mx-auto mb-2">
              React Three Fiber & Three.js physics running at 60 FPS.
            </p>
            <TechOrbit />
          </div>
        </TiltCard>

        {/* Tile 3: Styling & UI (Span 4) */}
        <TiltCard
          className={`md:col-span-4 p-7 flex flex-col justify-between bg-gradient-to-br ${categoryThemes[1].pastel}`}
          containerClassName="md:col-span-4"
        >
          <div>
            <div className="flex items-center gap-3 mb-4 [transform:translateZ(20px)]">
              <div className="w-10 h-10 rounded-2xl bg-white shadow-sm flex items-center justify-center border border-[rgba(20,20,43,0.06)]">
                {categoryThemes[1].icon}
              </div>
              <div>
                <h3 className="text-[#14142B] font-bold text-lg">{SKILL_CATEGORIES[1].title}</h3>
                <p className="text-xs text-[#FF7A59] font-semibold">{SKILL_CATEGORIES[1].badge}</p>
              </div>
            </div>
            <p className="text-[#5A5A78] text-xs leading-relaxed mb-6 [transform:translateZ(10px)]">
              {SKILL_CATEGORIES[1].description}
            </p>
            <div className="flex flex-wrap gap-2 [transform:translateZ(15px)]">
              {SKILL_CATEGORIES[1].skills.map((skill) => (
                <span
                  key={skill.name}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold border ${
                    skill.highlight
                      ? categoryThemes[1].chipActive
                      : "bg-white/80 text-[#5A5A78] border-[rgba(20,20,43,0.07)]"
                  }`}
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        </TiltCard>

        {/* Tile 4: Tools & Ecosystem (Span 4) */}
        <TiltCard
          className={`md:col-span-4 p-7 flex flex-col justify-between bg-gradient-to-br ${categoryThemes[2].pastel}`}
          containerClassName="md:col-span-4"
        >
          <div>
            <div className="flex items-center gap-3 mb-4 [transform:translateZ(20px)]">
              <div className="w-10 h-10 rounded-2xl bg-white shadow-sm flex items-center justify-center border border-[rgba(20,20,43,0.06)]">
                {categoryThemes[2].icon}
              </div>
              <div>
                <h3 className="text-[#14142B] font-bold text-lg">{SKILL_CATEGORIES[2].title}</h3>
                <p className="text-xs text-[#8B5CF6] font-semibold">{SKILL_CATEGORIES[2].badge}</p>
              </div>
            </div>
            <p className="text-[#5A5A78] text-xs leading-relaxed mb-6 [transform:translateZ(10px)]">
              {SKILL_CATEGORIES[2].description}
            </p>
            <div className="flex flex-wrap gap-2 [transform:translateZ(15px)]">
              {SKILL_CATEGORIES[2].skills.map((skill) => (
                <span
                  key={skill.name}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold border ${
                    skill.highlight
                      ? categoryThemes[2].chipActive
                      : "bg-white/80 text-[#5A5A78] border-[rgba(20,20,43,0.07)]"
                  }`}
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        </TiltCard>

        {/* Tile 5: Practices & Architecture (Span 4) */}
        <TiltCard
          className={`md:col-span-4 p-7 flex flex-col justify-between bg-gradient-to-br ${categoryThemes[3].pastel}`}
          containerClassName="md:col-span-4"
        >
          <div>
            <div className="flex items-center gap-3 mb-4 [transform:translateZ(20px)]">
              <div className="w-10 h-10 rounded-2xl bg-white shadow-sm flex items-center justify-center border border-[rgba(20,20,43,0.06)]">
                {categoryThemes[3].icon}
              </div>
              <div>
                <h3 className="text-[#14142B] font-bold text-lg">{SKILL_CATEGORIES[3].title}</h3>
                <p className="text-xs text-[#059669] font-semibold">{SKILL_CATEGORIES[3].badge}</p>
              </div>
            </div>
            <p className="text-[#5A5A78] text-xs leading-relaxed mb-6 [transform:translateZ(10px)]">
              {SKILL_CATEGORIES[3].description}
            </p>
            <div className="flex flex-wrap gap-2 [transform:translateZ(15px)]">
              {SKILL_CATEGORIES[3].skills.map((skill) => (
                <span
                  key={skill.name}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold border ${
                    skill.highlight
                      ? categoryThemes[3].chipActive
                      : "bg-white/80 text-[#5A5A78] border-[rgba(20,20,43,0.07)]"
                  }`}
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        </TiltCard>
      </div>
    </section>
  );
}

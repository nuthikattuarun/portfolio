"use client";

import { Briefcase, Calendar, MapPin, CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import { EXPERIENCES } from "@/data/experience";

export function Experience() {
  return (
    <section id="experience" className="py-28 max-w-[1280px] mx-auto px-6 sm:px-8 relative z-10">
      <SectionHeading
        badge="Career Track"
        title="Work Experience"
        subtitle="Professional software engineering experience delivering scalable frontend systems."
      />

      <div className="max-w-3xl mx-auto relative">
        {/* Soft Glowing Timeline Track */}
        <div className="absolute left-4 sm:left-8 top-3 bottom-3 w-1 bg-gradient-to-b from-[#5B5CF0] via-[#8B5CF6] to-[#FFE1D3] rounded-full shadow-[0_0_15px_rgba(91,92,240,0.35)]" />

        <div className="space-y-12">
          {EXPERIENCES.map((exp, idx) => (
            <div key={idx} className="relative pl-12 sm:pl-20">
              {/* Timeline Indicator Ring */}
              <div className="absolute left-2 sm:left-6 top-6 -translate-x-1/2 w-5 h-5 rounded-full border-4 border-[#F7F6FB] bg-[#5B5CF0] shadow-[0_0_12px_rgba(91,92,240,0.5)] z-10" />

              <TiltCard className="p-7 sm:p-8">
                {/* Header Info */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 [transform:translateZ(20px)]">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#14142B] flex items-center gap-2">
                      <Briefcase size={22} className="text-[#5B5CF0]" />
                      {exp.role}
                    </h3>
                    <p className="text-[#5B5CF0] font-bold text-sm sm:text-base mt-0.5">
                      {exp.company}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E4E0FF]/60 border border-[#5B5CF0]/20 font-mono font-semibold text-[#5B5CF0]">
                      <Calendar size={12} /> {exp.period}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-[rgba(20,20,43,0.07)] text-[#5A5A78]">
                      <MapPin size={12} /> {exp.location}
                    </span>
                  </div>
                </div>

                <p className="text-[#5A5A78] text-sm leading-relaxed mb-6 [transform:translateZ(10px)]">
                  {exp.description}
                </p>

                {/* Achievements */}
                <div className="space-y-3 mb-6 [transform:translateZ(15px)]">
                  {exp.achievements.map((ach, aIdx) => (
                    <div key={aIdx} className="flex items-start gap-3 text-xs sm:text-sm text-[#5A5A78]">
                      <CheckCircle2 size={16} className="text-[#5B5CF0] shrink-0 mt-0.5" />
                      <span>{ach}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Chips */}
                <div className="flex flex-wrap gap-2 pt-5 border-t border-[rgba(20,20,43,0.07)] [transform:translateZ(15px)]">
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-[#E4E0FF]/50 text-[#5B5CF0] border border-[#5B5CF0]/20"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </TiltCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

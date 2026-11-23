"use client";

import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import { PROJECTS } from "@/data/projects";

export function Projects() {
  const pastelAccents = [
    "from-[#E4E0FF] via-[#DCEBFF] to-white",
    "from-[#FFE1D3] via-[#E4E0FF] to-white",
    "from-[#D8F5EA] via-[#DCEBFF] to-white",
  ];

  return (
    <section id="projects" className="py-28 max-w-[1280px] mx-auto px-6 sm:px-8 relative z-10">
      <SectionHeading
        badge="Featured Showcase"
        title="Featured Projects"
        subtitle="A selection of high-impact web applications, client solutions, and 3D web experiences."
      />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PROJECTS.map((project, idx) => (
          <TiltCard
            key={project.id}
            className="flex flex-col justify-between overflow-hidden"
            containerClassName="h-full"
          >
            {/* Top Browser Frame Mockup Area */}
            <div
              className={`relative w-full h-48 bg-gradient-to-br ${
                pastelAccents[idx % pastelAccents.length]
              } border-b border-[rgba(20,20,43,0.08)] p-4 flex flex-col justify-between overflow-hidden [transform:translateZ(15px)]`}
            >
              {/* Traffic Lights Browser Controls */}
              <div className="flex items-center justify-between z-10">
                <div className="flex items-center gap-1.5 bg-white/70 px-2.5 py-1 rounded-full shadow-sm border border-[rgba(20,20,43,0.06)]">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
                </div>
                <span className="text-[10px] font-mono font-semibold text-[#5B5CF0] bg-white/80 px-2.5 py-1 rounded-full shadow-sm border border-[rgba(20,20,43,0.06)]">
                  {project.stats}
                </span>
              </div>

              {/* Graphic Title Overlay */}
              <div className="relative z-10 flex flex-col items-center justify-center my-auto text-center px-4">
                <span className="text-[11px] font-bold tracking-wider text-[#5B5CF0] uppercase">
                  {project.category}
                </span>
                <span className="text-lg font-extrabold text-[#14142B] tracking-tight mt-1 leading-snug">
                  {project.subtitle}
                </span>
              </div>
            </div>

            {/* Content Body */}
            <div className="p-7 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-[#14142B] mb-2 group-hover:text-[#5B5CF0] transition-colors [transform:translateZ(20px)]">
                  {project.title}
                </h3>

                <p className="text-[#5A5A78] text-xs sm:text-sm leading-relaxed mb-6 [transform:translateZ(10px)]">
                  {project.description}
                </p>

                {/* Tech Chips */}
                <div className="flex flex-wrap gap-2 mb-6 [transform:translateZ(15px)]">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-[#F7F6FB] text-[#14142B] border border-[rgba(20,20,43,0.06)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-5 border-t border-[rgba(20,20,43,0.07)] [transform:translateZ(20px)]">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5B5CF0] hover:text-[#705CF6] transition-colors"
                >
                  Live Preview <ArrowUpRight size={14} />
                </a>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5A5A78] hover:text-[#14142B] transition-colors"
                  aria-label="GitHub Repository"
                >
                  <FaGithub size={15} /> Source Code
                </a>
              </div>
            </div>
          </TiltCard>
        ))}
      </div>
    </section>
  );
}

"use client";

import { ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { PERSONAL_INFO } from "@/data/socials";

export function Footer() {
  const year = 2026;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-[rgba(20,20,43,0.08)] bg-white/70 backdrop-blur-xl pt-16 pb-12 overflow-hidden z-10">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-12 border-b border-[rgba(20,20,43,0.06)]">
          {/* Logo & Headline */}
          <div className="text-center md:text-left space-y-2">
            <div className="flex items-center justify-center md:justify-start gap-1 text-2xl font-extrabold text-[#14142B] tracking-tight">
              <span>Arun</span>
              <span className="w-2 h-2 rounded-full bg-[#5B5CF0] mb-1" />
            </div>
            <p className="text-[#5A5A78] text-xs sm:text-sm max-w-sm leading-relaxed">
              Frontend Developer at Sivion Global Technologies crafting high-performance, modern web applications.
            </p>
          </div>

          {/* Socials & Back to Top */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Profile"
              className="w-10 h-10 rounded-full border border-[rgba(20,20,43,0.08)] bg-white flex items-center justify-center text-[#5A5A78] hover:text-[#5B5CF0] hover:border-[#5B5CF0]/40 hover:shadow-[0_4px_14px_rgba(91,92,240,0.15)] transition-all"
            >
              <FaGithub size={16} />
            </a>
            <a
              href="https://linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn Profile"
              className="w-10 h-10 rounded-full border border-[rgba(20,20,43,0.08)] bg-white flex items-center justify-center text-[#5A5A78] hover:text-[#5B5CF0] hover:border-[#5B5CF0]/40 hover:shadow-[0_4px_14px_rgba(91,92,240,0.15)] transition-all"
            >
              <FaLinkedin size={16} />
            </a>
            <button
              onClick={scrollToTop}
              aria-label="Scroll to top of page"
              className="w-10 h-10 rounded-full border border-[rgba(20,20,43,0.08)] bg-white flex items-center justify-center text-[#5A5A78] hover:text-[#5B5CF0] hover:border-[#5B5CF0]/40 hover:shadow-[0_4px_14px_rgba(91,92,240,0.15)] transition-all cursor-pointer"
            >
              <ArrowUp size={16} />
            </button>
          </div>
        </div>

        {/* Bottom Credits & Status */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8E8EA8] text-center sm:text-left">
          <p>© {year} {PERSONAL_INFO.name}. Designed & Built with Next.js, Three.js & Tailwind CSS.</p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Based in {PERSONAL_INFO.location} • Available for ambitious projects</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

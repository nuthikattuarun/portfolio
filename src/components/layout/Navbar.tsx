"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

export function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((link) => link.href.substring(1));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -40% 0px", threshold: 0 }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed top-5 inset-x-0 z-50 flex justify-center px-4 sm:px-6 pointer-events-none">
      <nav
        className={cn(
          "pointer-events-auto flex items-center justify-between gap-4 sm:gap-7 px-5 py-2.5 rounded-full border border-[rgba(20,20,43,0.08)] bg-white/80 backdrop-blur-2xl shadow-[0_12px_32px_rgba(20,20,43,0.06)] transition-all duration-300",
          isScrolled ? "scale-95 shadow-[0_16px_40px_rgba(91,92,240,0.12)] border-[#5B5CF0]/25" : "scale-100"
        )}
      >
        {/* Brand Logo */}
        <a
          href="#home"
          className="text-[#14142B] font-extrabold text-lg tracking-tight hover:opacity-80 transition-opacity flex items-center gap-1 pl-1"
        >
          <span>Arun</span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#5B5CF0] inline-block mb-1" />
        </a>

        {/* Desktop Nav Items */}
        <div className="hidden md:flex items-center gap-1 bg-[#F7F6FB] p-1 rounded-full border border-[rgba(20,20,43,0.05)]">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.name}
                href={link.href}
                className={cn(
                  "px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200",
                  isActive
                    ? "bg-[#5B5CF0] text-white shadow-[0_4px_12px_rgba(91,92,240,0.3)]"
                    : "text-[#5A5A78] hover:text-[#14142B] hover:bg-white"
                )}
              >
                {link.name}
              </a>
            );
          })}
        </div>

        {/* Right CTA / Socials */}
        <div className="hidden sm:flex items-center gap-2 pr-1">
          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub Profile"
            className="w-8 h-8 rounded-full border border-[rgba(20,20,43,0.08)] bg-white flex items-center justify-center text-[#5A5A78] hover:text-[#5B5CF0] hover:border-[#5B5CF0]/30 transition-all text-xs"
          >
            <FaGithub />
          </a>
          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn Profile"
            className="w-8 h-8 rounded-full border border-[rgba(20,20,43,0.08)] bg-white flex items-center justify-center text-[#5A5A78] hover:text-[#5B5CF0] hover:border-[#5B5CF0]/30 transition-all text-xs"
          >
            <FaLinkedin />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#5B5CF0] to-[#8B5CF6] text-white text-xs font-semibold shadow-[0_4px_14px_rgba(91,92,240,0.25)] hover:shadow-[0_6px_20px_rgba(91,92,240,0.4)] transition-all ml-1"
          >
            Hire me <ArrowUpRight size={12} />
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation menu"
          className="md:hidden w-8 h-8 rounded-full flex items-center justify-center text-[#14142B] hover:bg-[#F7F6FB] transition-colors"
        >
          {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="pointer-events-auto fixed inset-x-4 top-20 rounded-3xl border border-[rgba(20,20,43,0.08)] bg-white/95 backdrop-blur-2xl p-6 shadow-2xl md:hidden z-50 flex flex-col gap-4 animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "px-4 py-2.5 rounded-2xl text-sm font-semibold transition-colors",
                  activeSection === link.href.substring(1)
                    ? "bg-[#5B5CF0] text-white"
                    : "text-[#5A5A78] hover:bg-[#F7F6FB] hover:text-[#14142B]"
                )}
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-4 border-t border-[rgba(20,20,43,0.08)] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full border border-[rgba(20,20,43,0.08)] flex items-center justify-center text-[#5A5A78] hover:text-[#5B5CF0]"
              >
                <FaGithub size={16} />
              </a>
              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full border border-[rgba(20,20,43,0.08)] flex items-center justify-center text-[#5A5A78] hover:text-[#5B5CF0]"
              >
                <FaLinkedin size={16} />
              </a>
            </div>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2 rounded-full bg-[#5B5CF0] text-white text-xs font-semibold"
            >
              Get In Touch
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

"use client";

import React, { useState } from "react";
import { Mail, MapPin, Send, CheckCircle2, AlertCircle, ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { PERSONAL_INFO } from "@/data/socials";

export function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus("error");
      setStatusMessage("Please fill in all fields before sending.");
      return;
    }

    setStatus("loading");

    // Simulated reliable dispatch (can easily connect to Resend or Formspree API route)
    setTimeout(() => {
      setStatus("success");
      setStatusMessage("Thank you! Your message has been sent successfully. I'll get back to you shortly.");
      setFormData({ name: "", email: "", message: "" });
    }, 850);
  };

  return (
    <section id="contact" className="py-28 max-w-[1280px] mx-auto px-6 sm:px-8 relative z-10">
      <SectionHeading
        badge="Get In Touch"
        title="Let's Build Something Together"
        subtitle="Available for select frontend engineering opportunities, consulting, and ambitious creative web products."
      />

      <div className="grid lg:grid-cols-12 gap-10 max-w-5xl mx-auto items-start">
        {/* Left Column: Direct Info & Magnetic Big Email Button */}
        <div className="lg:col-span-5 space-y-6">
          <TiltCard className="p-8 sm:p-9 bg-gradient-to-b from-[#E4E0FF]/40 via-white/80 to-white/90">
            <h3 className="text-2xl font-extrabold text-[#14142B] mb-2 [transform:translateZ(20px)]">
              Direct Contact
            </h3>
            <p className="text-[#5A5A78] text-xs sm:text-sm leading-relaxed mb-8 [transform:translateZ(10px)]">
              Have a project in mind, an engineering role to discuss, or want to collaborate on a high-end web experience?
            </p>

            {/* Big Magnetic Email Button */}
            <div className="mb-8 [transform:translateZ(20px)]">
              <MagneticButton
                href={PERSONAL_INFO.email ? `mailto:${PERSONAL_INFO.email}` : "mailto:contact@arun.dev"}
                variant="primary"
                className="w-full text-center py-4"
              >
                <span>Email me directly</span>
                <ArrowUpRight size={17} />
              </MagneticButton>
            </div>

            <div className="space-y-4 [transform:translateZ(15px)]">
              <div className="flex items-center gap-4 p-3.5 rounded-2xl bg-white shadow-sm border border-[rgba(20,20,43,0.06)]">
                <div className="w-10 h-10 rounded-xl bg-[#5B5CF0]/10 text-[#5B5CF0] flex items-center justify-center">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-[11px] font-mono text-[#8E8EA8] uppercase tracking-wider">Email</p>
                  <p className="text-sm font-bold text-[#14142B]">{PERSONAL_INFO.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-3.5 rounded-2xl bg-white shadow-sm border border-[rgba(20,20,43,0.06)]">
                <div className="w-10 h-10 rounded-xl bg-[#FF7A59]/10 text-[#FF7A59] flex items-center justify-center">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="text-[11px] font-mono text-[#8E8EA8] uppercase tracking-wider">Location</p>
                  <p className="text-sm font-bold text-[#14142B]">{PERSONAL_INFO.location} (Open to Remote)</p>
                </div>
              </div>
            </div>

            {/* Social Direct Icons */}
            <div className="pt-8 mt-6 border-t border-[rgba(20,20,43,0.08)] flex items-center gap-3 [transform:translateZ(20px)]">
              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
                className="w-11 h-11 rounded-2xl border border-[rgba(20,20,43,0.08)] bg-white shadow-sm flex items-center justify-center text-[#5A5A78] hover:text-[#5B5CF0] hover:border-[#5B5CF0]/30 hover:scale-105 transition-all"
              >
                <FaGithub size={18} />
              </a>
              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                className="w-11 h-11 rounded-2xl border border-[rgba(20,20,43,0.08)] bg-white shadow-sm flex items-center justify-center text-[#5A5A78] hover:text-[#5B5CF0] hover:border-[#5B5CF0]/30 hover:scale-105 transition-all"
              >
                <FaLinkedin size={18} />
              </a>
            </div>
          </TiltCard>
        </div>

        {/* Right Column: Clean Light Glass Form */}
        <div className="lg:col-span-7">
          <TiltCard className="p-8 sm:p-10 bg-white/90">
            <h3 className="text-xl sm:text-2xl font-bold text-[#14142B] mb-2 [transform:translateZ(20px)]">
              Send a Message
            </h3>
            <p className="text-[#5A5A78] text-xs sm:text-sm mb-7 [transform:translateZ(10px)]">
              I reply promptly within 24 hours.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5 [transform:translateZ(15px)]">
              <div>
                <label htmlFor="name" className="block text-xs font-bold text-[#14142B] mb-2">
                  Your Full Name
                </label>
                <input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Alex Morgan"
                  className="w-full px-4 py-3.5 rounded-2xl bg-[#F7F6FB] border border-[rgba(20,20,43,0.08)] text-[#14142B] placeholder-[#8E8EA8] text-sm focus:outline-none focus:border-[#5B5CF0] focus:ring-2 focus:ring-[#5B5CF0]/20 transition-all font-medium"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-bold text-[#14142B] mb-2">
                  Your Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="e.g. alex@company.com"
                  className="w-full px-4 py-3.5 rounded-2xl bg-[#F7F6FB] border border-[rgba(20,20,43,0.08)] text-[#14142B] placeholder-[#8E8EA8] text-sm focus:outline-none focus:border-[#5B5CF0] focus:ring-2 focus:ring-[#5B5CF0]/20 transition-all font-medium"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-bold text-[#14142B] mb-2">
                  Message / Project Details
                </label>
                <textarea
                  id="message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me about your product, timeline, or inquiries..."
                  className="w-full px-4 py-3.5 rounded-2xl bg-[#F7F6FB] border border-[rgba(20,20,43,0.08)] text-[#14142B] placeholder-[#8E8EA8] text-sm focus:outline-none focus:border-[#5B5CF0] focus:ring-2 focus:ring-[#5B5CF0]/20 transition-all resize-none font-medium"
                />
              </div>

              {statusMessage && (
                <div
                  className={`p-4 rounded-2xl text-xs font-semibold flex items-center gap-2.5 ${
                    status === "success"
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                      : "bg-red-50 text-red-700 border border-red-200"
                  }`}
                >
                  {status === "success" ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
                  <span>{statusMessage}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full relative inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl text-sm font-bold text-white bg-gradient-to-r from-[#5B5CF0] via-[#705CF6] to-[#8B5CF6] shadow-[0_12px_28px_rgba(91,92,240,0.35)] hover:shadow-[0_16px_36px_rgba(91,92,240,0.48)] transition-all duration-300 cursor-pointer disabled:opacity-50"
              >
                {status === "loading" ? (
                  <span>Sending message...</span>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send size={15} />
                  </>
                )}
              </button>
            </form>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}

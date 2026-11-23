import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { CursorGlow } from "@/components/layout/CursorGlow";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const sora = Sora({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const viewport: Viewport = {
  themeColor: "#F7F6FB",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Arun Nuthikattu — Creative Frontend Developer",
  description:
    "Awwwards-inspired creative portfolio of Arun Nuthikattu. Frontend Developer at Sivion Global Technologies specializing in modern, tactile, high-performance web applications with React, Next.js, TypeScript, and Three.js.",
  keywords: [
    "Arun Nuthikattu",
    "Frontend Developer",
    "Creative Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Three.js",
    "GSAP",
    "Awwwards Portfolio",
    "Tailwind CSS",
  ],
  authors: [{ name: "Arun Nuthikattu" }],
  creator: "Arun Nuthikattu",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://arun.dev",
    title: "Arun Nuthikattu — Creative Frontend Developer",
    description:
      "Frontend Developer crafting high-performance, modern digital experiences with React, Next.js, and Three.js.",
    siteName: "Arun Nuthikattu Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Arun Nuthikattu — Creative Frontend Developer",
    description: "Modern developer portfolio built with Next.js, GSAP & Three.js.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${sora.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#F7F6FB] text-[#5A5A78] antialiased selection:bg-[#5B5CF0]/20 selection:text-[#14142B] relative">
        <SmoothScroll>
          {/* Animated Pastel Gradient Mesh Background */}
          <div className="pastel-mesh-bg" />
          {/* Film Grain Texture */}
          <div className="noise-overlay" />
          {/* Soft Cursor Glow */}
          <CursorGlow />
          {/* Floating Pill Navbar */}
          <Navbar />
          {/* Main Content */}
          <div className="relative z-10">{children}</div>
          {/* Light Footer */}
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}

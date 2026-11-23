export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  tags: string[];
  stats: string;
  liveUrl: string;
  githubUrl: string;
  accent: string;
}

export const PROJECTS: Project[] = [
  {
    id: "premium-portfolio",
    title: "Award-Winning 3D Developer Portfolio",
    subtitle: "Modern Interactive Experience",
    description:
      "A high-performance personal portfolio built with Next.js App Router, Three.js, React Three Fiber, and Framer Motion. Features interactive 3D physics, custom spring micro-interactions, Lenis smooth scrolling, and dynamic lighting.",
    category: "Web Application / 3D Experience",
    tags: ["Next.js", "React 19", "Three.js", "R3F", "Tailwind CSS", "TypeScript"],
    stats: "60 FPS • 99+ Lighthouse",
    liveUrl: "#",
    githubUrl: "https://github.com/",
    accent: "from-blue-500/20 via-cyan-500/10 to-transparent",
  },
  {
    id: "analytics-dashboard",
    title: "Next-Gen Analytics & Operations Platform",
    subtitle: "Real-time SaaS UI System",
    description:
      "Engineered an enterprise-grade responsive analytics suite delivering interactive data visualizations, modular widget boards, and seamless client-side filtering with sub-millisecond response times.",
    category: "Enterprise SaaS Frontend",
    tags: ["React", "TypeScript", "Tailwind CSS", "REST API", "Framer Motion"],
    stats: "Sub-second TTI • Modular Grid",
    liveUrl: "#",
    githubUrl: "https://github.com/",
    accent: "from-cyan-500/20 via-blue-500/10 to-transparent",
  },
  {
    id: "e-commerce-system",
    title: "Headless E-Commerce & Checkout Suite",
    subtitle: "Ultra-Fast Commercial Interface",
    description:
      "A fast, modern product catalog featuring dynamic multi-attribute filtering, optimistic cart updates, accessible checkout flows, and fluid micro-animations for high conversion rates.",
    category: "Commercial Web Application",
    tags: ["Next.js", "TypeScript", "Zustand", "Tailwind CSS", "Accessibility"],
    stats: "< 1.2s LCP • 100% Accessible",
    liveUrl: "#",
    githubUrl: "https://github.com/",
    accent: "from-violet-500/20 via-blue-500/10 to-transparent",
  },
];
